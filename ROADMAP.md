# Feuille de route - Offline CRM

## ✅ Fonctionnalités implémentées (v1.0)

### Gestion des contacts

- [x] Créer un contact
- [x] Modifier un contact
- [x] Supprimer un contact
- [x] Lister tous les contacts
- [x] Rechercher des contacts par nom/email
- [x] Filtrer par entreprise
- [x] Associer un contact à une entreprise

### Gestion des entreprises

- [x] Créer une entreprise
- [x] Modifier une entreprise
- [x] Supprimer une entreprise
- [x] Lister toutes les entreprises
- [x] Rechercher des entreprises
- [x] Voir les contacts d'une entreprise

### Gestion des notes

- [x] Ajouter une note sur un contact
- [x] Ajouter une note sur une entreprise
- [x] Supprimer une note
- [x] Afficher les notes par date

### Interface utilisateur

- [x] Design moderne avec shadcn/ui
- [x] Navigation intuitive
- [x] Responsive (mobile, tablette, desktop)
- [x] Thème clair

### Données

- [x] Stockage offline (localStorage)
- [x] Données de démonstration au premier lancement
- [x] Persistance des données

## 🚀 Améliorations prévues (v1.1)

### Priorité haute

- [ ] Mode sombre
- [ ] Export des données (JSON)
- [ ] Import des données (JSON)
- [ ] Confirmation avant suppression avec option "Ne plus demander"
- [ ] Toast notifications pour les actions réussies/échouées

### Priorité moyenne

- [ ] Tags/catégories pour contacts et entreprises
- [ ] Tri avancé (par date, nom, entreprise, etc.)
- [ ] Pagination pour grandes listes
- [ ] Statistiques et graphiques (dashboard amélioré)
- [ ] Historique des modifications

### Priorité basse

- [ ] Export CSV
- [ ] Photos de profil pour contacts
- [ ] Logo pour entreprises
- [ ] Champs personnalisables
- [ ] Templates de notes

## 🎯 Fonctionnalités futures (v2.0+)

### Gestion avancée

- [ ] Deals/Opportunités commerciales
- [ ] Pipeline de ventes
- [ ] Tâches et rappels
- [ ] Calendrier d'événements
- [ ] Suivi des interactions (emails, appels, réunions)
- [ ] Documents attachés

### Collaboration

- [ ] Synchronisation cloud (optionnelle)
- [ ] Partage de contacts/entreprises
- [ ] Équipes et permissions
- [ ] Activité en temps réel

### Intégrations

- [ ] Import depuis Google Contacts
- [ ] Import depuis LinkedIn
- [ ] Export vers Excel
- [ ] Webhook pour actions automatisées
- [ ] API REST

### Performance

- [ ] Migration vers IndexedDB
- [ ] Recherche full-text optimisée
- [ ] Lazy loading
- [ ] Cache intelligent
- [ ] Service Worker pour PWA

### UX/UI

- [ ] Raccourcis clavier
- [ ] Drag & drop
- [ ] Vues personnalisables (liste, grille, kanban)
- [ ] Thèmes personnalisables
- [ ] Multi-langue (i18n)

### Mobile

- [ ] Application mobile native (React Native)
- [ ] Scan de cartes de visite
- [ ] Synchronisation offline-first

## 💡 Idées en réflexion

- Intelligence artificielle pour suggestions
- Détection automatique de doublons
- Enrichissement automatique des données (via APIs publiques)
- Intégration email
- Chat intégré
- Rapports automatisés
- Backup automatique vers cloud

## 🐛 Bugs connus

Aucun bug connu pour le moment.

## 📝 Notes de développement

### Architecture technique

- React 19 + TypeScript
- React Router v7
- Tailwind CSS + shadcn/ui
- localStorage (migration vers IndexedDB prévue)

### Conventions de code

- ESLint pour le linting
- Prettier pour le formatage (à ajouter)
- Convention de nommage : camelCase pour variables, PascalCase pour composants
- Types TypeScript stricts activés

### Tests

- [ ] Tests unitaires (Vitest)
- [ ] Tests d'intégration
- [ ] Tests E2E (Playwright)

## 🤝 Contributions

Les suggestions et contributions sont les bienvenues ! Pour proposer une fonctionnalité :

1. Ouvrez une issue décrivant la fonctionnalité
2. Discutez de l'implémentation
3. Créez une pull request

## 📅 Calendrier

- **v1.0** : ✅ Terminé (Février 2026)
- **v1.1** : T2 2026 (prévu)
- **v2.0** : T4 2026 (prévu)

---

Dernière mise à jour : 18 février 2026
