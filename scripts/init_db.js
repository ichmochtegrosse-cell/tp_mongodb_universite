// =============================================================
//  TP MongoDB - Gestion d'une Université
//  Script d'initialisation de la base de données
//  Auteur  : TP NoSQL - Université
//  Version : 1.0.0
// =============================================================
//
//  Usage :
//    mongosh universite init_db.js
//  ou
//    mongosh --file init_db.js
// =============================================================

// ── 0. Connexion à la base ─────────────────────────────────
use("universite");

// ── 1. Nettoyage (idempotent) ──────────────────────────────
print("🧹 Nettoyage des collections existantes...");
db.etudiants.drop();
db.cours.drop();
db.enseignants.drop();

// ── 2. Création des collections ───────────────────────────
print("📁 Création des collections...");
db.createCollection("etudiants");
db.createCollection("cours");
db.createCollection("enseignants");

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  ENSEIGNANTS  (10)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print("👨‍🏫 Insertion des enseignants...");
db.enseignants.insertMany([
  {
    num_enseignant: "ENS001",
    nom: "Martin",
    prenom: "Pierre",
    email: "pierre.martin@universite.fr",
    telephone: "0145670001",
    departement: "Informatique",
    grade: "Maître de conférences",
    specialites: ["Bases de données", "Systèmes d'information", "NoSQL"],
    cours_enseignes: [
      { code_cours: "INF301", intitule: "Bases de données", annee: 2024 },
      { code_cours: "INF401", intitule: "NoSQL et Big Data", annee: 2024 }
    ]
  },
  {
    num_enseignant: "ENS002",
    nom: "Dubois",
    prenom: "Claire",
    email: "claire.dubois@universite.fr",
    telephone: "0145670002",
    departement: "Informatique",
    grade: "Professeur",
    specialites: ["Intelligence Artificielle", "Machine Learning", "Deep Learning"],
    cours_enseignes: [
      { code_cours: "INF501", intitule: "Intelligence Artificielle", annee: 2024 },
      { code_cours: "INF502", intitule: "Machine Learning", annee: 2024 }
    ]
  },
  {
    num_enseignant: "ENS003",
    nom: "Leroy",
    prenom: "Julien",
    email: "julien.leroy@universite.fr",
    telephone: "0145670003",
    departement: "Informatique",
    grade: "Maître de conférences",
    specialites: ["Réseaux", "Sécurité informatique", "Cybersécurité"],
    cours_enseignes: [
      { code_cours: "INF201", intitule: "Réseaux informatiques", annee: 2024 },
      { code_cours: "INF403", intitule: "Sécurité informatique", annee: 2024 }
    ]
  },
  {
    num_enseignant: "ENS004",
    nom: "Morin",
    prenom: "Sophie",
    email: "sophie.morin@universite.fr",
    telephone: "0145670004",
    departement: "Mathématiques",
    grade: "Professeur",
    specialites: ["Algèbre", "Analyse", "Mathématiques discrètes"],
    cours_enseignes: [
      { code_cours: "MAT101", intitule: "Algèbre linéaire", annee: 2024 },
      { code_cours: "MAT201", intitule: "Analyse avancée", annee: 2024 }
    ]
  },
  {
    num_enseignant: "ENS005",
    nom: "Girard",
    prenom: "Thomas",
    email: "thomas.girard@universite.fr",
    telephone: "0145670005",
    departement: "Informatique",
    grade: "Maître de conférences",
    specialites: ["Développement Web", "JavaScript", "React", "Node.js"],
    cours_enseignes: [
      { code_cours: "INF302", intitule: "Programmation Web", annee: 2024 },
      { code_cours: "INF404", intitule: "Frameworks Front-End", annee: 2024 }
    ]
  },
  {
    num_enseignant: "ENS006",
    nom: "Petit",
    prenom: "Marie-Anne",
    email: "marieanne.petit@universite.fr",
    telephone: "0145670006",
    departement: "Mathématiques",
    grade: "Maître de conférences",
    specialites: ["Probabilités", "Statistiques", "Mathématiques appliquées"],
    cours_enseignes: [
      { code_cours: "MAT102", intitule: "Probabilités et statistiques", annee: 2024 }
    ]
  },
  {
    num_enseignant: "ENS007",
    nom: "Bernard",
    prenom: "Luc",
    email: "luc.bernard@universite.fr",
    telephone: "0145670007",
    departement: "Informatique",
    grade: "Professeur agrégé",
    specialites: ["Systèmes d'exploitation", "Architecture des ordinateurs"],
    cours_enseignes: [
      { code_cours: "INF101", intitule: "Introduction à l'informatique", annee: 2024 },
      { code_cours: "INF202", intitule: "Systèmes d'exploitation", annee: 2024 }
    ]
  },
  {
    num_enseignant: "ENS008",
    nom: "Rousseau",
    prenom: "Isabelle",
    email: "isabelle.rousseau@universite.fr",
    telephone: "0145670008",
    departement: "Génie logiciel",
    grade: "Maître de conférences",
    specialites: ["UML", "Génie logiciel", "Méthodes agiles", "DevOps"],
    cours_enseignes: [
      { code_cours: "INF303", intitule: "Génie logiciel", annee: 2024 },
      { code_cours: "INF405", intitule: "DevOps et CI/CD", annee: 2024 }
    ]
  },
  {
    num_enseignant: "ENS009",
    nom: "Fontaine",
    prenom: "Alexandre",
    email: "alexandre.fontaine@universite.fr",
    telephone: "0145670009",
    departement: "Mathématiques",
    grade: "Professeur",
    specialites: ["Cryptographie", "Théorie des nombres", "Algorithmique"],
    cours_enseignes: [
      { code_cours: "INF304", intitule: "Algorithmique avancée", annee: 2024 },
      { code_cours: "MAT301", intitule: "Cryptographie", annee: 2024 }
    ]
  },
  {
    num_enseignant: "ENS010",
    nom: "Chevalier",
    prenom: "Nathalie",
    email: "nathalie.chevalier@universite.fr",
    telephone: "0145670010",
    departement: "Informatique",
    grade: "Maître de conférences",
    specialites: ["Cloud Computing", "Architecture distribuée", "Kubernetes", "Docker"],
    cours_enseignes: [
      { code_cours: "INF503", intitule: "Cloud Computing", annee: 2024 },
      { code_cours: "INF406", intitule: "Architecture microservices", annee: 2024 }
    ]
  }
]);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  COURS  (15)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print("📚 Insertion des cours...");
db.cours.insertMany([
  {
    code_cours: "INF101",
    intitule: "Introduction à l'informatique",
    description: "Fondamentaux de l'informatique : matériel, logiciel, algorithmique de base et langages de programmation.",
    credits_ects: 6,
    semestre: "S1",
    niveau: "L1",
    departement: "Informatique",
    prerequis: [],
    enseignants: [{ num_enseignant: "ENS007", nom: "Bernard", prenom: "Luc", role: "Responsable" }],
    etudiants_inscrits: 80,
    capacite_max: 100
  },
  {
    code_cours: "MAT101",
    intitule: "Algèbre linéaire",
    description: "Vecteurs, matrices, déterminants, espaces vectoriels, applications linéaires.",
    credits_ects: 6,
    semestre: "S1",
    niveau: "L1",
    departement: "Mathématiques",
    prerequis: [],
    enseignants: [{ num_enseignant: "ENS004", nom: "Morin", prenom: "Sophie", role: "Responsable" }],
    etudiants_inscrits: 120,
    capacite_max: 150
  },
  {
    code_cours: "MAT102",
    intitule: "Probabilités et statistiques",
    description: "Variables aléatoires, lois de probabilité, statistiques descriptives et inférentielles.",
    credits_ects: 6,
    semestre: "S2",
    niveau: "L1",
    departement: "Mathématiques",
    prerequis: ["MAT101"],
    enseignants: [{ num_enseignant: "ENS006", nom: "Petit", prenom: "Marie-Anne", role: "Responsable" }],
    etudiants_inscrits: 95,
    capacite_max: 120
  },
  {
    code_cours: "INF201",
    intitule: "Réseaux informatiques",
    description: "Modèle OSI, protocoles TCP/IP, routage, switching, administration réseau.",
    credits_ects: 5,
    semestre: "S3",
    niveau: "L2",
    departement: "Informatique",
    prerequis: ["INF101"],
    enseignants: [{ num_enseignant: "ENS003", nom: "Leroy", prenom: "Julien", role: "Responsable" }],
    etudiants_inscrits: 55,
    capacite_max: 70
  },
  {
    code_cours: "INF202",
    intitule: "Systèmes d'exploitation",
    description: "Gestion des processus, mémoire, fichiers. Linux/Unix, scripting shell.",
    credits_ects: 5,
    semestre: "S3",
    niveau: "L2",
    departement: "Informatique",
    prerequis: ["INF101"],
    enseignants: [{ num_enseignant: "ENS007", nom: "Bernard", prenom: "Luc", role: "Responsable" }],
    etudiants_inscrits: 60,
    capacite_max: 75
  },
  {
    code_cours: "MAT201",
    intitule: "Analyse avancée",
    description: "Suites et séries, intégration, équations différentielles, transformées de Fourier.",
    credits_ects: 6,
    semestre: "S4",
    niveau: "L2",
    departement: "Mathématiques",
    prerequis: ["MAT101", "MAT102"],
    enseignants: [{ num_enseignant: "ENS004", nom: "Morin", prenom: "Sophie", role: "Responsable" }],
    etudiants_inscrits: 45,
    capacite_max: 60
  },
  {
    code_cours: "INF301",
    intitule: "Bases de données",
    description: "SGBD relationnels et NoSQL, SQL avancé, modélisation, MongoDB, optimisation.",
    credits_ects: 6,
    semestre: "S5",
    niveau: "L3",
    departement: "Informatique",
    prerequis: ["INF201"],
    enseignants: [{ num_enseignant: "ENS001", nom: "Martin", prenom: "Pierre", role: "Responsable" }],
    etudiants_inscrits: 45,
    capacite_max: 50
  },
  {
    code_cours: "INF302",
    intitule: "Programmation Web",
    description: "HTML5, CSS3, JavaScript ES6+, DOM, REST APIs, développement full-stack.",
    credits_ects: 5,
    semestre: "S5",
    niveau: "L3",
    departement: "Informatique",
    prerequis: ["INF101"],
    enseignants: [{ num_enseignant: "ENS005", nom: "Girard", prenom: "Thomas", role: "Responsable" }],
    etudiants_inscrits: 48,
    capacite_max: 50
  },
  {
    code_cours: "INF303",
    intitule: "Génie logiciel",
    description: "Cycle de vie, UML, patterns de conception, tests unitaires, intégration continue.",
    credits_ects: 6,
    semestre: "S6",
    niveau: "L3",
    departement: "Génie logiciel",
    prerequis: ["INF101", "INF202"],
    enseignants: [{ num_enseignant: "ENS008", nom: "Rousseau", prenom: "Isabelle", role: "Responsable" }],
    etudiants_inscrits: 38,
    capacite_max: 45
  },
  {
    code_cours: "INF304",
    intitule: "Algorithmique avancée",
    description: "Complexité, graphes, programmation dynamique, algorithmes d'optimisation.",
    credits_ects: 6,
    semestre: "S6",
    niveau: "L3",
    departement: "Informatique",
    prerequis: ["INF101", "MAT101"],
    enseignants: [{ num_enseignant: "ENS009", nom: "Fontaine", prenom: "Alexandre", role: "Responsable" }],
    etudiants_inscrits: 35,
    capacite_max: 45
  },
  {
    code_cours: "INF401",
    intitule: "NoSQL et Big Data",
    description: "MongoDB, Cassandra, Redis, Hadoop, Spark, traitement de données massives.",
    credits_ects: 6,
    semestre: "S7",
    niveau: "M1",
    departement: "Informatique",
    prerequis: ["INF301"],
    enseignants: [{ num_enseignant: "ENS001", nom: "Martin", prenom: "Pierre", role: "Responsable" }],
    etudiants_inscrits: 28,
    capacite_max: 35
  },
  {
    code_cours: "INF404",
    intitule: "Frameworks Front-End",
    description: "React, Vue.js, Angular, TypeScript, gestion d'état (Redux), tests front-end.",
    credits_ects: 5,
    semestre: "S7",
    niveau: "M1",
    departement: "Informatique",
    prerequis: ["INF302"],
    enseignants: [{ num_enseignant: "ENS005", nom: "Girard", prenom: "Thomas", role: "Responsable" }],
    etudiants_inscrits: 30,
    capacite_max: 35
  },
  {
    code_cours: "INF501",
    intitule: "Intelligence Artificielle",
    description: "Recherche heuristique, représentation des connaissances, systèmes experts, NLP.",
    credits_ects: 6,
    semestre: "S8",
    niveau: "M1",
    departement: "Informatique",
    prerequis: ["MAT201", "INF304"],
    enseignants: [{ num_enseignant: "ENS002", nom: "Dubois", prenom: "Claire", role: "Responsable" }],
    etudiants_inscrits: 25,
    capacite_max: 30
  },
  {
    code_cours: "INF502",
    intitule: "Machine Learning",
    description: "Régression, classification, clustering, réseaux de neurones, deep learning avec TensorFlow.",
    credits_ects: 6,
    semestre: "S9",
    niveau: "M2",
    departement: "Informatique",
    prerequis: ["INF501", "MAT102"],
    enseignants: [{ num_enseignant: "ENS002", nom: "Dubois", prenom: "Claire", role: "Responsable" }],
    etudiants_inscrits: 20,
    capacite_max: 25
  },
  {
    code_cours: "INF503",
    intitule: "Cloud Computing",
    description: "AWS, Azure, GCP, Docker, Kubernetes, infrastructure as code (Terraform).",
    credits_ects: 6,
    semestre: "S9",
    niveau: "M2",
    departement: "Informatique",
    prerequis: ["INF202", "INF303"],
    enseignants: [{ num_enseignant: "ENS010", nom: "Chevalier", prenom: "Nathalie", role: "Responsable" }],
    etudiants_inscrits: 22,
    capacite_max: 25
  }
]);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  ÉTUDIANTS  (35)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print("🎓 Insertion des étudiants...");
db.etudiants.insertMany([
  {
    num_etudiant: "E20240001",
    nom: "Dupont", prenom: "Marie",
    date_naissance: new Date("2003-05-15"),
    email: "marie.dupont@etu.universite.fr",
    telephone: "0612345601",
    adresse: { rue: "12 rue de la République", ville: "Paris", code_postal: "75001" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF301", intitule_cours: "Bases de données", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 15.5, statut: "validé" },
      { code_cours: "INF302", intitule_cours: "Programmation Web", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240002",
    nom: "Martin", prenom: "Lucas",
    date_naissance: new Date("2002-08-22"),
    email: "lucas.martin@etu.universite.fr",
    telephone: "0612345602",
    adresse: { rue: "45 avenue des Champs", ville: "Lyon", code_postal: "69001" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF301", intitule_cours: "Bases de données", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 12.0, statut: "validé" },
      { code_cours: "INF304", intitule_cours: "Algorithmique avancée", semestre: "S6", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 9.5, statut: "échoué" }
    ]
  },
  {
    num_etudiant: "E20240003",
    nom: "Bernard", prenom: "Sophie",
    date_naissance: new Date("2003-11-30"),
    email: "sophie.bernard@etu.universite.fr",
    telephone: "0612345603",
    adresse: { rue: "8 boulevard Victor Hugo", ville: "Marseille", code_postal: "13001" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT201", intitule_cours: "Analyse avancée", semestre: "S4", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: 17.0, statut: "validé" },
      { code_cours: "MAT102", intitule_cours: "Probabilités et statistiques", semestre: "S2", annee: 2023, date_inscription: new Date("2023-02-01"), note_finale: 16.5, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240004",
    nom: "Petit", prenom: "Nicolas",
    date_naissance: new Date("2001-03-10"),
    email: "nicolas.petit@etu.universite.fr",
    telephone: "0612345604",
    adresse: { rue: "23 rue Nationale", ville: "Lille", code_postal: "59000" },
    filiere: "Informatique", annee_entree: 2021,
    inscriptions: [
      { code_cours: "INF401", intitule_cours: "NoSQL et Big Data", semestre: "S7", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: null, statut: "en_cours" },
      { code_cours: "INF404", intitule_cours: "Frameworks Front-End", semestre: "S7", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240005",
    nom: "Leroy", prenom: "Emma",
    date_naissance: new Date("2004-07-19"),
    email: "emma.leroy@etu.universite.fr",
    telephone: "0612345605",
    adresse: { rue: "5 place Bellecour", ville: "Lyon", code_postal: "69002" },
    filiere: "Informatique", annee_entree: 2023,
    inscriptions: [
      { code_cours: "INF101", intitule_cours: "Introduction à l'informatique", semestre: "S1", annee: 2023, date_inscription: new Date("2023-09-01"), note_finale: 14.0, statut: "validé" },
      { code_cours: "MAT101", intitule_cours: "Algèbre linéaire", semestre: "S1", annee: 2023, date_inscription: new Date("2023-09-01"), note_finale: 11.5, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240006",
    nom: "Moreau", prenom: "Hugo",
    date_naissance: new Date("2002-12-05"),
    email: "hugo.moreau@etu.universite.fr",
    telephone: "0612345606",
    adresse: { rue: "17 rue du Commerce", ville: "Bordeaux", code_postal: "33000" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF301", intitule_cours: "Bases de données", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 18.5, statut: "validé" },
      { code_cours: "INF303", intitule_cours: "Génie logiciel", semestre: "S6", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240007",
    nom: "Simon", prenom: "Chloé",
    date_naissance: new Date("2003-04-28"),
    email: "chloe.simon@etu.universite.fr",
    telephone: "0612345607",
    adresse: { rue: "33 rue Saint-Michel", ville: "Toulouse", code_postal: "31000" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT201", intitule_cours: "Analyse avancée", semestre: "S4", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: 13.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240008",
    nom: "Michel", prenom: "Antoine",
    date_naissance: new Date("2000-09-14"),
    email: "antoine.michel@etu.universite.fr",
    telephone: "0612345608",
    adresse: { rue: "9 allée des Roses", ville: "Nantes", code_postal: "44000" },
    filiere: "Informatique", annee_entree: 2020,
    inscriptions: [
      { code_cours: "INF501", intitule_cours: "Intelligence Artificielle", semestre: "S8", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: 16.0, statut: "validé" },
      { code_cours: "INF502", intitule_cours: "Machine Learning", semestre: "S9", annee: 2025, date_inscription: new Date("2025-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240009",
    nom: "Garnier", prenom: "Lucie",
    date_naissance: new Date("2003-01-22"),
    email: "lucie.garnier@etu.universite.fr",
    telephone: "0612345609",
    adresse: { rue: "48 rue du Général de Gaulle", ville: "Strasbourg", code_postal: "67000" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF302", intitule_cours: "Programmation Web", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 19.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240010",
    nom: "Robin", prenom: "Maxime",
    date_naissance: new Date("2002-06-30"),
    email: "maxime.robin@etu.universite.fr",
    telephone: "0612345610",
    adresse: { rue: "14 rue Pasteur", ville: "Rennes", code_postal: "35000" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT101", intitule_cours: "Algèbre linéaire", semestre: "S1", annee: 2022, date_inscription: new Date("2022-09-01"), note_finale: 15.0, statut: "validé" },
      { code_cours: "MAT201", intitule_cours: "Analyse avancée", semestre: "S4", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240011",
    nom: "Durand", prenom: "Camille",
    date_naissance: new Date("2003-08-11"),
    email: "camille.durand@etu.universite.fr",
    telephone: "0612345611",
    adresse: { rue: "22 avenue Gambetta", ville: "Montpellier", code_postal: "34000" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF301", intitule_cours: "Bases de données", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 7.0, statut: "échoué" },
      { code_cours: "INF302", intitule_cours: "Programmation Web", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 13.5, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240012",
    nom: "Laurent", prenom: "Théo",
    date_naissance: new Date("2001-11-03"),
    email: "theo.laurent@etu.universite.fr",
    telephone: "0612345612",
    adresse: { rue: "6 rue des Lilas", ville: "Nice", code_postal: "06000" },
    filiere: "Informatique", annee_entree: 2021,
    inscriptions: [
      { code_cours: "INF401", intitule_cours: "NoSQL et Big Data", semestre: "S7", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 14.5, statut: "validé" },
      { code_cours: "INF503", intitule_cours: "Cloud Computing", semestre: "S9", annee: 2025, date_inscription: new Date("2025-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240013",
    nom: "Fontaine", prenom: "Sarah",
    date_naissance: new Date("2003-02-17"),
    email: "sarah.fontaine@etu.universite.fr",
    telephone: "0612345613",
    adresse: { rue: "31 rue Jean Jaurès", ville: "Grenoble", code_postal: "38000" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT102", intitule_cours: "Probabilités et statistiques", semestre: "S2", annee: 2023, date_inscription: new Date("2023-02-01"), note_finale: 18.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240014",
    nom: "Chevalier", prenom: "Romain",
    date_naissance: new Date("2002-10-25"),
    email: "romain.chevalier@etu.universite.fr",
    telephone: "0612345614",
    adresse: { rue: "17 rue Molière", ville: "Dijon", code_postal: "21000" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF303", intitule_cours: "Génie logiciel", semestre: "S6", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 16.5, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240015",
    nom: "Morel", prenom: "Alice",
    date_naissance: new Date("2004-03-08"),
    email: "alice.morel@etu.universite.fr",
    telephone: "0612345615",
    adresse: { rue: "3 rue du Moulin", ville: "Reims", code_postal: "51100" },
    filiere: "Informatique", annee_entree: 2023,
    inscriptions: [
      { code_cours: "INF101", intitule_cours: "Introduction à l'informatique", semestre: "S1", annee: 2023, date_inscription: new Date("2023-09-01"), note_finale: 16.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240016",
    nom: "Perrin", prenom: "Julien",
    date_naissance: new Date("2001-07-12"),
    email: "julien.perrin@etu.universite.fr",
    telephone: "0612345616",
    adresse: { rue: "50 cours Mirabeau", ville: "Aix-en-Provence", code_postal: "13100" },
    filiere: "Informatique", annee_entree: 2021,
    inscriptions: [
      { code_cours: "INF501", intitule_cours: "Intelligence Artificielle", semestre: "S8", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: 11.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240017",
    nom: "Roux", prenom: "Mélanie",
    date_naissance: new Date("2002-05-29"),
    email: "melanie.roux@etu.universite.fr",
    telephone: "0612345617",
    adresse: { rue: "11 rue des Fleurs", ville: "Clermont-Ferrand", code_postal: "63000" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT201", intitule_cours: "Analyse avancée", semestre: "S4", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: 14.5, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240018",
    nom: "Blanc", prenom: "Kevin",
    date_naissance: new Date("2003-09-16"),
    email: "kevin.blanc@etu.universite.fr",
    telephone: "0612345618",
    adresse: { rue: "27 rue d'Italie", ville: "Metz", code_postal: "57000" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF304", intitule_cours: "Algorithmique avancée", semestre: "S6", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 17.5, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240019",
    nom: "Guérin", prenom: "Laura",
    date_naissance: new Date("2004-01-05"),
    email: "laura.guerin@etu.universite.fr",
    telephone: "0612345619",
    adresse: { rue: "8 place du Capitole", ville: "Toulouse", code_postal: "31000" },
    filiere: "Informatique", annee_entree: 2023,
    inscriptions: [
      { code_cours: "INF101", intitule_cours: "Introduction à l'informatique", semestre: "S1", annee: 2023, date_inscription: new Date("2023-09-01"), note_finale: 12.5, statut: "validé" },
      { code_cours: "MAT101", intitule_cours: "Algèbre linéaire", semestre: "S1", annee: 2023, date_inscription: new Date("2023-09-01"), note_finale: 10.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240020",
    nom: "Mercier", prenom: "Alexis",
    date_naissance: new Date("2002-04-18"),
    email: "alexis.mercier@etu.universite.fr",
    telephone: "0612345620",
    adresse: { rue: "60 avenue Jean Mermoz", ville: "Paris", code_postal: "75008" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF301", intitule_cours: "Bases de données", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 13.0, statut: "validé" },
      { code_cours: "INF302", intitule_cours: "Programmation Web", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240021",
    nom: "Lemaire", prenom: "Pauline",
    date_naissance: new Date("2003-06-22"),
    email: "pauline.lemaire@etu.universite.fr",
    telephone: "0612345621",
    adresse: { rue: "4 rue du Bac", ville: "Paris", code_postal: "75007" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT101", intitule_cours: "Algèbre linéaire", semestre: "S1", annee: 2022, date_inscription: new Date("2022-09-01"), note_finale: 19.5, statut: "validé" },
      { code_cours: "MAT102", intitule_cours: "Probabilités et statistiques", semestre: "S2", annee: 2023, date_inscription: new Date("2023-02-01"), note_finale: 18.5, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240022",
    nom: "Renard", prenom: "Baptiste",
    date_naissance: new Date("2001-12-09"),
    email: "baptiste.renard@etu.universite.fr",
    telephone: "0612345622",
    adresse: { rue: "19 rue Sainte-Catherine", ville: "Bordeaux", code_postal: "33000" },
    filiere: "Informatique", annee_entree: 2020,
    inscriptions: [
      { code_cours: "INF503", intitule_cours: "Cloud Computing", semestre: "S9", annee: 2025, date_inscription: new Date("2025-09-01"), note_finale: null, statut: "en_cours" },
      { code_cours: "INF502", intitule_cours: "Machine Learning", semestre: "S9", annee: 2025, date_inscription: new Date("2025-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240023",
    nom: "Collin", prenom: "Inès",
    date_naissance: new Date("2003-03-14"),
    email: "ines.collin@etu.universite.fr",
    telephone: "0612345623",
    adresse: { rue: "7 rue Ampère", ville: "Lyon", code_postal: "69003" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF303", intitule_cours: "Génie logiciel", semestre: "S6", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 15.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240024",
    nom: "Fabre", prenom: "Edouard",
    date_naissance: new Date("2002-08-01"),
    email: "edouard.fabre@etu.universite.fr",
    telephone: "0612345624",
    adresse: { rue: "55 avenue Thiers", ville: "Marseille", code_postal: "13006" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT201", intitule_cours: "Analyse avancée", semestre: "S4", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: 10.5, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240025",
    nom: "Arnaud", prenom: "Justine",
    date_naissance: new Date("2001-05-27"),
    email: "justine.arnaud@etu.universite.fr",
    telephone: "0612345625",
    adresse: { rue: "2 impasse des Vignes", ville: "Poitiers", code_postal: "86000" },
    filiere: "Informatique", annee_entree: 2021,
    inscriptions: [
      { code_cours: "INF401", intitule_cours: "NoSQL et Big Data", semestre: "S7", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 16.0, statut: "validé" },
      { code_cours: "INF404", intitule_cours: "Frameworks Front-End", semestre: "S7", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 14.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240026",
    nom: "Picard", prenom: "Florian",
    date_naissance: new Date("2002-11-20"),
    email: "florian.picard@etu.universite.fr",
    telephone: "0612345626",
    adresse: { rue: "38 rue des Augustins", ville: "Caen", code_postal: "14000" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF302", intitule_cours: "Programmation Web", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 8.0, statut: "échoué" }
    ]
  },
  {
    num_etudiant: "E20240027",
    nom: "Gros", prenom: "Charlotte",
    date_naissance: new Date("2004-02-13"),
    email: "charlotte.gros@etu.universite.fr",
    telephone: "0612345627",
    adresse: { rue: "10 rue des Tanneurs", ville: "Strasbourg", code_postal: "67000" },
    filiere: "Informatique", annee_entree: 2023,
    inscriptions: [
      { code_cours: "INF101", intitule_cours: "Introduction à l'informatique", semestre: "S1", annee: 2023, date_inscription: new Date("2023-09-01"), note_finale: 17.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240028",
    nom: "Leclercq", prenom: "Simon",
    date_naissance: new Date("2003-07-04"),
    email: "simon.leclercq@etu.universite.fr",
    telephone: "0612345628",
    adresse: { rue: "21 avenue de la Gare", ville: "Amiens", code_postal: "80000" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT102", intitule_cours: "Probabilités et statistiques", semestre: "S2", annee: 2023, date_inscription: new Date("2023-02-01"), note_finale: 11.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240029",
    nom: "Vasseur", prenom: "Anaïs",
    date_naissance: new Date("2002-09-28"),
    email: "anais.vasseur@etu.universite.fr",
    telephone: "0612345629",
    adresse: { rue: "16 rue Nationale", ville: "Tours", code_postal: "37000" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF304", intitule_cours: "Algorithmique avancée", semestre: "S6", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 14.0, statut: "validé" },
      { code_cours: "INF303", intitule_cours: "Génie logiciel", semestre: "S6", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240030",
    nom: "Jacquet", prenom: "Grégoire",
    date_naissance: new Date("2001-04-02"),
    email: "gregoire.jacquet@etu.universite.fr",
    telephone: "0612345630",
    adresse: { rue: "44 rue de la Liberté", ville: "Dijon", code_postal: "21000" },
    filiere: "Informatique", annee_entree: 2020,
    inscriptions: [
      { code_cours: "INF501", intitule_cours: "Intelligence Artificielle", semestre: "S8", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: 15.5, statut: "validé" },
      { code_cours: "INF502", intitule_cours: "Machine Learning", semestre: "S9", annee: 2025, date_inscription: new Date("2025-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240031",
    nom: "Henry", prenom: "Lucie",
    date_naissance: new Date("2003-10-31"),
    email: "lucie.henry@etu.universite.fr",
    telephone: "0612345631",
    adresse: { rue: "5 rue des Arts", ville: "Nîmes", code_postal: "30000" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT201", intitule_cours: "Analyse avancée", semestre: "S4", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: 16.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240032",
    nom: "Gay", prenom: "Mathieu",
    date_naissance: new Date("2002-03-21"),
    email: "mathieu.gay@etu.universite.fr",
    telephone: "0612345632",
    adresse: { rue: "30 rue Barbès", ville: "Paris", code_postal: "75018" },
    filiere: "Informatique", annee_entree: 2022,
    inscriptions: [
      { code_cours: "INF301", intitule_cours: "Bases de données", semestre: "S5", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 10.0, statut: "validé" }
    ]
  },
  {
    num_etudiant: "E20240033",
    nom: "Rolland", prenom: "Manon",
    date_naissance: new Date("2004-06-09"),
    email: "manon.rolland@etu.universite.fr",
    telephone: "0612345633",
    adresse: { rue: "12 avenue Victor Hugo", ville: "Perpignan", code_postal: "66000" },
    filiere: "Informatique", annee_entree: 2023,
    inscriptions: [
      { code_cours: "INF101", intitule_cours: "Introduction à l'informatique", semestre: "S1", annee: 2023, date_inscription: new Date("2023-09-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240034",
    nom: "Gilles", prenom: "Mathilde",
    date_naissance: new Date("2003-08-25"),
    email: "mathilde.gilles@etu.universite.fr",
    telephone: "0612345634",
    adresse: { rue: "19 rue de l'Abbaye", ville: "Rouen", code_postal: "76000" },
    filiere: "Mathématiques", annee_entree: 2022,
    inscriptions: [
      { code_cours: "MAT102", intitule_cours: "Probabilités et statistiques", semestre: "S2", annee: 2023, date_inscription: new Date("2023-02-01"), note_finale: 15.5, statut: "validé" },
      { code_cours: "MAT201", intitule_cours: "Analyse avancée", semestre: "S4", annee: 2024, date_inscription: new Date("2024-02-01"), note_finale: null, statut: "en_cours" }
    ]
  },
  {
    num_etudiant: "E20240035",
    nom: "Schneider", prenom: "Victor",
    date_naissance: new Date("2001-01-30"),
    email: "victor.schneider@etu.universite.fr",
    telephone: "0612345635",
    adresse: { rue: "6 rue du Fossé des Treize", ville: "Strasbourg", code_postal: "67000" },
    filiere: "Informatique", annee_entree: 2020,
    inscriptions: [
      { code_cours: "INF503", intitule_cours: "Cloud Computing", semestre: "S9", annee: 2025, date_inscription: new Date("2025-09-01"), note_finale: null, statut: "en_cours" },
      { code_cours: "INF401", intitule_cours: "NoSQL et Big Data", semestre: "S7", annee: 2024, date_inscription: new Date("2024-09-01"), note_finale: 17.0, statut: "validé" }
    ]
  }
]);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  INDEX pour optimiser les requêtes
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print("🔧 Création des index...");
db.etudiants.createIndex({ num_etudiant: 1 }, { unique: true });
db.etudiants.createIndex({ filiere: 1 });
db.etudiants.createIndex({ "inscriptions.code_cours": 1 });
db.etudiants.createIndex({ "inscriptions.statut": 1 });
db.cours.createIndex({ code_cours: 1 }, { unique: true });
db.cours.createIndex({ niveau: 1 });
db.cours.createIndex({ departement: 1 });
db.cours.createIndex({ semestre: 1 });
db.enseignants.createIndex({ num_enseignant: 1 }, { unique: true });
db.enseignants.createIndex({ departement: 1 });

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  RÉSUMÉ
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
print("\n✅ Base de données initialisée avec succès !");
print("   • Étudiants  : " + db.etudiants.countDocuments());
print("   • Cours      : " + db.cours.countDocuments());
print("   • Enseignants: " + db.enseignants.countDocuments());
