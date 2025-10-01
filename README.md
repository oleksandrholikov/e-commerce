# 📦 E-Commerce Project

## 📚 KANOV — Site e-commerce complet pour la vente de livres, mangas et accessoires


**KANOV** est un site commercial entièrement fonctionnel, conçu pour la vente de livres, de mangas et d’accessoires de lecture.
Ce projet offre une expérience d’achat en ligne complète et professionnelle, avec un accent mis sur l’ergonomie, la performance et la scalabilité.

---

## 🔍 Fonctionnalités principales

- Navigation intuitive par catégories : livres, mangas, accessoires
- Recherche et filtrage avancés des produits
- Design responsive pour ordinateurs et mobiles
- Inscription, connexion et gestion du profil utilisateur
- Panier d’achat et système de commande sécurisé
- Interface administrateur pour gérer les produits, commandes et utilisateurs
- Architecture basée sur une API (séparation frontend/backend)
- Authentification sécurisée avec gestion des rôles

---

## 🛠️ Technologies utilisées

- **Frontend:** React, Tailwind CSS  
- **Backend:** Symfony (API Platform)  
- **Base de données :** SQL (MySQL)

---

## 📂 Structure du projet
```
    .
    ├── client # Frontend React app
    ├── server # Symfony backend (API)
    └── README.md   
```

## 🚀 Guide d’installation

1. **Cloner le repository** 
```bash
    git clone  git@github.com:EpitechWebAcademiePromo2026/W-WEB-502-PAR-2-1-ecommerce-oleksandr.holikov.git ecommerce
    cd ecommerce
```

2.  **Installer les dépendances frontend**
```bash
    cd client
    npm install
```
3.  **Installer les dépendances backend**
```bash
    cd ../server
    composer install
```
4.  **RLancer le serveur backend**
```bash
    symfony serve
``` 
5.  **Lancer l’application React**
```bash
    cd ../client
    npm run dev
``` 
### 🔐 Configuration de l’environnement

Créez un fichier .env.local dans le dossier client et ajoutez-y le contenu suivant :
```
    DATABASE_URL="mysql://root:password@127.0.0.1:3306/kanov_db?serverVersion=8.0"
    MAILER_DSN=smtp://**
```

👥 Auteurs

    Kandyss CAMIER
    Aissatou-Labbo SOW
    Nicolas DONG
    Vivilia LOUIS-ADORE
    Oleksandr HOLIKOV

**🇬🇧 English — Project Title & Description**

## 📚 KANOV — Full-featured E-commerce Website for Books, Manga, and Accessories

**KANOV** is a fully functional commercial e-commerce website designed for selling books, manga, and reading accessories.  
This project delivers a complete and professional online shopping experience with a focus on usability, performance, and scalability.

---

## 🔍 Key Features

- User-friendly navigation with categories: books, manga, accessories
- Advanced product filtering and search
- Responsive design for desktop and mobile
- User registration, login, and profile management
- Shopping cart and secure checkout system
- Admin panel for managing products, orders, and users
- API-based architecture (frontend-backend separation)
- Secure authentication and role-based access control

---

## 🛠️ Technologies Used

- **Frontend:** React, Tailwind CSS  
- **Backend:** Symfony (API Platform)  
- **Database:** SQL (MySQL)

---

## 📂 Project Structure
```
    .
    ├── client # Frontend React app
    ├── server # Symfony backend (API)
    └── README.md   
```

## 🚀 Installation

1. **Clone the repository** 
```bash
    git clone  git@github.com:EpitechWebAcademiePromo2026/W-WEB-502-PAR-2-1-ecommerce-oleksandr.holikov.git ecommerce
    cd ecommerce
```

2.  **Go to the FrontEnd folder and install all dependencies**
```bash
    cd client
    npm install
```
3.  **Go to the server folder and install all dependencies**
```bash
    cd ../server
    composer install
```
4.  **Run the backEnd server**
```bash
    symfony serve
``` 
5.  **Run the React-App**
```bash
    cd ../client
    npm run dev
``` 
### 🔐 Environment Configuration

Create a .env.local file inside the server folder and add the following:
```
    DATABASE_URL="mysql://root:password@127.0.0.1:3306/kanov_db?serverVersion=8.0"
    MAILER_DSN=smtp://**
```

👥 Authors

    - Kandyss CAMIER
    - Aissatou-Labbo SOW
    - Nicolas DONG
    - Vivilia LOUIS-ADORE
    - Oleksandr HOLIKOV
