# Td1Rest — Gestion de modèles de voitures

Application web en **Node.js / Express** qui affiche et gère des modèles de voitures, leurs marques et leurs énergies. Les données sont stockées dans **Strapi**, que l'application interroge via son API REST.

Les pages sont générées côté serveur avec **EJS** et mises en forme avec **Materialize CSS**.

## Fonctionnalités

- **Modèles**
  - Liste des modèles avec leur marque et leurs énergies
  - Fiche détaillée d'un modèle (clic sur sa ligne dans la liste)
  - Ajout, modification et suppression
  - Un modèle a au plus **une marque** et peut avoir **plusieurs énergies**
- **Énergies**
  - Liste des énergies
  - Ajout, modification et suppression
- **Marques**
  - Liste des marques
- **Confirmation avant suppression** : une fenêtre Materialize demande de confirmer avant de supprimer

## Technologies

| Outil | Rôle |
|---|---|
| Node.js (18 ou plus) | Exécution du serveur (`fetch` intégré) |
| Express | Serveur web et routes |
| EJS | Génération des pages HTML |
| Materialize CSS 1.0.0 | Mise en page (chargé par CDN) |
| Material Icons | Icônes (chargées par CDN) |
| Strapi 5 | Base de données et API REST |

## Prérequis

- **Node.js 18 ou plus**
- Un projet **Strapi 5** lancé sur `http://localhost:1337`, avec les trois types de contenu ci-dessous

### Types de contenu Strapi

| Type | Identifiant API | Champs |
|---|---|---|
| Modele | `modeles` | `Name` (texte), `Description` (texte), `marque` (relation vers Marque, une seule), `energies` (relation vers Energie, plusieurs) |
| Marque | `marques` | `Name` (texte) |
| Energie | `energies` | `Name` (texte), `Description` (texte) |

Les noms des champs doivent être écrits exactement ainsi, majuscule comprise.

### Permissions Strapi

L'application appelle l'API sans jeton. Dans l'administration Strapi, ouvre **Settings → Users & Permissions → Roles → Public** et coche :

| Type | Permissions |
|---|---|
| Modele | `find`, `findOne`, `create`, `update`, `delete` |
| Energie | `find`, `findOne`, `create`, `update`, `delete` |
| Marque | `find`, `findOne` |

Sans ces permissions, Strapi répond `403 Forbidden` et l'action ne se fait pas.

## Installation et lancement

1. Lance Strapi dans son propre dossier :
   ```bash
   npm run develop
   ```
2. Dans le dossier de ce projet, installe les dépendances :
   ```bash
   npm install
   ```
3. Démarre le serveur :
   ```bash
   npm start
   ```
4. Ouvre **http://localhost:3000** dans le navigateur.

Après une modification d'une route, arrête le serveur (Ctrl+C) puis relance `npm start` : Express ne recharge pas les routes tout seul.

## Structure du projet

```
Td1Rest/
├── app.js                    # Configuration d'Express
├── bin/www                   # Démarrage du serveur (port 3000)
├── routes/
│   └── index.js              # Toutes les routes de l'application
├── views/
│   ├── index.ejs             # Liste des modèles (page d'accueil)
│   ├── voiture.ejs           # Fiche d'un modèle
│   ├── ajouterModele.ejs     # Formulaire d'ajout d'un modèle
│   ├── modifModele.ejs       # Formulaire de modification d'un modèle
│   ├── marques.ejs           # Liste des marques
│   ├── energies.ejs          # Liste des énergies
│   ├── ajouterEnergie.ejs    # Formulaire d'ajout d'une énergie
│   └── modifEnergie.ejs      # Formulaire de modification d'une énergie
└── public/
    └── stylesheets/
        └── style.css         # Thème du site
```

## Routes

| Méthode | Adresse | Rôle |
|---|---|---|
| GET | `/` | Liste des modèles |
| GET | `/voiture/:documentId` | Fiche d'un modèle |
| GET | `/ajouterModele` | Formulaire d'ajout d'un modèle |
| POST | `/ajouterModele` | Création du modèle dans Strapi |
| GET | `/modifModele/:documentId` | Formulaire de modification, pré-rempli |
| POST | `/modifModele/:documentId` | Enregistrement des modifications |
| GET | `/supprimerModele/:documentId` | Suppression d'un modèle |
| GET | `/marques` | Liste des marques |
| GET | `/energies` | Liste des énergies |
| GET | `/ajouterEnergie` | Formulaire d'ajout d'une énergie |
| POST | `/ajouterEnergie` | Création de l'énergie dans Strapi |
| GET | `/modifEnergie/:documentId` | Formulaire de modification d'une énergie |
| POST | `/modifEnergie/:documentId` | Enregistrement des modifications |
| GET | `/supprimerEnergie/:documentId` | Suppression d'une énergie |

Les éléments sont identifiés par leur `documentId` Strapi, pas par leur `id` numérique.

### Fonctionnement des relations

Pour enregistrer la marque et les énergies d'un modèle, l'application envoie à Strapi :

- **à la création** : `connect`, qui relie le nouveau modèle à la marque et aux énergies choisies
- **à la modification** : `set`, qui remplace les relations existantes par celles choisies dans le formulaire. Une énergie décochée est donc bien retirée.

## Personnaliser le thème

Les couleurs du site sont regroupées en haut de `public/stylesheets/style.css`, dans le bloc `:root` :

```css
:root {
  --principale: #00897b;        /* couleur principale */
  --principale-foncee: #00796b; /* survol des boutons */
  --principale-claire: #e0f2f1; /* fonds légers, survol */
  --danger: #e53935;            /* suppression */
  ...
}
```

Changer une de ces valeurs modifie la couleur partout sur le site.

Chaque règle du fichier commence par `body`. Les pages chargent `style.css` **avant** Materialize, et sans ce préfixe, Materialize écraserait certaines règles.

## Limites connues

- **Pas de connexion utilisateur** : n'importe qui ayant accès au site peut ajouter, modifier ou supprimer des données.
- **Pensé pour ordinateur** : la mise en page n'est pas adaptée aux téléphones.
- **25 éléments maximum par liste** : c'est la pagination par défaut de l'API Strapi. Au-delà, il faut ajouter `pagination[pageSize]` aux requêtes.
- **Suppression par lien (GET)** : les suppressions passent par de simples liens, protégés par la fenêtre de confirmation.

