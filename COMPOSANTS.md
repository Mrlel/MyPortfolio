# Documentation des Composants

## Structure des Composants

### Pages

#### Home.jsx
Page principale qui assemble tous les composants du portfolio.

**Composants inclus:**
- Navbar
- Hero
- About
- Skills
- Projects
- Experience
- Contact
- Footer

### Composants

#### Navbar.jsx
Barre de navigation responsive avec menu mobile.

**Fonctionnalités:**
- Navigation par ancres (#accueil, #a-propos, etc.)
- Menu hamburger pour mobile
- Design fixe en haut de page

#### Hero.jsx
Section d'accueil avec présentation principale.

**Données affichées:**
- Nom et prénom
- Titre professionnel
- Biographie
- Liens vers GitHub, LinkedIn
- Bouton de contact

**API utilisée:** `GET /api/profil`

#### About.jsx
Section "À propos" avec informations détaillées.

**Données affichées:**
- Biographie complète
- Email
- Téléphone
- Site web
- Avatar avec initiales

**API utilisée:** `GET /api/profil`

#### Skills.jsx
Affichage des compétences avec barres de progression.

**Données affichées:**
- Compétences groupées par catégorie
- Niveau de maîtrise (0-100%)
- Barres de progression animées

**API utilisée:** `GET /api/competences/by-category`

#### Projects.jsx
Grille de projets avec cartes.

**Données affichées:**
- Titre du projet
- Description
- Image
- Liens démo et GitHub

**API utilisée:** `GET /api/projets`

#### Experience.jsx
Parcours professionnel et formations.

**Données affichées:**
- Expériences professionnelles (poste, entreprise, dates, description)
- Formations (diplôme, établissement, dates)

**API utilisées:**
- `GET /api/experiences`
- `GET /api/formations`

#### Contact.jsx
Formulaire de contact avec validation.

**Champs:**
- Nom
- Email
- Sujet
- Message

**Fonctionnalités:**
- Validation des champs
- Messages de succès/erreur
- Réinitialisation après envoi

**API utilisée:** `POST /api/contact`

#### Footer.jsx
Pied de page simple avec copyright.

#### Loading.jsx
Composant de chargement avec spinner animé.

## Services API

### api.js
Configuration Axios avec:
- Base URL depuis les variables d'environnement
- Intercepteur pour ajouter le token d'authentification
- Headers par défaut

### Services Spécifiques

Chaque service expose des méthodes pour interagir avec l'API:

- **profilService**: getProfil, updateProfil
- **projetService**: getAllProjets, getFeaturedProjets, getProjet, createProjet, updateProjet, deleteProjet
- **competenceService**: getAllCompetences, getCompetencesByCategory, createCompetence, updateCompetence, deleteCompetence
- **experienceService**: getAllExperiences, createExperience, updateExperience, deleteExperience
- **formationService**: getAllFormations, createFormation, updateFormation, deleteFormation
- **contactService**: sendMessage, getAllMessages, markAsRead, deleteMessage

## Styles et Animations

### Tailwind CSS
Tous les composants utilisent Tailwind CSS pour le styling.

### Animations personnalisées
- `animate-fade-in`: Animation d'apparition en fondu
- Barres de progression animées
- Transitions sur les boutons et liens

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg
- Menu hamburger pour mobile
- Grilles adaptatives

## Bonnes Pratiques

1. **Gestion d'état**: useState pour l'état local
2. **Effets**: useEffect pour les appels API au montage
3. **Gestion d'erreurs**: try/catch avec console.error
4. **Accessibilité**: Labels sur les formulaires, alt sur les images
5. **Performance**: Chargement des données au montage uniquement
