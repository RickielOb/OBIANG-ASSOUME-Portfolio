/* ==========================================================================
   Portfolio — Obiang Assoume Michel Rickiel
   JavaScript natif, aucune dépendance
   ========================================================================== */

(function () {
    'use strict';

    var ASSETS = 'https://meteo-site-web.s3.eu-north-1.amazonaws.com/';
    var CONTACT_EMAIL = 'obiangrickiel7@gmail.com';

    /* ----- Préchargeur ------------------------------------------------- */
    // On masque dès que le HTML est prêt : inutile d'attendre le
    // téléchargement de toutes les images, qui bloquait l'affichage.
    function hidePreloader() {
        var preloader = document.getElementById('preloader');
        if (!preloader) { return; }
        preloader.classList.add('hidden');
        setTimeout(function () { preloader.remove(); }, 500);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hidePreloader);
    } else {
        hidePreloader();
    }

    // Filet de sécurité si un évènement venait à manquer
    setTimeout(hidePreloader, 2000);

    /* ----- Menu mobile -------------------------------------------------- */
    var navToggle = document.getElementById('navToggle');
    var navMenu = document.getElementById('navMenu');

    function closeMenu() {
        navMenu.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    }

    navToggle.addEventListener('click', function () {
        var isOpen = navMenu.classList.toggle('open');
        navToggle.classList.toggle('open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.addEventListener('click', function (e) {
        if (e.target.closest('a')) { closeMenu(); }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeMenu(); }
    });

    /* ----- Navigation : état au défilement ------------------------------ */
    var navbar = document.getElementById('navbar');
    var progress = document.getElementById('scrollProgress');
    var backToTop = document.getElementById('backToTop');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));
    var sections = navLinks
        .map(function (link) { return document.querySelector(link.getAttribute('href')); })
        .filter(Boolean);

    function onScroll() {
        var y = window.scrollY;
        var max = document.documentElement.scrollHeight - window.innerHeight;

        navbar.classList.toggle('scrolled', y > 40);
        backToTop.classList.toggle('show', y > 500);
        progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

        // Lien actif selon la section visible
        var current = sections[0];
        sections.forEach(function (section) {
            if (section.offsetTop - 140 <= y) { current = section; }
        });
        navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current.id);
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ----- Effet radial sur les boutons --------------------------------- */
    document.querySelectorAll('.btn-primary').forEach(function (btn) {
        btn.addEventListener('mousemove', function (e) {
            var rect = btn.getBoundingClientRect();
            btn.style.setProperty('--x', (e.clientX - rect.left) + 'px');
            btn.style.setProperty('--y', (e.clientY - rect.top) + 'px');
        });
    });

    /* ----- Animations à l'apparition ------------------------------------ */
    function observeReveals() {
        var items = document.querySelectorAll('.reveal:not(.visible)');

        if (!('IntersectionObserver' in window)) {
            items.forEach(function (el) { el.classList.add('visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) { return; }
                var el = entry.target;
                el.style.transitionDelay = (el.dataset.delay || 0) + 'ms';
                el.classList.add('visible');
                observer.unobserve(el);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        items.forEach(function (el) { observer.observe(el); });
    }

    observeReveals();

    /* ----- Filtres de projets ------------------------------------------- */
    var filterButtons = document.querySelectorAll('.filter-button');
    var projects = document.querySelectorAll('.project');

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            var filter = button.dataset.filter;

            filterButtons.forEach(function (b) { b.classList.remove('active'); });
            button.classList.add('active');

            projects.forEach(function (project) {
                var match = filter === 'all' || project.dataset.category === filter;
                project.classList.toggle('is-hidden', !match);
            });
        });
    });

    /* ----- Certifications ------------------------------------------------ */
    var CERTIFICATIONS = [
        {
            titre: 'Introduction à la cybersécurité',
            organisme: 'Cisco NetAcad — INPTIC',
            annee: '2025',
            image: 'images/introduction-to-cybersecurity.png',
            lien: 'https://www.credly.com/badges/0d909bf6-8d5e-4665-b270-ba0143661f7f/public_url'
        },
        {
            titre: 'Introduction to the Threat Landscape 3.0',
            organisme: 'Fortinet',
            annee: '',
            image: 'img/threat-landscape-3.png',
            lien: 'https://www.credly.com/badges/f58ed134-c791-4556-b476-4c6c12778598/public_url'
        },
        {
            titre: 'Bases du matériel informatique',
            organisme: 'Cisco NetAcad — INPTIC',
            annee: '2025',
            image: 'images/computer-hardware-basics.png',
            lien: 'https://www.credly.com/badges/008f651d-ccbe-4752-b268-8afc21e862a6/public_url'
        },
        {
            titre: 'LFS101 : Introduction à Linux',
            organisme: 'La Fondation Linux',
            annee: '2025',
            image: 'images/lfs101-introduction-to-linux.png',
            lien: 'https://ti-user-certificates.s3.amazonaws.com/e0df7fbf-a057-42af-8a1f-590912be5460/fff6650c-c288-4c7e-93d5-d307b9ea8c88-obiang-rickiel-dcb36952-5b21-4137-8d37-6943f7e80ed7-certificate.pdf'
        },
        {
            titre: 'AWS Cloud Essentials 101',
            organisme: 'Cisco NetAcad — INPTIC',
            annee: '2025',
            image: 'images/aws-educate-introduction-to-cloud-101-training-badg.png',
            lien: 'https://www.credly.com/badges/37097d1c-0668-4d0f-9cc2-aa6b61847f54/public_url'
        },
        {
            titre: 'Notions de base sur les réseaux',
            organisme: 'Cisco NetAcad — INPTIC',
            annee: '2026',
            image: 'images/networking-basics.png',
            lien: 'https://www.credly.com/badges/423664ae-c469-4cf7-bf8c-e20e82540ed9/public_url'
        }
    ];

    var certsContainer = document.getElementById('certs');

    if (certsContainer) {
        CERTIFICATIONS.forEach(function (cert, index) {
            var card = document.createElement('article');
            card.className = 'cert reveal';
            card.dataset.delay = index * 60;

            var img = document.createElement('img');
            // Les images locales gardent leur chemin, les autres viennent du bucket S3
            img.src = /^(https?:|img\/)/.test(cert.image) ? cert.image : ASSETS + cert.image;
            img.alt = cert.titre;
            img.loading = 'lazy';
            card.appendChild(img);

            if (cert.annee) {
                var year = document.createElement('p');
                year.className = 'cert-year';
                year.textContent = cert.annee;
                card.appendChild(year);
            }

            var title = document.createElement('h3');
            title.className = 'cert-title';
            title.textContent = cert.titre;
            card.appendChild(title);

            var org = document.createElement('p');
            org.className = 'cert-org';
            org.textContent = cert.organisme;
            card.appendChild(org);

            if (cert.lien) {
                var link = document.createElement('a');
                link.className = 'cert-link';
                link.href = cert.lien;
                link.target = '_blank';
                link.rel = 'noopener';
                link.textContent = 'Voir le certificat →';
                card.appendChild(link);
            }

            certsContainer.appendChild(card);
        });

        observeReveals();
    }

    /* ----- Formulaire de contact → e-mail --------------------------------- */
    var form = document.getElementById('contactForm');

    if (form) {
        var hint = document.getElementById('formHint');

        function setError(name, message) {
            var input = form.querySelector('[name="' + name + '"]');
            var slot = form.querySelector('.error[data-for="' + name + '"]');
            if (input) { input.classList.toggle('invalid', Boolean(message)); }
            if (slot) { slot.textContent = message || ''; }
            return !message;
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var data = new FormData(form);
            var name = (data.get('name') || '').trim();
            var email = (data.get('email') || '').trim();
            var phone = (data.get('phone') || '').trim() || 'Non fourni';
            var subject = (data.get('subject') || '').trim() || 'Sans sujet';
            var message = (data.get('message') || '').trim();

            var valid = true;
            valid = setError('name', name ? '' : 'Veuillez indiquer votre nom.') && valid;
            valid = setError('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Adresse e‑mail invalide.') && valid;
            valid = setError('message', message ? '' : 'Veuillez écrire votre message.') && valid;

            if (!valid) {
                hint.textContent = '';
                return;
            }

            // Le message est adressé à l'adresse définie dans CONTACT_EMAIL
            var mailSubject = encodeURIComponent('[Portfolio] ' + subject + ' — ' + name);
            var mailBody = encodeURIComponent(
                'Nom : ' + name + '\n' +
                'E-mail : ' + email + '\n' +
                'Téléphone : ' + phone + '\n' +
                'Sujet : ' + subject + '\n\n' +
                'Message :\n' + message
            );

            window.location.href = 'mailto:' + CONTACT_EMAIL +
                '?subject=' + mailSubject + '&body=' + mailBody;

            form.reset();
            hint.textContent = 'Votre messagerie s’ouvre avec le message prérempli — il ne reste qu’à cliquer sur Envoyer.';
        });
    }
})();
