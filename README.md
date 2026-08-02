# Portfolio — OBIANG ASSOUME Michel Rickiel

Portfolio personnel de **OBIANG ASSOUME Michel Rickiel**, technicien en informatique
Réseau & Télécommunication, étudiant à l'INPTIC (Libreville, Gabon).

Site statique écrit en **HTML, CSS et JavaScript natif** — aucun framework,
aucune dépendance à installer.

## Structure

```
.
├── index.html          Page unique (héro, profil, compétences, projets, certifications, contact)
├── css/style.css       Thème bleu & blanc, responsive
├── js/main.js          Interactions (menu, filtres, animations, formulaire)
└── img/                Photo de profil, CV et badges de certification
```

## Lancer le site en local

Aucune installation nécessaire : ouvrir `index.html` dans un navigateur.

Pour un rendu identique à la production (chemins relatifs, PDF servi
correctement), servir le dossier via un petit serveur statique :

```bash
npx serve .
```

## Fonctionnalités

- Navigation collante avec lien actif suivant la section visible
- Menu latéral sur mobile
- Animations à l'apparition (`IntersectionObserver`)
- Filtrage des projets par catégorie
- Certifications générées depuis un tableau dans `js/main.js`
- Formulaire de contact qui compose un e-mail prérempli vers l'adresse du propriétaire
- Téléchargement du CV en PDF

## Personnalisation

- **Couleurs** : variables CSS en haut de `css/style.css` (`--navy`, `--blue`, `--white`…)
- **Certifications** : tableau `CERTIFICATIONS` dans `js/main.js`
- **Adresse de contact** : constante `CONTACT_EMAIL` dans `js/main.js`

## Contact

- E-mail : obiangrickiel7@gmail.com
- LinkedIn : https://www.linkedin.com/in/obiang-assoume-rickiel-michel-774b49369

---

© 2025 Obiang Assoume Michel Rickiel. Tous droits réservés.
