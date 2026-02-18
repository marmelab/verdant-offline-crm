# Offline CRM

Un CRM (Customer Relationship Management) basique et moderne fonctionnant entièrement hors ligne, construit avec React, TypeScript, React Router v7 et shadcn/ui.

## 🚀 Fonctionnalités

- **Gestion des contacts** : Créer, modifier, supprimer et rechercher des contacts
- **Gestion des entreprises** : Organiser vos contacts par entreprise
- **Notes** : Ajouter des notes sur les contacts et les entreprises
- **Stockage offline** : Toutes les données sont stockées localement dans votre navigateur (localStorage)
- **Interface moderne** : UI élégante construite avec shadcn/ui et Tailwind CSS
- **Recherche et filtrage** : Recherche rapide et filtrage par entreprise
- **Responsive** : Fonctionne sur desktop, tablette et mobile

## 📋 Modèle de données

### Contact

- Prénom et nom
- Email (requis)
- Téléphone (optionnel)
- Entreprise associée (optionnel)
- Notes liées

### Entreprise

- Nom
- Secteur d'activité (optionnel)
- Adresse (optionnel)
- Liste des contacts
- Notes liées

### Note

- Cible (contact ou entreprise)
- Contenu
- Date de création

## 🛠️ Technologies utilisées

- **React 19** - Framework UI
- **TypeScript** - Typage statique
- **React Router v7** - Routing
- **Vite** - Build tool et dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - Composants UI
- **Lucide React** - Icônes
- **localStorage** - Persistance des données

## 📦 Installation

```bash
# Installer les dépendances
pnpm install
```

## 🚀 Démarrage

```bash
# Lancer le serveur de développement
pnpm dev
```

L'application sera accessible sur `http://localhost:5173`

## 🏗️ Build

```bash
# Créer un build de production
pnpm build

# Prévisualiser le build
pnpm preview
```

## 📁 Structure du projet

```
offline-crm/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── ui/             # Composants shadcn/ui
│   │   └── NoteList.tsx    # Liste de notes
│   ├── layout/             # Layout de l'application
│   │   └── RootLayout.tsx  # Layout principal avec navigation
│   ├── lib/                # Utilitaires et logique métier
│   │   ├── storage.ts      # API de stockage localStorage
│   │   ├── seed.ts         # Données de démonstration
│   │   └── utils.ts        # Fonctions utilitaires
│   ├── pages/              # Pages de l'application
│   │   ├── Home.tsx
│   │   ├── Contacts.tsx
│   │   ├── ContactDetail.tsx
│   │   ├── ContactForm.tsx
│   │   ├── Companies.tsx
│   │   ├── CompanyDetail.tsx
│   │   └── CompanyForm.tsx
│   ├── types.ts            # Types TypeScript
│   ├── routes.tsx          # Configuration du routing
│   ├── app.tsx             # Composant racine
│   ├── main.tsx            # Point d'entrée
│   └── index.css           # Styles globaux
├── package.json
├── vite.config.ts
├── tailwind.config.cjs
└── tsconfig.json
```

## 💾 Stockage des données

Toutes les données sont stockées dans le `localStorage` de votre navigateur sous les clés suivantes :

- `crm_contacts` : Liste des contacts
- `crm_companies` : Liste des entreprises
- `crm_notes` : Liste des notes

⚠️ **Important** : Les données sont stockées localement et ne sont pas synchronisées entre appareils. Vider le cache du navigateur supprimera toutes les données.

## 🎨 Personnalisation

Les couleurs et le thème peuvent être personnalisés dans `src/index.css` et `tailwind.config.cjs`.

## 📝 Données de démonstration

Au premier lancement, l'application charge automatiquement des données de démonstration :

- 3 entreprises
- 8 contacts
- 5 notes

Pour réinitialiser les données, ouvrez la console du navigateur et tapez :

```javascript
localStorage.clear();
```

Puis rechargez la page.

## 🔮 Améliorations futures

- Export/import des données (JSON, CSV)
- Synchronisation cloud (optionnelle)
- Gestion des tags
- Historique des interactions
- Rappels et tâches
- Migration vers IndexedDB pour de meilleures performances
- Mode sombre

## 📄 Licence

ISC

## 👤 Auteur

Créé avec ❤️ pour gérer vos contacts en mode offline.
