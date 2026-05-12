# 🎓 TP MongoDB — Gestion d'une Université

> Système de gestion universitaire basé sur MongoDB (NoSQL) — modélisation des étudiants, cours, enseignants et inscriptions.

---

## 📋 Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Structure du projet](#structure-du-projet)
- [Utilisation](#utilisation)
- [Modèle de données](#modèle-de-données)
- [Requêtes principales](#requêtes-principales)
- [Exercices](#exercices)
- [Auteurs](#auteurs)

---

## Vue d'ensemble

Ce TP implémente un système de gestion universitaire complet avec **MongoDB** comme base de données NoSQL. Il couvre :

- **35 étudiants** répartis en plusieurs filières (Informatique, Mathématiques)
- **15 cours** couvrant les niveaux L1 à M2
- **10 enseignants** avec leurs spécialités et cours assignés
- **Inscriptions** avec notes et statuts académiques
- **Requêtes avancées** et agrégations MongoDB

---

## Prérequis

| Outil        | Version minimale | Vérification              |
|--------------|-----------------|---------------------------|
| MongoDB      | 7.0+            | `mongod --version`        |
| mongosh      | 2.0+            | `mongosh --version`       |
| macOS (Intel)| Homebrew requis | `brew --version`          |

---

## Installation

### 1. Installer MongoDB sur macOS (Intel i5)

```bash
# Installer Homebrew si absent
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Ajouter le tap MongoDB
brew tap mongodb/brew

# Installer MongoDB Community Edition
brew install mongodb-community@7.0

# Démarrer le service
brew services start mongodb-community@7.0

# Vérifier que MongoDB tourne
brew services list | grep mongodb
```

### 2. Cloner / ouvrir le projet dans VS Code

```bash
# Ouvrir le dossier
cd tp_mongodb_universite
code .
```

### 3. Initialiser la base de données

```bash
# Se connecter et exécuter le script d'initialisation
mongosh universite scripts/init_db.js

# Vérifier le chargement
mongosh universite --eval "print(db.etudiants.countDocuments() + ' étudiants chargés')"
```

---

## Structure du projet

```
tp_mongodb_universite/
│
├── scripts/
│   ├── init_db.js        # 🏗️  Initialisation complète (collections + données)
│   └── queries.js        # 🔍  Toutes les requêtes (exercices + avancées)
│
├── docs/
│   ├── rapport.docx      # 📄  Rapport complet Word
│   └── presentation.pptx # 📊  Présentation PowerPoint
│
├── README.md             # 📖  Ce fichier
└── requirements.txt      # 📦  Dépendances et versions
```

---

## Utilisation

### Lancer les scripts

```bash
# Initialisation de la base (à faire en premier)
mongosh universite scripts/init_db.js

# Exécuter toutes les requêtes
mongosh universite scripts/queries.js
```

### Se connecter en mode interactif

```bash
mongosh
use universite
db.etudiants.find().pretty()
```

### Vérifier les collections

```bash
mongosh universite --eval "show collections"
mongosh universite --eval "db.etudiants.countDocuments()"
mongosh universite --eval "db.cours.countDocuments()"
mongosh universite --eval "db.enseignants.countDocuments()"
```

---

## Modèle de données

### Collection `etudiants`

```json
{
  "num_etudiant": "E20240001",
  "nom": "Dupont",
  "prenom": "Marie",
  "date_naissance": "2003-05-15",
  "email": "marie.dupont@etu.universite.fr",
  "telephone": "0612345601",
  "adresse": {
    "rue": "12 rue de la République",
    "ville": "Paris",
    "code_postal": "75001"
  },
  "filiere": "Informatique",
  "annee_entree": 2022,
  "inscriptions": [
    {
      "code_cours": "INF301",
      "intitule_cours": "Bases de données",
      "semestre": "S5",
      "annee": 2024,
      "date_inscription": "2024-09-01",
      "note_finale": 15.5,
      "statut": "validé"
    }
  ]
}
```

### Collection `cours`

```json
{
  "code_cours": "INF301",
  "intitule": "Bases de données",
  "description": "SGBD relationnels et NoSQL",
  "credits_ects": 6,
  "semestre": "S5",
  "niveau": "L3",
  "departement": "Informatique",
  "prerequis": ["INF201"],
  "enseignants": [
    { "num_enseignant": "ENS001", "nom": "Martin", "prenom": "Pierre", "role": "Responsable" }
  ],
  "etudiants_inscrits": 45,
  "capacite_max": 50
}
```

### Collection `enseignants`

```json
{
  "num_enseignant": "ENS001",
  "nom": "Martin",
  "prenom": "Pierre",
  "email": "pierre.martin@universite.fr",
  "departement": "Informatique",
  "grade": "Maître de conférences",
  "specialites": ["Bases de données", "Systèmes d'information", "NoSQL"],
  "cours_enseignes": [
    { "code_cours": "INF301", "intitule": "Bases de données", "annee": 2024 }
  ]
}
```

---

## Requêtes principales

| Requête | Description |
|---------|-------------|
| `db.etudiants.find({ filiere: "Informatique" })` | Étudiants en Informatique |
| `db.cours.find({ niveau: "L3" })` | Cours de niveau L3 |
| `db.etudiants.aggregate([{ $group: { _id: "$filiere", total: { $sum: 1 } } }])` | Étudiants par filière |
| `db.etudiants.find({ "inscriptions.statut": "échoué" })` | Étudiants en échec |
| `db.cours.find({}).sort({ etudiants_inscrits: -1 }).limit(5)` | Top 5 cours les plus remplis |

Pour toutes les requêtes avancées, voir `scripts/queries.js`.

---

## Exercices

Les 6 exercices du TP sont couverts dans `scripts/queries.js` :

1. ✅ Créer 5 étudiants supplémentaires → inclus dans `init_db.js` (35 total)
2. ✅ Créer 3 cours supplémentaires → inclus dans `init_db.js` (15 total)
3. ✅ Créer 2 enseignants supplémentaires → inclus dans `init_db.js` (10 total)
4. ✅ Rechercher les étudiants de la filière "Informatique" → `queries.js` Ex.4
5. ✅ Rechercher les cours de niveau "L3" → `queries.js` Ex.5
6. ✅ Compter les étudiants par filière → `queries.js` Ex.6

---

## Auteurs

Projet réalisé dans le cadre du TP NoSQL — Bases de données avancées.

- **Technologie** : MongoDB 7.0 (NoSQL)
- **Environnement** : macOS Intel i5 / VS Code
- **Année** : 2024-2025
