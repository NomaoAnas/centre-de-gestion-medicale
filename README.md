# Centre de gestion médicale

Un système de gestion pour un centre médical, construit en architecture orientée services (SOA) : patients, médecins, consultations, dossiers médicaux, pharmacie, facturation et notifications par e-mail, chacun dans son propre service.

Projet d'équipe (trois étudiants) réalisé en licence Génie Logiciel et Systèmes d'Information (Faculté des Sciences de Monastir, 2025).

![Accueil](docs/screenshots/accueil.png)

## Le problème

Dans un centre médical, l'accueil, les médecins, la pharmacie et la caisse travaillent sur les mêmes patients, mais chacun avec ses propres outils. Les informations sont saisies plusieurs fois et circulent mal d'un poste à l'autre.

## La solution

Une application unique, avec un espace adapté à chaque métier (réceptionniste, médecin, patient, pharmacien, caissier, directeur), qui s'appuie sur des services indépendants :

- chaque domaine (patients, consultations, dossiers, pharmacie, facturation…) est un service séparé, avec sa propre base de données ;
- les services communiquent en **SOAP** ou en **REST**, et chacun peut être écrit dans le langage le plus adapté ;
- un service peut évoluer sans toucher aux autres.

## Aperçu

| Tableau de bord du directeur | Gestion des patients |
|---|---|
| ![Tableau de bord](docs/screenshots/dashboard.png) | ![Patients](docs/screenshots/patients.png) |

| Facturation (espace caissier) |
|---|
| ![Factures](docs/screenshots/invoices.png) |

L'interface web fonctionne pour l'instant avec des données de démonstration. Comptes de test : `directeur@clinique.tn`, `docteur@clinique.tn`, `caissier@clinique.tn`, `pharmacien@clinique.tn`, `reception@clinique.tn`, `patient@clinique.tn` (n'importe quel mot de passe).

## Les services

| Service | Rôle | Technologies | Protocole |
|---|---|---|---|
| `consultation-service` | Consultations | Java, JAX-WS, MySQL | SOAP |
| `billing-service` | Facturation | .NET 9, Clean Architecture, Entity Framework, MySQL | REST |
| `email-service` | Notifications et rappels par e-mail | Spring Boot 3, Thymeleaf | REST |
| `auth-service` | Authentification | Spring Boot, Spring Security, MySQL | REST |
| `dossier medicaux` | Dossiers médicaux | Java, JAX-WS | SOAP |
| `Service Pharmacie` | Médicaments et stock | Java, JAX-WS | SOAP |
| `Service Patients` | Patients | Python, Spyne | SOAP |
| `medecins-service` | Médecins | Node.js, Express | REST |
| `frontend` | Interface web par rôle | React, TypeScript, Vite, Tailwind CSS | |

## Ma contribution

- l'organisation SOA du projet et la structure du dépôt ;
- le service **consultation** en SOAP (Java, JAX-WS) ;
- le service de **facturation** en .NET, en Clean Architecture (Domain, Application, Infrastructure, API) ;
- le service **e-mail** (Spring Boot, modèles HTML pour les identifiants et les rappels de rendez-vous) ;
- l'**interface web** (`frontend/`).

## Lancer le projet

Chaque service se lance séparément et lit ses identifiants depuis des variables d'environnement (`DB_PASSWORD`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `ConnectionStrings__DefaultConnection`…). Rien de secret n'est stocké dans le dépôt.

```bash
cd frontend
npm install
npm run dev
```

## Auteur

**Hamissou Nomao Anas** · [LinkedIn](https://www.linkedin.com/in/hamissou-anas) · [GitHub](https://github.com/NomaoAnas) · [Site personnel](https://nomao.vercel.app)
