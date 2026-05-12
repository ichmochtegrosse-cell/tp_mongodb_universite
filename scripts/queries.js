// =============================================================
//  TP MongoDB - Gestion d'une Université
//  Script de requêtes (exercices + requêtes avancées)
//  Usage : mongosh universite queries.js
// =============================================================

use("universite");

print("═══════════════════════════════════════════════════════");
print("  REQUÊTES DE BASE  (Exercices du TP)");
print("═══════════════════════════════════════════════════════");

// ── Exercice 4 : Étudiants de la filière Informatique ────────
print("\n📌 Ex.4 — Étudiants en Informatique :");
db.etudiants.find({ filiere: "Informatique" }, { nom: 1, prenom: 1, filiere: 1, _id: 0 }).forEach(e =>
  print(`   ${e.prenom} ${e.nom}`)
);

// ── Exercice 5 : Cours de niveau L3 ──────────────────────────
print("\n📌 Ex.5 — Cours de niveau L3 :");
db.cours.find({ niveau: "L3" }, { code_cours: 1, intitule: 1, credits_ects: 1, _id: 0 }).forEach(c =>
  print(`   [${c.code_cours}] ${c.intitule}  (${c.credits_ects} ECTS)`)
);

// ── Exercice 6 : Nombre d'étudiants par filière ──────────────
print("\n📌 Ex.6 — Étudiants par filière :");
db.etudiants.aggregate([
  { $group: { _id: "$filiere", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
]).forEach(r => print(`   ${r._id} : ${r.total} étudiants`));


print("\n═══════════════════════════════════════════════════════");
print("  REQUÊTES AVANCÉES");
print("═══════════════════════════════════════════════════════");

// ── R1 : Étudiants ayant validé INF301 avec note > 14 ────────
print("\n🔍 R1 — Étudiants ayant validé INF301 avec note > 14 :");
db.etudiants.find(
  { inscriptions: { $elemMatch: { code_cours: "INF301", statut: "validé", note_finale: { $gt: 14 } } } },
  { nom: 1, prenom: 1, "inscriptions.$": 1, _id: 0 }
).forEach(e => {
  const insc = e.inscriptions[0];
  print(`   ${e.prenom} ${e.nom}  →  ${insc.note_finale}/20`);
});

// ── R2 : Moyenne des notes par cours ─────────────────────────
print("\n🔍 R2 — Moyenne des notes par cours :");
db.etudiants.aggregate([
  { $unwind: "$inscriptions" },
  { $match: { "inscriptions.note_finale": { $ne: null } } },
  { $group: {
      _id: { code: "$inscriptions.code_cours", intitule: "$inscriptions.intitule_cours" },
      moyenne: { $avg: "$inscriptions.note_finale" },
      nb_notes: { $sum: 1 }
  }},
  { $sort: { "_id.code": 1 } }
]).forEach(r =>
  print(`   [${r._id.code}] ${r._id.intitule} — Moy: ${r.moyenne.toFixed(2)} (${r.nb_notes} notes)`)
);

// ── R3 : Taux de réussite par cours ──────────────────────────
print("\n🔍 R3 — Taux de réussite par cours :");
db.etudiants.aggregate([
  { $unwind: "$inscriptions" },
  { $match: { "inscriptions.statut": { $in: ["validé", "échoué"] } } },
  { $group: {
      _id: "$inscriptions.code_cours",
      total: { $sum: 1 },
      valides: { $sum: { $cond: [{ $eq: ["$inscriptions.statut", "validé"] }, 1, 0] } }
  }},
  { $project: {
      taux: { $multiply: [{ $divide: ["$valides", "$total"] }, 100] },
      valides: 1, total: 1
  }},
  { $sort: { taux: -1 } }
]).forEach(r =>
  print(`   ${r._id} : ${r.taux.toFixed(0)}% (${r.valides}/${r.total})`)
);

// ── R4 : Étudiants en échec (au moins 1 cours échoué) ────────
print("\n🔍 R4 — Étudiants avec au moins un cours échoué :");
db.etudiants.find(
  { "inscriptions.statut": "échoué" },
  { nom: 1, prenom: 1, filiere: 1, _id: 0 }
).forEach(e => print(`   ${e.prenom} ${e.nom}  (${e.filiere})`));

// ── R5 : Cours avec le plus d'inscrits ───────────────────────
print("\n🔍 R5 — Top 5 des cours les plus remplis :");
db.cours.find({}, { code_cours: 1, intitule: 1, etudiants_inscrits: 1, capacite_max: 1, _id: 0 })
  .sort({ etudiants_inscrits: -1 }).limit(5)
  .forEach(c =>
    print(`   [${c.code_cours}] ${c.intitule}  —  ${c.etudiants_inscrits}/${c.capacite_max}`)
  );

// ── R6 : Enseignants du département Informatique ─────────────
print("\n🔍 R6 — Enseignants en Informatique :");
db.enseignants.find(
  { departement: "Informatique" },
  { nom: 1, prenom: 1, grade: 1, _id: 0 }
).forEach(e => print(`   ${e.prenom} ${e.nom}  —  ${e.grade}`));

// ── R7 : Répartition des grades enseignants ──────────────────
print("\n🔍 R7 — Répartition des grades enseignants :");
db.enseignants.aggregate([
  { $group: { _id: "$grade", count: { $sum: 1 } } },
  { $sort: { count: -1 } }
]).forEach(r => print(`   ${r._id} : ${r.count}`));

// ── R8 : Étudiants inscrits dans plusieurs cours en_cours ─────
print("\n🔍 R8 — Étudiants avec 2+ cours en cours :");
db.etudiants.aggregate([
  { $project: {
      nom: 1, prenom: 1,
      en_cours: {
        $size: { $filter: {
          input: "$inscriptions",
          as: "i",
          cond: { $eq: ["$$i.statut", "en_cours"] }
        }}
      }
  }},
  { $match: { en_cours: { $gte: 2 } } },
  { $sort: { en_cours: -1 } }
]).forEach(e => print(`   ${e.prenom} ${e.nom} — ${e.en_cours} cours en cours`));

// ── R9 : Cours M2 disponibles ────────────────────────────────
print("\n🔍 R9 — Cours de niveau M2 :");
db.cours.find({ niveau: "M2" }, { code_cours: 1, intitule: 1, credits_ects: 1, _id: 0 })
  .forEach(c => print(`   [${c.code_cours}] ${c.intitule}  (${c.credits_ects} ECTS)`));

// ── R10 : Statistiques globales ──────────────────────────────
print("\n🔍 R10 — Statistiques globales de la base :");
print(`   Total étudiants  : ${db.etudiants.countDocuments()}`);
print(`   Total cours      : ${db.cours.countDocuments()}`);
print(`   Total enseignants: ${db.enseignants.countDocuments()}`);
const stats = db.etudiants.aggregate([
  { $unwind: "$inscriptions" },
  { $group: {
      _id: null,
      total_inscriptions: { $sum: 1 },
      notes_renseignees: { $sum: { $cond: [{ $ne: ["$inscriptions.note_finale", null] }, 1, 0] } }
  }}
]).toArray()[0];
print(`   Total inscriptions: ${stats.total_inscriptions}`);
print(`   Notes renseignées : ${stats.notes_renseignees}`);

print("\n✅ Toutes les requêtes exécutées avec succès !");
