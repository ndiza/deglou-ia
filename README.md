# Deglou IA – Maquette de démonstration

Assistant vocal en **wolof** et en **français** pour l'écoute, le repérage précoce de la détresse émotionnelle, les rappels de traitement et le relais vers un humain (soignant, famille).

> Maquette visuelle préparée pour le jury : il n'y a ni backend ni vraie IA, et **toutes les données sont fictives**. Les phrases en wolof sont indicatives et doivent être relues par un locuteur natif.

## Pages

| Page | Contenu |
|---|---|
| `index.html` | Présentation du projet |
| `patient.html` | Conversation vocale simulée (wolof / français) |
| `rappel.html` | Rappel de traitement |
| `difficulte.html` | Expression d'une difficulté + relais humain |
| `soignant.html` | Tableau de bord soignant |
| `aidant.html` | Espace aidant + communauté (vision future) |
| `ethique.html` | Éthique et confidentialité |
| `feuille-de-route.html` | Feuille de route |

Les scènes patient (conversation, rappel, difficulté) sont **vocales** : Pa Modou envoie des messages vocaux et l'assistant répond à voix haute, en wolof ou en français. Les voix sont des **voix de synthèse** générées pour la démonstration (voir *Voix* plus bas). Au premier lancement, le navigateur peut demander un clic (« Appuyez pour écouter ») avant d'autoriser le son.

Un **mode présentation** (bouton en bas à droite, puis flèches ← →) enchaîne les écrans dans l'ordre de la démo.

## Lancer en local

**Version Streamlit :**

```bash
pip install -r requirements.txt
streamlit run app.py
```

**Version HTML seule (hors ligne)** : ouvrir `maquette/index.html` dans un navigateur.

## Déployer sur Streamlit Community Cloud

1. Aller sur [share.streamlit.io](https://share.streamlit.io) et se connecter avec GitHub.
2. **Create app** → choisir ce dépôt, la branche `main` et le fichier `app.py`.
3. **Deploy**.

Un lien direct vers une page : `https://<votre-app>.streamlit.app/?page=soignant`.

## Voix

| Langue | Assistant | Pa Modou | Modèle |
|---|---|---|---|
| Français | voix féminine `fr_FR-siwis-medium` | voix masculine `fr_FR-tom-medium` | [Piper](https://github.com/OHF-Voice/piper1-gpl) |
| Wolof | empreinte féminine « slt » | empreinte masculine « jmk » | [`bilalfaye/speecht5_tts-wolof-v0.2`](https://huggingface.co/bilalfaye/speecht5_tts-wolof-v0.2) (MIT) |

Les textes prononcés sont dans `tools/phrases.json`. Pour régénérer les voix :

```bash
python3 -m venv .venv-tts
.venv-tts/bin/pip install --index-url https://download.pytorch.org/whl/cpu torch
.venv-tts/bin/pip install transformers sentencepiece pandas pyarrow piper-tts lameenc
mkdir -p .tts-models && cd .tts-models
../.venv-tts/bin/python -m piper.download_voices fr_FR-siwis-medium fr_FR-tom-medium
curl -L -o xvectors.parquet https://huggingface.co/api/datasets/Matthijs/cmu-arctic-xvectors/parquet/default/validation/0.parquet
cd .. && .venv-tts/bin/python tools/generer_voix.py
```

**Remplacer par de vraies voix** : déposer un enregistrement `.mp3` au même nom dans `maquette/audio/fr/` ou `maquette/audio/wo/` (par exemple `wo/diff-2.mp3`). Rien d'autre à modifier.

## Structure

```
app.py               # app Streamlit (intègre la maquette)
requirements.txt
maquette/
  *.html
  css/style.css
  js/main.js
  img/logo.svg
  audio/{fr,wo}/*.mp3  # messages vocaux
tools/
  phrases.json         # textes prononcés
  generer_voix.py      # génération des voix de synthèse
docs/BRIEF_PROJET_IA_SANTE_MENTALE.md
```
