# Description du projet

Projet full stack d'une durée de deux semaines, sur le thème de Dragon Ball.

# Objectif

Afficher une carte (ou plusieurs) en créant une base de donnée dans le back-end et en utilisant celle-ci dans le front-end.

# Outils utilisés

- VSCode
- Git Bash, Git Hub
- Sqlectron
- GoogleSheets
- Trello
- Excalidraw

# Chronologie

- 23/11/2026:
  - Initialisation du projet (front-end, back-end)
  - Création du backlog et du Trello
  - Début du Wireframe sur Excalidraw

- 24/11/2026:
  - Initialisation de la BDD avec Sqlectron
  - Liaison entre la BDD et le back-end
  - Liaison entre le back-end et le front-end

- 25/11/2026:
  - Ajout d'images dans la BDD
  - Modifications dans App.tsx pour afficher les images en front-end
  - Création du dossier pages
    - Création des fichiers HomePage et CharacterPage dans le dossier pages
    - Mise en place de react-router ainsi que les routes correspondantes

- 26/11/2026:
  - Création d'un lien dynamique dans HomePage.tsx (front-end)
  - Dans App.tsx, création d'un Header omniprésent avec un lien vers la HomePage (front-end)
  - Création d'une route "DELETE" dans index.ts (back-end)

- 27/11/2026:
  - Mise à jour de la branche 01-Header avec les dernières modifications de la branche dev (PR de la dev à la 01-Header)
  - Branche "01-Header" renommée "personalized"
  - Création d'un bouton supprimer dans CharacterPage.tsx
    - Ajout d'une demande de confirmation
    - Ajout de toats

- 30/11/2026:
  - Sur la branche "personalized", ajout d'un footer et mise en page des pages HomePage.tsx et CharacterPage.tsx
  - Sur la branche "dev", en back-end, ajout d'une nouvelle route pour la création d'un character
    - En front-end, ajout d'un formulaire

- 01/12/2026:
  - Fix erreurs au niveau du formulaire
  - Merge de la branche "dev" vers la branche "personalized"
    - Modifications CSS

- 02/12/2026:
  - Modifications CSS
  - Dans le back-end, création d'une nouvelle route pour modifier un character
    - Dans le front-end, création d'une nouvelle page pour gérer la modification d'un character

- 03/12/2026:
  - Modifications CSS
  - Version responsive
