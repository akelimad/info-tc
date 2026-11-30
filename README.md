# ⚡ Plateforme des Travaux Pratiques & Défis d'Informatique
### Lycée Qualifiant • Tronc Commun (Curriculum Officiel Marocain)

Bienvenue sur le dépôt officiel de la plateforme pédagogique d'informatique.  
Cette plateforme regroupe des **simulateurs interactifs**, des **défis gamifiés sans spoiler avec podium 3D** et des **ateliers d'investigation** conçus spécifiquement pour la salle informatique, les vidéoprojecteurs et les écrans tactiles interactifs (TBI).

---

## Design et navigation
Le style commun est dans `assets/site.css` et la barre de navigation (menu Modules, fil d’Ariane, plein écran) dans `assets/shell.js` ; les deux sont ajoutés à chaque page.

## 📂 Architecture Modulaire du Dépôt

Le projet est rigoureusement structuré par **Modules** et **Séquences** conformément aux Orientations Pédagogiques du Tronc Commun :

```text
informatics_tp/
│
├── index.html                           # 🌐 Hub National / Accueil Général de tous les modules
├── README.md                            # 📖 Guide de déploiement et d'utilisation
│
└── modules/
    ├── module1/                         # 💻 MODULE 1 : Généralités sur les Systèmes Informatiques
    │   ├── index.html                   # Portail du Module 1
    │   │
    │   ├── seq1_tp/                     # 📂 SÉQUENCE 1 : Donnée, Information & Traitement
    │   │   ├── index.html               # Accueil Séquence 1
    │   │   └── tp_module1_systeme_info_version_classe.html
    │   │
    │   ├── seq2_tp/                     # 📂 SÉQUENCE 2 : Schéma Fonctionnel, Périphériques & Connectique
    │   │   ├── index.html               # 🎯 Portail des 4 activités de Séquence 2
    │   │   ├── Names_challenge_peripheriques_podium.html     # Activité 1 : Reconnaissance des Noms
    │   │   ├── challenge_peripheriques_podium.html          # Activité 2 : Schéma Fonctionnel (Drag & Drop)
    │   │   ├── simulateur_cablage_pc.html                   # Activité 3 : Simulateur Câblage (Style Packet Tracer)
    │   │   ├── challenge_cables_ports_podium.html           # Activité 4 : Challenge 7 Ports & Câbles (Podium 3D)
    │   │   ├── images_cables_ports/                         # Photos réelles des 7 câbles et ports
    │   │   ├── images_quiz/                                 # Photos didactiques
    │   │   └── ports_reels/                                 # Photos haute définition macro
    │   │
    │   └── seq3_tp/                     # 📂 SÉQUENCE 3 : Unité Centrale & Architecture Interne
    │       └── index.html
    │
    ├── module2/                         # ⚙️ MODULE 2 : Logiciels & Systèmes d'Exploitation
    │   ├── index.html                   # Portail du Module 2 (3 séquences)
    │   ├── assets/
    │   │   ├── m2.css                   # Style commun des activités du module 2
    │   │   └── m2.js                    # Moteurs QCM + choix d'outil réutilisables
    │   │
    │   ├── seq1_os/                     # 🖥️ SÉQUENCE 1 : Système d'exploitation & fichiers
    │   │   ├── index.html
    │   │   ├── quiz_role_os.html        # Activité 1 : QCM « Le SE sous pression » (7 questions)
    │   │   ├── arborescence.html        # Activité 2 : explorateur de fichiers (6 missions)
    │   │   └── extensions.html          # Activité 3 : associer 9 extensions à leur logiciel
    │   │
    │   ├── seq2_word/                   # 📝 SÉQUENCE 2 : Traitement de texte (Word)
    │   │   ├── index.html
    │   │   ├── ruban_word.html          # Activité 1 : simulateur de ruban (6 mises en forme)
    │   │   ├── raccourcis.html          # Activité 2 : QCM des raccourcis clavier (8 questions)
    │   │   └── mise_en_page.html        # Activité 3 : chasse au bon outil (8 situations)
    │   │
    │   └── seq3_excel/                  # 📊 SÉQUENCE 3 : Tableur (Excel)
    │       ├── index.html
    │       ├── formules.html            # Activité 1 : mini-tableur et 5 missions de formules
    │       ├── references.html          # Activité 2 : QCM références relatives/absolues (7 questions)
    │       └── graphiques.html          # Activité 3 : choisir le graphique adapté (6 situations)
    │
    ├── module3/                         # 🧠 MODULE 3 : Algorithmique & Programmation Python
    │   └── index.html
    │
    └── module4/                         # 🌐 MODULE 4 : Réseaux Informatiques & Internet
        └── index.html
```

