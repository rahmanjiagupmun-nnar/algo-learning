# 🎓 Algo Learning App

Application d'apprentissage de l'algorithmique pour débutants.

## 🛠️ Technologies

- **Backend** : Django 5.0 + Django REST Framework
- **Frontend** : React 18 + Vite + Tailwind CSS
- **Base de données** : SQLite (développement) / PostgreSQL (production)
- **Authentification** : JWT (JSON Web Tokens)

## 📋 Prérequis

- Python 3.10+
- Node.js 18+
- npm ou yarn

## 🚀 Installation

### Backend (Django)
```bash
# Cloner le repository
git clone https://github.com/votre-username/algo-learning-app.git
cd algo-learning-app

# Créer et activer l'environnement virtuel
cd backend
python -m venv venv
source venv/bin/activate  # Mac/Linux
# OU
venv\Scripts\activate     # Windows

# Installer les dépendances
pip install -r requirements.txt

# Créer le fichier .env (copier depuis .env.example)
cp ../.env.example .env
# Modifier .env avec vos valeurs

# Créer la base de données
python manage.py migrate

# Créer un superutilisateur
python manage.py createsuperuser

# Lancer le serveur
python manage.py runserver
```

Le backend sera accessible sur http://localhost:8000

### Frontend (React)
```bash
# Dans un nouveau terminal
cd frontend

# Installer les dépendances
npm install

# Créer le fichier .env
cp ../.env.example .env
# Modifier si nécessaire

# Lancer le serveur de développement
npm run dev
```

Le frontend sera accessible sur http://localhost:3000

## 📚 Fonctionnalités

- ✅ Authentification utilisateur (inscription/connexion)
- ✅ Parcours de leçons interactives
- ✅ Quiz de compréhension
- ✅ Suivi de progression
- ✅ Système de points et niveaux
- ✅ Interface responsive

## 🗂️ Structure du Projet


algo-learning-app/
├── backend/              # API Django
│   ├── algo_backend/     # Configuration Django
│   ├── users/            # App gestion utilisateurs
│   ├── lessons/          # App leçons et quiz
│   └── progress/         # App progression utilisateur
├── frontend/             # Application React
│   ├── src/
│   │   ├── components/   # Composants réutilisables
│   │   ├── pages/        # Pages de l'application
│   │   └── services/     # Appels API
│   └── public/
└── README.md


