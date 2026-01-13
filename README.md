# Rental Auto Manage

Plateforme web privée de gestion de location de voitures, destinée aux managers (admin).

## 🚀 Stack technique

- **Frontend**: React 19 + TypeScript
- **UI**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Query (@tanstack/react-query)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📦 Installation

```bash
npm install
```

## 🏃 Démarrage

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 🔐 Authentification

Identifiants de test :
- **Email**: `admin@rental-auto.com`
- **Mot de passe**: `admin123`

## 📁 Structure du projet

```
src/
├── components/       # Composants réutilisables
│   ├── Layout.tsx
│   ├── Sidebar.tsx
│   └── ProtectedRoute.tsx
├── contexts/         # Contextes React
│   └── AuthContext.tsx
├── pages/           # Pages de l'application
│   ├── Dashboard.tsx
│   ├── Clients.tsx
│   ├── Rentals.tsx
│   ├── Vehicles.tsx
│   ├── Contracts.tsx
│   ├── Settings.tsx
│   └── Login.tsx
├── services/        # Services API (mockés)
│   ├── auth.service.ts
│   ├── clients.service.ts
│   ├── vehicles.service.ts
│   ├── rentals.service.ts
│   ├── contracts.service.ts
│   ├── dashboard.service.ts
│   └── yousign.service.ts
└── types/           # Types TypeScript
    └── index.ts
```

## 🎯 Fonctionnalités

### Dashboard
- Vue d'ensemble avec statistiques clés
- Graphiques des locations par période
- Graphique du chiffre d'affaires

### Clients
- Liste des clients avec tableau
- Ajout, modification et suppression de clients
- Informations complètes (nom, adresse, permis, etc.)

### Locations
- Gestion des locations
- Filtres par statut (Actif, Bloqué, En attente)
- Export/Import (préparé)

### Véhicules
- Vue en cards
- Filtres par statut (Disponible, Occupé, Maintenance)
- Informations détaillées de chaque véhicule

### Contrats
- Liste des contrats signés
- Statut de signature
- Intégration Yousign (préparée)

### Paramètres
- Informations de l'entreprise
- Configuration Yousign
- Paramètres généraux

## 🔌 Intégration Yousign

L'application est préparée pour l'intégration Yousign :

- Service mocké dans `services/yousign.service.ts`
- Architecture prête pour le webhook réel
- Simulation du flux de signature électronique

Pour l'intégration réelle, il faudra :
1. Remplacer le service mocké par l'API Yousign
2. Configurer le webhook backend
3. Mettre à jour les services pour utiliser l'API réelle

## 🏗️ Architecture

- **Modulaire**: Code organisé par fonctionnalité
- **Scalable**: Structure prête pour l'ajout de nouvelles fonctionnalités
- **Type-safe**: TypeScript strict avec types complets
- **Mock-ready**: Services facilement remplaçables par des API réelles

## 📝 Notes

- Les données sont actuellement mockées (stockées en mémoire)
- L'authentification utilise un JWT mocké (base64)
- Pour la production, remplacer les services mockés par des appels API réels

## 🚧 Prochaines étapes

- [ ] Connexion à un backend réel
- [ ] Intégration Yousign complète
- [ ] Tests unitaires
- [ ] Tests d'intégration
- [ ] Optimisations de performance
