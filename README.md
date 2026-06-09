# 🧠 KnowZone — Plateforme de Quiz Digital

Plateforme de quiz interactifs sur l'informatique, développée avec **Angular 17** (standalone components) et un backend JSON simulé.

## 🎨 Palette de couleurs
- **Berry Velvet** `#B23A5D` — couleur principale
- **Peach Whip** `#F8C6A0` — accent chaud
- **Vanilla Glow** `#F4E6D2` — fond doux
- **Rose Cloud** `#E8A7B5` — accent secondaire
- **Olive Mist** `#9DAA77` — succès / nature

---

## 🚀 Installation & Lancement

### Prérequis
- Node.js >= 18
- Angular CLI >= 17

```bash
# 1. Cloner / extraire le projet
cd quiz-app

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
ng serve

# 4. Ouvrir dans le navigateur
http://localhost:4200
```

---

## 🔑 Comptes de démonstration

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Admin | admin@quiz.ma | Admin123 |
| Utilisateur | ikram@example.com | User1234 |
| Utilisateur | siham@example.com | User1234 |

> Les boutons "Comptes démo" sur la page de connexion remplissent automatiquement les champs.

---

## 📁 Structure du projet

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/           — Barre de navigation sticky
│   │   ├── home/             — Page d'accueil avec hero et quiz populaires
│   │   ├── quiz-list/        — Liste avec filtres (catégorie, difficulté, recherche)
│   │   ├── quiz-detail/      — Détail d'un quiz + mini-leaderboard
│   │   ├── quiz-play/        — Interface de jeu (timer, options, explication)
│   │   ├── results/          — Page de résultats détaillée
│   │   ├── leaderboard/      — Classement global avec podium
│   │   ├── auth/
│   │   │   ├── login/        — Connexion
│   │   │   └── register/     — Inscription avec validation
│   │   └── admin/
│   │       ├── dashboard/    — Tableau de bord avec statistiques
│   │       ├── quiz-form/    — Création/édition de quiz
│   │       ├── quiz-manage/  — Gestion des quiz (publier, supprimer)
│   │       └── user-manage/  — Gestion des utilisateurs (bloquer, supprimer)
│   ├── services/
│   │   ├── auth.service.ts   — Authentification (login/register/logout)
│   │   └── data.service.ts   — CRUD données (localStorage + JSON)
│   ├── models/
│   │   └── quiz.model.ts     — Interfaces TypeScript
│   └── guards/
│       ├── auth.guard.ts     — Protection routes utilisateur
│       └── admin.guard.ts    — Protection routes admin
├── assets/
│   └── data.json             — Données initiales (quiz, users, scores)
└── styles.css                — Styles globaux + variables CSS
```

---

## ✨ Fonctionnalités implémentées

### 👤 Visiteur (non connecté)
- ✅ Page d'accueil avec quiz populaires et statistiques
- ✅ Liste complète des quiz avec filtres
- ✅ Détail d'un quiz (sans pouvoir jouer)
- ✅ Classement global (leaderboard)
- ✅ Pages d'inscription et connexion

### 👥 Utilisateur connecté
- ✅ Passer un quiz avec chronomètre non-interruptible
- ✅ Correction immédiate après chaque réponse + explication
- ✅ Score calculé (points de base + bonus de rapidité)
- ✅ Page de résultats détaillée
- ✅ Score soumis au leaderboard
- ✅ Redirection automatique si non authentifié

### ⚙️ Administrateur
- ✅ Tableau de bord avec statistiques complètes
- ✅ Créer un quiz (titre, image, catégorie, difficulté, durée, questions)
- ✅ Types de questions : QCM, Choix multiple, Vrai/Faux
- ✅ Validation : min. 5 questions, explication obligatoire, bonne réponse requise
- ✅ Modifier et supprimer des quiz
- ✅ Publier / mettre en brouillon
- ✅ Gérer les utilisateurs (bloquer, débloquer, supprimer)
- ✅ Statistiques : utilisateurs, quiz, parties, scores

---

## ⚖️ Règles métier respectées

| Règle | Implémentation |
|-------|---------------|
| Quiz ≥ 5 questions | Bloqué à la publication |
| Chrono non-interruptible | `setInterval` sans pause |
| Score = précision + rapidité | Bonus si réponse < moitié du temps |
| Options minimum 2 | Validation du formulaire admin |
| Leaderboard public | Accessible sans connexion |
| Questions non répondues = incorrectes | Fin auto à 0 secondes |

---

## 🗄️ Persistance des données

Les données sont stockées dans **localStorage** (initialisées depuis `data.json`).
- Tout ce que vous créez / modifiez / supprimez est persisté entre les sessions
- Pour réinitialiser : `localStorage.removeItem('quizAppData')` dans la console

---

## 📚 Quiz disponibles (6 sujets)

1. 🌐 **HTML & CSS Fondamentaux** — Facile — 10 min
2. ⚡ **JavaScript Avancé** — Difficile — 15 min
3. 🧮 **Algorithmes & Structures de Données** — Moyen — 12 min
4. 🗄️ **Bases de Données SQL** — Moyen — 10 min
5. 🌍 **Réseaux & Protocoles** — Facile — 8 min
6. 🔐 **Sécurité Informatique** — Difficile — 15 min

---

## 🔧 Réalisé par

- **Marhaoui Ikram**
- **El Mouden Siham**

Encadrées par : **Chakri Sana**  
Filière : **ILISI** — Faculté des Sciences et Techniques, Mohammedia  
Année universitaire : **2025 — 2026**
# projet_quiz
