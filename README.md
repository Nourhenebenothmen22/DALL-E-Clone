# AI Image Generator - DALL-E Clone

Une application web de génération d'images IA utilisant Pollinations.ai avec fonctionnalités de partage communautaire.

## 🚀 Fonctionnalités

- **Génération d'images** via Pollinations.ai
- **Stockage cloud** avec Cloudinary
- **Base de données** MongoDB pour sauvegarde
- **Interface moderne** avec React.js
- **Partage communautaire** des créations
- **Téléchargement** des images générées

## 🛠️ Technologies Utilisées

### Frontend
- React.js 18
- Tailwind CSS
- Vite

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- Cloudinary SDK

### Services externes
- Pollinations.ai (génération d'images)
- Cloudinary (stockage)
- MongoDB Atlas (base de données)

## 📁 Structure du Projet

ai-image-generator/
├── frontend/                  # Application React
│   ├── src/
│   │   ├── components/        # Composants réutilisables
│   │   ├── pages/             # Pages de l'application
│   │   ├── assets/            # Images et ressources
│   │   └── utils/             # Fonctions utilitaires
│   └── package.json
├── backend/                   # API Node.js
│   ├── routes/                # Routes API
│   ├── mongodb/               # Configuration base de données
│   └── package.json
└── README.md



## ⚡ Installation et Démarrage

### Prérequis
- Node.js 16+
- MongoDB Atlas ou local
- Compte Cloudinary

### 1. Backend Setup
```bash
cd backend
npm install

# Créer le fichier .env
echo "MONGO_URL=votre_url_mongodb
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=votre_api_key
CLOUDINARY_API_SECRET=votre_api_secret
PORT=8080" > .env

npm start
### 2. Frontend Setup
cd frontend
npm install

# Créer le fichier .env
echo "VITE_API_URL=http://localhost:8080" > .env
npm run dev


🙏 Remerciements
Pollinations.ai pour le service de génération d'images

Cloudinary pour l'hébergement d'images

MongoDB pour la base de données

La communauté React.js
