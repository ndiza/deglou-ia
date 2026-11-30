"""Deglou IA — sert la maquette HTML/CSS/JS dans une app Streamlit.

Les pages de `maquette/` sont autonomes. Pour Streamlit, chaque page est
"aplatie" (CSS, JS et logo intégrés), puis affichée dans une iframe.
Un petit routeur JavaScript remplace la navigation entre fichiers .html,
et fournit les messages vocaux (maquette/audio) encodés en base64.
"""

import base64
import json
from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

RACINE = Path(__file__).parent / "maquette"
PAGES = [
    "index.html",
    "patient.html",
    "rappel.html",
    "difficulte.html",
    "soignant.html",
    "aidant.html",
    "ethique.html",
    "feuille-de-route.html",
]
HAUTEUR = 920


def signature_maquette() -> str:
    """Change dès qu'un fichier de la maquette change.

    Sert de clé aux caches : sans elle, Streamlit Cloud garde l'ancienne
    version des pages après un `git push` (le code des fonctions, lui, n'a pas changé).
    """
    return "|".join(
        f"{f.relative_to(RACINE)}:{f.stat().st_mtime_ns}:{f.stat().st_size}"
        for f in sorted(RACINE.rglob("*")) if f.is_file()
    )


@st.cache_data
def construire_pages(signature: str = "") -> dict[str, str]:
    css = (RACINE / "css" / "style.css").read_text(encoding="utf-8")
    js = (RACINE / "js" / "main.js").read_text(encoding="utf-8")
    logo = (RACINE / "img" / "logo.svg").read_bytes()
    logo_uri = "data:image/svg+xml;base64," + base64.b64encode(logo).decode()

    pages = {}
    for nom in PAGES:
        html = (RACINE / nom).read_text(encoding="utf-8")
        html = html.replace(
            '<link rel="stylesheet" href="css/style.css">', f"<style>{css}</style>"
        )
        html = html.replace(
            '<script src="js/main.js"></script>',
            f"<script>window.DEGLOU_PAGE = {json.dumps(nom)};</script><script>{js}</script>",
        )
        pages[nom] = html.replace("img/logo.svg", logo_uri)
    return pages


@st.cache_data
def construire_audio(signature: str = "") -> dict[str, str]:
    """Messages vocaux encodés, lus par main.js via window.parent.DEGLOU_AUDIO."""
    audio = {}
    for fichier in sorted((RACINE / "audio").glob("*/*.mp3")):
        cle = f"{fichier.parent.name}/{fichier.stem}"
        audio[cle] = "data:audio/mpeg;base64," + base64.b64encode(fichier.read_bytes()).decode()
    return audio


def routeur(pages: dict[str, str], audio: dict[str, str], depart: str) -> str:
    # "</" est échappé pour ne pas fermer la balise <script> du routeur.
    donnees = json.dumps(pages).replace("</", "<\\/")
    voix = json.dumps(audio)
    return f"""<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8">
<style>html,body{{margin:0;height:100%;background:#f6efe2}}
iframe{{border:0;width:100%;height:100%;display:block}}</style></head>
<body><iframe id="vue" title="Maquette Deglou IA"></iframe>
<script>
  var PAGES = {donnees};
  window.DEGLOU_AUDIO = {voix};
  var vue = document.getElementById("vue");
  window.deglouNaviguer = function (href) {{
    var morceaux = href.split("#");
    var nom = PAGES[morceaux[0]] ? morceaux[0] : "index.html";
    vue.onload = function () {{
      if (morceaux[1]) {{
        var cible = vue.contentDocument.getElementById(morceaux[1]);
        if (cible) cible.scrollIntoView();
      }}
    }};
    vue.srcdoc = PAGES[nom];
  }};
  window.deglouNaviguer({json.dumps(depart)});
</script></body></html>"""


st.set_page_config(page_title="Deglou IA – Maquette", page_icon="🎙️", layout="wide")

# Pleine largeur : on retire les marges et l'en-tête de Streamlit.
st.markdown(
    """<style>
    header[data-testid="stHeader"], footer {display: none;}
    .block-container {padding: 0 !important; max-width: 100% !important;}
    iframe {display: block;}
    </style>""",
    unsafe_allow_html=True,
)

# Lien direct possible vers une page : ?page=soignant
demande = st.query_params.get("page", "index")
depart = f"{demande}.html" if f"{demande}.html" in PAGES else "index.html"

cle = signature_maquette()
components.html(
    routeur(construire_pages(signature=cle), construire_audio(cle), depart), height=HAUTEUR, scrolling=False
)
