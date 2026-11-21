# Brief projet – Maquettes HTML/CSS pour présentation au jury

## 1. Contexte

Le projet n'est pas encore validé. Il sera présenté à un jury. L'objectif de ces pages est de **montrer visuellement à quoi ressemblera la solution finale**. pas une application fonctionnelle : il n'y a ni backend ni vraie IA. Toutes les données sont fictives.

Nom du projet : Deglou IA.

## 2. Le projet en résumé

Un **assistant vocal intelligent** qui parle le **français courant du Sénégal** et le **wolof**, et qui prend en compte les représentations culturelles de la santé et de la souffrance psychique au Sénégal.

Il sert à :
- **écouter** la personne et échanger avec elle de façon personnalisée ;
- **repérer tôt** les signes de détresse émotionnelle et suivre leur évolution ;
- **rappeler les traitements** (observance thérapeutique) ;
- **orienter vers un professionnel de santé** et proposer un **relais humain** quand la personne exprime une difficulté ;
- assurer un **suivi personnalisé**, avec des transmissions utiles aux soignants.

À terme, il est prévu d'ajouter :
- des **objets connectés** (par exemple un pilulier connecté ou une enceinte vocale simple) ;
- une **communauté d'entraide** pour partager des expériences et lire des témoignages adaptés, surtout pour les **aidants familiaux**.

### Première étape : la démonstration vocale
Elle couvre 4 situations :
1. Échange personnalisé (salutations, comment ça va, conversation)
2. Rappel d'observance du traitement
3. Expression d'une difficulté par la personne
4. Proposition d'un relais humain (soignant, famille)

### Terrain envisagé
Service de **gériatrie du CHU de Fann (Dakar)**, avec l'accompagnement scientifique du **service de Psychiatrie**. Le pilote mesurera :
- l'autonomie d'usage par les personnes âgées ;
- l'utilité des rappels ;
- la pertinence des transmissions aux soignants.

Avant tout pilote, le projet définira le public précis, le consentement, la confidentialité et le circuit de traitement des alertes. **Les bénéfices cliniques restent à évaluer.** Ce message honnête doit apparaître dans la présentation.

## 3. Utilisateurs à représenter

- **Patient âgé** (par exemple « Pa Modou », 74 ans, ou « Yaay Fatou », 70 ans). Il parle surtout wolof, lit peu, voit et entend moins bien.
- **Soignant** (infirmier ou médecin en gériatrie, psychiatre référent). Il reçoit les transmissions et les alertes.
- **Aidant familial** (fille, fils, petit-enfant). Il reçoit des nouvelles et peut être appelé en relais.

## 4. Pages à créer

1. **`index.html` – Présentation du projet** : le problème, la solution, les 4 situations de la démo, le terrain (CHU de Fann), les partenaires, et des liens vers les autres pages.
2. **`patient.html` – Écran patient / conversation vocale** : un très gros bouton micro, une bulle de conversation, un choix de langue **Wolof / Français**. Ajouter une conversation simulée en JavaScript (les messages apparaissent un à un, avec une animation « l'assistant parle »).
3. **`rappel.html` – Rappel de traitement** : « C'est l'heure de votre médicament », avec deux gros boutons « Je l'ai pris » et « Rappelle-moi plus tard ».
4. **`difficulte.html` – Expression d'une difficulté + relais humain** : la personne dit qu'elle se sent mal. L'assistant répond avec empathie et propose « Voulez-vous que j'appelle l'infirmière / votre fille ? ». Montrer le bouton d'appel du relais humain.
5. **`soignant.html` – Tableau de bord soignant** : la liste des patients suivis, l'humeur sur 7 jours (petit graphique), le taux d'observance, les **alertes** classées par priorité, et le résumé des échanges transmis au soignant.
6. **`aidant.html` – Espace aidant + communauté (vision future)** : des nouvelles du proche et des témoignages d'autres aidants. Afficher le badge « Prochainement ».
7. **`ethique.html` – Éthique et confidentialité** : consentement oral adapté (en wolof, avec implication de la famille), confidentialité des données de santé, circuit des alertes, conformité à la CDP et passage devant un comité d'éthique, et la phrase « les bénéfices cliniques restent à évaluer ».
8. **`feuille-de-route.html` – Roadmap** : Étape 1 démo vocale → Étape 2 pilote en gériatrie à Fann → Étape 3 objets connectés → Étape 4 communauté d'entraide.

## 5. Exemples de dialogues (fictifs)

> Les phrases en wolof sont indicatives. **Elles doivent être relues et corrigées par un locuteur natif** avant la présentation.

**Salutation (wolof)**
- Assistant : « Asalaa maalekum Pa Modou, na nga def ? »
- Patient : « Maangi fi rekk, jàmm rekk. »

**Rappel de traitement**
- Wolof : « Pa Modou, waxtu garab bi jot na. Ndax naan nga sa garab tey ? »
- Français : « Pa Modou, c'est l'heure de votre médicament. Vous l'avez pris aujourd'hui ? »

**Difficulté + relais humain (français)**
- Patient : « Je me sens fatigué, je ne dors plus, je suis seul. »
- Assistant : « Merci de me l'avoir dit, Pa Modou. Ce que vous ressentez est important. Voulez-vous que je prévienne l'infirmière ou votre fille Awa pour qu'elle vous appelle ? »

## 6. Direction visuelle et accessibilité

- **Pensé pour des personnes âgées** : texte très grand (18 px minimum, 24 px et plus sur l'écran patient), fort contraste, très peu de boutons, de grands boutons (64 px et plus), des icônes accompagnées de texte.
- **Une identité chaleureuse et sénégalaise**, sans cliché : couleurs douces et rassurantes (par exemple vert apaisant, sable, terracotta), et éventuellement un motif discret inspiré des tissus.
- **Deux univers** : une interface patient très simple (style téléphone ou tablette) et un tableau de bord soignant plus professionnel (style application web).
- Afficher les écrans patient dans un **cadre de téléphone** sur la page, pour l'effet maquette devant le jury.
- Un **bouton de langue Wolof / Français** visible partout côté patient.
- **Mobile-first** et responsive, pour une projection sur grand écran.
- **Ne pas reproduire les logos officiels** (CHU de Fann, etc.) sans autorisation. Écrire le nom en texte simple.
- Mentionner discrètement « Maquette de démonstration – données fictives » en pied de page.

## 7. Contraintes techniques

- HTML + CSS pur, avec un peu de JavaScript vanilla pour les simulations (conversation, animations, onglets, graphique simple en SVG ou canvas).
- **Aucune dépendance externe obligatoire**, pour que tout fonctionne **hors ligne** le jour de la présentation (polices locales ou polices système).
- Une feuille de style commune `style.css`, et une navigation commune entre toutes les pages.
- Une structure simple :
  ```
  /maquette
    index.html, patient.html, rappel.html, difficulte.html,
    soignant.html, aidant.html, ethique.html, feuille-de-route.html
    /css/style.css
    /js/main.js
    /img/
  ```
- En option : un **mode présentation** (bouton « Suivant » pour enchaîner les écrans dans l'ordre de la démo devant le jury).

## 8. Message clé pour le jury

« Un assistant qui parle la langue des patients, qui les écoute, leur rappelle leur traitement et passe le relais à un humain quand il le faut. Il est testé de façon prudente et encadrée, avec les équipes de gériatrie et de psychiatrie du CHU de Fann. »
