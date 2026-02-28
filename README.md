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

## 🗄️ Base de données Supabase

L'application utilise **Supabase** pour les données et l'authentification (app dynamique et synchronisée en temps réel).

### Configuration

1. Créez un projet sur [supabase.com](https://supabase.com).
2. Dans **Settings > API**, copiez l’**URL** et la clé **anon public**.
3. Créez un fichier `.env` à la racine (voir `.env.example`) :
   ```env
   VITE_SUPABASE_URL=https://votre-projet.supabase.co
   VITE_SUPABASE_ANON_KEY=votre_cle_anon
   ```
4. Dans le tableau de bord Supabase, ouvrez **SQL Editor** et exécutez le script :
   `supabase/migrations/001_initial_schema.sql`
5. **Auth** : dans **Authentication > Users**, créez un utilisateur (ex. `admin@rentalauto.fr` / mot de passe de votre choix) pour vous connecter à l’app.

Optionnel : pour la **synchronisation temps réel**, activez Realtime sur les tables `clients`, `vehicles`, `rentals`, `contracts` dans **Database > Replication** (ou laissez le script SQL l’ajouter à la publication si disponible).

## 🔐 Authentification

Utilisez l’utilisateur créé dans Supabase (Auth). Exemple :
- **Email** : celui de l’utilisateur créé (ex. `admin@rentalauto.fr`)
- **Mot de passe** : celui défini dans Supabase

## 📁 Structure du projet

```
src/
├── components/       # Composants réutilisables
├── contexts/         # Contextes React
├── hooks/           # Hooks (ex. useRealtimeSync)
├── lib/              # Client Supabase et mappers
├── pages/            # Pages de l'application
├── services/         # Services (Supabase)
└── types/            # Types TypeScript
supabase/
└── migrations/       # Schéma SQL initial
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
- Filtres par statut (Actif, Passée, En attente)
- Export/Import (préparé)

### Véhicules
- Vue en cards
- Filtres par statut (Disponible, Occupé, Maintenance)
- Informations détaillées de chaque véhicule

### Contrats
- Liste des contrats signés
- Statut de signature
- Gestion manuelle des contrats

### Paramètres
- Informations de l'entreprise
- Paramètres généraux

## 🏗️ Architecture

- **Modulaire**: Code organisé par fonctionnalité
- **Scalable**: Structure prête pour l'ajout de nouvelles fonctionnalités
- **Type-safe**: TypeScript strict avec types complets
- **Mock-ready**: Services facilement remplaçables par des API réelles

## 📝 Notes

- Données et auth gérées par **Supabase** (PostgreSQL + Auth + Realtime).
- Les listes (clients, véhicules, locations, contrats) se mettent à jour en temps réel entre onglets et appareils.

## 🚧 Prochaines étapes

- [ ] Tests unitaires
- [ ] Tests d'intégration
- [ ] Optimisations de performance
