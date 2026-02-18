# Guide d'utilisation - Offline CRM

## 🚀 Démarrage rapide

### Installation

```bash
cd /home/madeorsk/Cloud/Marmelab/Code/hackdays/offline-crm
pnpm install
```

### Lancement de l'application

```bash
pnpm dev
```

L'application sera disponible sur `http://localhost:5173` (ou un autre port si celui-ci est occupé).

## 📖 Guide d'utilisation

### Page d'accueil

La page d'accueil affiche :

- Le nombre total de contacts
- Le nombre total d'entreprises
- Le nombre total de notes
- Des raccourcis vers les actions principales

### Gestion des contacts

#### Créer un contact

1. Cliquez sur "Contacts" dans la barre de navigation
2. Cliquez sur "Nouveau contact"
3. Remplissez le formulaire :
   - Prénom (requis)
   - Nom (requis)
   - Email (requis)
   - Téléphone (optionnel)
   - Entreprise (optionnel)
4. Cliquez sur "Créer le contact"

#### Rechercher des contacts

Sur la page des contacts, vous pouvez :

- Utiliser la barre de recherche pour filtrer par nom ou email
- Filtrer par entreprise via le menu déroulant

#### Voir les détails d'un contact

Cliquez sur une carte de contact pour voir :

- Les informations complètes
- L'entreprise associée (avec lien cliquable)
- Les notes liées au contact

#### Modifier un contact

1. Ouvrez la fiche du contact
2. Cliquez sur "Modifier"
3. Modifiez les informations
4. Cliquez sur "Enregistrer"

#### Supprimer un contact

1. Ouvrez la fiche du contact
2. Cliquez sur "Supprimer"
3. Confirmez la suppression

⚠️ **Attention** : La suppression d'un contact supprime également toutes les notes associées.

### Gestion des entreprises

#### Créer une entreprise

1. Cliquez sur "Companies" dans la barre de navigation
2. Cliquez sur "Nouvelle entreprise"
3. Remplissez le formulaire :
   - Nom de l'entreprise (requis)
   - Secteur d'activité (optionnel)
   - Adresse (optionnel)
4. Cliquez sur "Créer l'entreprise"

#### Voir les détails d'une entreprise

Sur la page d'une entreprise, vous verrez :

- Les informations de l'entreprise
- La liste des contacts associés (cliquables)
- Les notes liées à l'entreprise

#### Modifier/Supprimer une entreprise

Même processus que pour les contacts.

⚠️ **Attention** : Supprimer une entreprise :

- Supprime toutes les notes associées
- Retire la référence de l'entreprise sur tous les contacts liés (les contacts ne sont pas supprimés)

### Gestion des notes

Les notes peuvent être ajoutées sur :

- Les fiches de contacts
- Les fiches d'entreprises

#### Ajouter une note

1. Ouvrez une fiche contact ou entreprise
2. Dans la section "Notes", cliquez sur "Ajouter une note"
3. Écrivez votre note dans la fenêtre qui s'ouvre
4. Cliquez sur "Ajouter"

#### Supprimer une note

1. Trouvez la note à supprimer
2. Cliquez sur l'icône de corbeille
3. Confirmez la suppression

## 💾 Gestion des données

### Stockage local

Toutes les données sont stockées dans le `localStorage` du navigateur :

- Les données persistent entre les sessions
- Les données sont propres à ce navigateur
- Pas de synchronisation entre appareils

### Réinitialiser les données

Pour supprimer toutes les données et revenir aux données de démonstration :

1. Ouvrez la console du navigateur (F12)
2. Tapez : `localStorage.clear()`
3. Rechargez la page

### Sauvegarder les données

Pour créer une sauvegarde manuelle :

```javascript
// Dans la console du navigateur
const backup = {
  contacts: localStorage.getItem("crm_contacts"),
  companies: localStorage.getItem("crm_companies"),
  notes: localStorage.getItem("crm_notes"),
};
console.log(JSON.stringify(backup));
// Copiez le résultat et sauvegardez-le dans un fichier
```

### Restaurer une sauvegarde

```javascript
// Dans la console du navigateur
const backup = /* collez votre sauvegarde ici */;
localStorage.setItem('crm_contacts', backup.contacts);
localStorage.setItem('crm_companies', backup.companies);
localStorage.setItem('crm_notes', backup.notes);
// Rechargez la page
```

## 🎨 Personnalisation

### Modifier les couleurs

Éditez `src/index.css` pour changer les variables CSS :

```css
:root {
  --primary: 221.2 83.2% 53.3%; /* Couleur principale */
  --secondary: 210 40% 96.1%; /* Couleur secondaire */
  /* ... autres variables ... */
}
```

### Ajouter des champs personnalisés

1. Modifiez les types dans `src/types.ts`
2. Mettez à jour les formulaires correspondants
3. Ajoutez les champs dans l'affichage

## 🐛 Résolution de problèmes

### L'application ne démarre pas

- Vérifiez que vous avez installé les dépendances : `pnpm install`
- Vérifiez que le port n'est pas déjà utilisé
- Consultez les erreurs dans le terminal

### Les données ne se sauvegardent pas

- Vérifiez que le localStorage n'est pas désactivé dans votre navigateur
- Vérifiez que vous n'êtes pas en navigation privée
- Vérifiez l'espace disponible (le localStorage a une limite de ~5-10 MB)

### Les changements ne s'affichent pas

- Rechargez la page (Ctrl+R ou Cmd+R)
- Vérifiez la console du navigateur pour les erreurs

## 📞 Support

Pour toute question ou problème, consultez le fichier README.md principal ou ouvrez une issue.
