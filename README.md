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

## Structure

```
app.py               # app Streamlit (intègre la maquette)
requirements.txt
maquette/
  *.html
  css/style.css
  js/main.js
  img/logo.svg
docs/BRIEF_PROJET_IA_SANTE_MENTALE.md
```