---

## 🚀 Comment Déployer et Héberger Gratuitement sur GitHub Pages

Grâce à son architecture en liens relatifs stricts, ce projet est **100% prêt pour GitHub Pages** en 3 étapes simples :

### Étape 1 : Créer le Dépôt sur GitHub
1. Connectez-vous sur [GitHub.com](https://github.com/) et cliquez sur **« New repository »**.
2. Nommez le dépôt (par exemple : `informatics_tp` ou `informatique-tc`).
3. Choisissez **Public** et cliquez sur **« Create repository »**.

### Étape 2 : Publier les fichiers
* **Via Git en ligne de commande :**
  ```bash
  git init
  git add .
  git commit -m "Plateforme pédagogique complète Tronc Commun"
  git branch -M main
  git remote add origin https://github.com/<votre-identifiant>/informatics_tp.git
  git push -u origin main
  ```
* **Ou via l'interface web GitHub (Glisser-Déposer) :**
  Cliquez sur **« uploading an existing file »**, glissez l'intégralité du contenu du dossier `informatics_tp` et validez le commit.

### Étape 3 : Activer GitHub Pages (Lien Web Instantané)
1. Dans votre dépôt GitHub, allez dans l'onglet **Settings** (Paramètres).
2. Dans le menu de gauche, cliquez sur **Pages**.
3. Sous la section **Build and deployment** > **Branch** :
   * Sélectionnez la branche : `main`
   * Sélectionnez le dossier : `/ (root)`
   * Cliquez sur **Save**.
4. Au bout d'une minute, GitHub vous donne votre adresse web universelle :  
   👉 `https://<votre-identifiant>.github.io/informatics_tp/`

---

## 🔗 Liens Prêts à Partager avec vos Collègues & Élèves

Une fois hébergé sur GitHub Pages, vous disposez d'URLs ciblées que vous pouvez envoyer par **WhatsApp**, **Mail** ou transformer en **QR Code** :

| Destination | Exemple d'URL Permanente |
| :--- | :--- |
| **🌐 Hub Général (Tous les Modules)** | `https://<user>.github.io/informatics_tp/` |
| **💻 Module 1 (Systèmes Informatiques)** | `https://<user>.github.io/informatics_tp/modules/module1/` |
| **⚙️ Module 2 (Logiciels & Systèmes)** | `https://<user>.github.io/informatics_tp/modules/module2/` |
| **🖥️ Séquence 1 (SE & fichiers)** | `https://<user>.github.io/informatics_tp/modules/module2/seq1_os/` |
| **📝 Séquence 2 (Word)** | `https://<user>.github.io/informatics_tp/modules/module2/seq2_word/` |
| **📊 Séquence 3 (Excel)** | `https://<user>.github.io/informatics_tp/modules/module2/seq3_excel/` |
| **⚡ Séquence 2 (Les 4 TPs complets)** | `https://<user>.github.io/informatics_tp/modules/module1/seq2_tp/` |
| **🎯 Défi Câbles & Ports (Accès direct)** | `https://<user>.github.io/informatics_tp/modules/module1/seq2_tp/challenge_cables_ports_podium.html` |
| **🔌 Simulateur Câblage Réel (Accès direct)** | `https://<user>.github.io/informatics_tp/modules/module1/seq2_tp/simulateur_cablage_pc.html` |
| **🧩 Défi Schéma Fonctionnel (Accès direct)** | `https://<user>.github.io/informatics_tp/modules/module1/seq2_tp/challenge_peripheriques_podium.html` |

---

## 💾 Utilisation 100% Hors-Ligne (Clé USB ou Réseau Local sans Internet)

Pour les salles informatiques sans connexion Internet :
1. **Sur clé USB :** Copiez simplement le dossier `informatics_tp`. Double-cliquez sur `index.html` : tout fonctionne localement dans Chrome, Edge ou Firefox.
2. **Sur Écran Interactif / TBI :** Ouvrez le portail, cliquez sur le bouton **« ⛶ Plein Écran (TBI) »** en haut à droite. L'affichage s'adapte sans les barres du navigateur pour une utilisation tactile au doigt.

---

## 📄 Licence & Contribution
Projet libre pour l'enseignement public et privé. Conforme aux Orientations Pédagogiques du Ministère de l'Éducation Nationale (Maroc).
