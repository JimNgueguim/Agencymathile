# Nanny Agency Platform

Une plateforme moderne de gestion pour agence de services à domicile, construite avec Next.js, TypeScript, Tailwind CSS et Supabase.

## 🚀 Fonctionnalités

### Pour les Administrateurs
- **Dashboard complet** avec statistiques en temps réel
- **Gestion des employés** : ajout, modification, suppression
- **Assignation de tâches** aux employés
- **Gestion des candidatures** : examen et approbation
- **Suivi des rapports** soumis par les employés
- **Tableaux de bord** avec métriques de performance

### Pour les Employés
- **Dashboard personnel** avec vue d'ensemble des tâches
- **Gestion des tâches** : consulter, commencer, terminer
- **Création de rapports** d'activité
- **Profil utilisateur** avec informations personnelles
- **Historique des activités** et performances

## 🛠️ Technologies Utilisées

- **Frontend** : Next.js 14, React 18, TypeScript
- **Styling** : Tailwind CSS, Radix UI
- **Base de données** : Supabase (PostgreSQL)
- **Authentification** : Supabase Auth
- **State Management** : TanStack Query (React Query)
- **Formulaires** : React Hook Form + Zod
- **UI Components** : shadcn/ui

## 📋 Prérequis

- Node.js 18+ 
- pnpm (recommandé) ou npm
- Compte Supabase

## 🚀 Installation

1. **Cloner le repository**
```bash
git clone <repository-url>
cd nanny-agency-platform
```

2. **Installer les dépendances**
```bash
pnpm install
```

3. **Configuration Supabase**

Créez un nouveau projet sur [Supabase](https://supabase.com) et récupérez vos clés d'API.

4. **Variables d'environnement**

Créez un fichier `.env.local` à la racine du projet :

```env
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_clé_anon_supabase
SUPABASE_SERVICE_ROLE_KEY=votre_clé_service_role_supabase
```

5. **Configuration de la base de données**

Exécutez le script SQL dans votre projet Supabase (SQL Editor) :

```sql
-- Copiez le contenu du fichier scripts/setup-database.sql
```

> **Note importante** : Le script SQL a été corrigé pour éviter l'erreur de syntaxe avec le mot réservé `references`. La colonne a été renommée en `professional_references`.

6. **Créer les utilisateurs de démonstration**

Dans l'interface Supabase Auth, créez manuellement ces utilisateurs :

**Admin :**
- Email: `admin@nanny-agency.fr`
- Mot de passe: `admin123`

**Employé :**
- Email: `employee@nanny-agency.fr`
- Mot de passe: `employee123`

7. **Lancer le serveur de développement**
```bash
pnpm dev
```

Le projet sera accessible sur `http://localhost:3000`

## 👥 Comptes de Démonstration

### Administrateur
- **Email** : `admin@nanny-agency.fr`
- **Mot de passe** : `admin123`
- **Accès** : Dashboard complet, gestion des employés, tâches, candidatures

### Employé
- **Email** : `employee@nanny-agency.fr`
- **Mot de passe** : `employee123`
- **Accès** : Dashboard employé, gestion des tâches, rapports

## 📁 Structure du Projet

```
nanny-agency-platform/
├── app/                    # Pages Next.js (App Router)
│   ├── admin/             # Pages administrateur
│   ├── employee/          # Pages employé
│   ├── login/             # Page de connexion
│   └── globals.css        # Styles globaux
├── components/            # Composants React
│   ├── ui/               # Composants UI (shadcn/ui)
│   ├── admin-sidebar.tsx # Sidebar administrateur
│   └── employee-sidebar.tsx # Sidebar employé
├── hooks/                # Hooks personnalisés
│   ├── use-auth.tsx      # Authentification
│   ├── use-tasks.ts      # Gestion des tâches
│   └── use-reports.ts    # Gestion des rapports
├── lib/                  # Utilitaires et configuration
│   ├── supabase.ts       # Client Supabase
│   └── database.types.ts # Types TypeScript
└── scripts/              # Scripts SQL
    └── setup-database.sql # Configuration BDD
```

## 🔧 Configuration Avancée

### Personnalisation des Styles

Les couleurs et thèmes peuvent être modifiés dans :
- `tailwind.config.ts` - Configuration Tailwind
- `app/globals.css` - Variables CSS personnalisées

### Ajout de Nouvelles Fonctionnalités

1. **Nouvelle table** : Ajoutez la structure dans `scripts/setup-database.sql`
2. **Types TypeScript** : Mettez à jour `lib/database.types.ts`
3. **Hooks** : Créez un nouveau hook dans `hooks/`
4. **Composants** : Ajoutez les composants dans `components/`

## 🚀 Déploiement

### Vercel (Recommandé)

1. Connectez votre repository GitHub à Vercel
2. Configurez les variables d'environnement
3. Déployez automatiquement

### Autres Plateformes

Le projet peut être déployé sur n'importe quelle plateforme supportant Next.js :
- Netlify
- Railway
- DigitalOcean App Platform

## 🔒 Sécurité

- **Row Level Security (RLS)** activé sur toutes les tables
- **Authentification** gérée par Supabase Auth
- **Politiques d'accès** définies pour chaque rôle
- **Validation** des données côté client et serveur

## 📊 Fonctionnalités MVP

✅ **Administrateur assigne des tâches aux employés**
✅ **Employés consultent leurs tâches**
✅ **Employés mettent à jour le statut des tâches**
✅ **Employés créent des rapports**
✅ **Administrateur consulte les rapports**

## 🎨 Design System

Le projet utilise un design system cohérent avec :
- **Couleurs** : Palette verte professionnelle
- **Typographie** : Inter (Google Fonts)
- **Composants** : shadcn/ui pour la cohérence
- **Responsive** : Mobile-first design

## 🤝 Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support

Pour toute question ou problème :
1. Consultez la documentation Supabase
2. Vérifiez les logs de la console
3. Ouvrez une issue sur GitHub

## 🔄 Mises à Jour

Pour mettre à jour le projet :

```bash
# Mettre à jour les dépendances
pnpm update

# Vérifier les types TypeScript
pnpm type-check

# Lancer les tests (si disponibles)
pnpm test
```

---

**Développé avec ❤️ pour les agences de services à domicile** # Agencymathile
