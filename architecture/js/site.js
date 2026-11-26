/* ============================================================
   ATELIER NOIR — Moteur du site
   Lit js/contenu.js, génère les listes et gère les animations.
   Aucune modification nécessaire ici pour changer le contenu.
   ============================================================ */
(function () {
  'use strict';

  if (typeof CONTENU === 'undefined') {
    console.error('ATELIER NOIR : le fichier js/contenu.js est introuvable.');
    return;
  }

  const get = (obj, chemin) => chemin.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj);
  const img = (cle) => (CONTENU.images && CONTENU.images[cle]) || 'images/fallback-architecture.svg';
  const secu = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const FALLBACK = 'images/fallback-architecture.svg';

  /* ---------- 1. Remplissage du texte ---------- */
  document.querySelectorAll('[data-cle]').forEach((el) => {
    const v = get(CONTENU, el.dataset.cle);
    if (v === undefined || v === null) return;
    if (el.tagName === 'IMG') {
      el.src = v;
      el.onerror = () => { el.onerror = null; el.src = FALLBACK; };
    } else {
      el.textContent = v;
    }
  });

  document.querySelectorAll('[data-href-cle]').forEach((el) => {
    const v = get(CONTENU, el.dataset.hrefCle);
    if (v === undefined || v === null) return;
    const valeur = (el.dataset.prefix || '') + v;
    el.setAttribute(el.tagName === 'IFRAME' ? 'src' : 'href', valeur);
  });

  /* ---------- 2. Images de fond ---------- */
  const racine = document.documentElement;
  racine.style.setProperty('--hero-img', `url("${img('hero')}")`);
  racine.style.setProperty('--cta-img', `url("${img('chantier')}")`);
  racine.style.setProperty('--page-img', `url("${img('moderne')}")`);

  /* ---------- 3. Gabarits des listes ---------- */
  const gabarits = {
    projets: (p, i) => `
      <button class="projet reveal retard-${(i % 3) + 1}" data-categorie="${secu(p.categorie)}" data-projet-index="${i}" type="button" aria-label="Voir le projet ${secu(p.titre)}">
        <img src="${secu(img(p.imageKey))}" alt="Projet ${secu(p.titre)} — ${secu(p.categorie)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK}'">
        <span class="projet-num">${String(i + 1).padStart(2, '0')} / ${String(CONTENU.projets.length).padStart(2, '0')}</span>
        <span class="projet-meta">
          <span class="projet-cat">${secu(p.categorie)} · ${secu(p.annee)}</span>
          <span class="projet-titre">${secu(p.titre)}</span>
          <span class="projet-lieu">${secu(p.lieu)}</span>
        </span>
      </button>`,

    services: (s) => `
      <div class="expertise reveal">
        <span class="expertise-num">${secu(s.numero)}</span>
        <h3 class="expertise-titre">${secu(s.titre)}</h3>
        <p class="expertise-desc">${secu(s.description)}</p>
        <span class="expertise-arrow">↗</span>
      </div>`,

    accordionServices: (s) => `
      <div class="acc-item">
        <button class="acc-head" type="button" data-accordeon>
          <span class="acc-titre"><span class="acc-num">${secu(s.numero)}</span>${secu(s.titre)}</span>
          <span class="acc-icon"></span>
        </button>
        <div class="acc-content"><p>${secu(s.detail)}</p></div>
      </div>`,

    equipe: (m) => `
      <div class="membre reveal">
        <div class="membre-avatar">${secu(m.initiales)}</div>
        <h3>${secu(m.prenom)} ${secu(m.nom)}</h3>
        <span class="role">${secu(m.role)}</span>
      </div>`,

    etapes: (e) => `
      <div class="etape reveal">
        <div class="etape-num">${secu(e.numero)}</div>
        <h3>${secu(e.titre)}</h3>
        <p>${secu(e.texte)}</p>
      </div>`,

    statistiques: (s) => `
      <div class="stat reveal">
        <div class="nombre"><span class="compteur" data-cible="${Number(s.chiffre) || 0}">0</span>${secu(s.suffixe)}</div>
        <div class="label">${secu(s.label)}</div>
      </div>`
  };

  const aliasListes = { accordionServices: 'services' };
  document.querySelectorAll('[data-liste]').forEach((el) => {
    const cle = el.dataset.liste;
    const donnees = get(CONTENU, aliasListes[cle] || cle);
    if (!Array.isArray(donnees) || !gabarits[cle]) return;
    const limite = el.dataset.limite ? parseInt(el.dataset.limite, 10) : donnees.length;
    el.innerHTML = donnees.slice(0, limite).map((item, i) => gabarits[cle](item, i)).join('');
  });

  /* ---------- 4. Filtres de projets ---------- */
  const boutonsFiltre = document.querySelectorAll('[data-filtre]');
  if (boutonsFiltre.length) {
    boutonsFiltre.forEach((btn) => {
      btn.addEventListener('click', () => {
        const valeur = btn.dataset.filtre;
        boutonsFiltre.forEach((b) => b.classList.toggle('actif', b === btn));
        document.querySelectorAll('.projet').forEach((carte) => {
          const ok = valeur === 'tous' || carte.dataset.categorie === valeur;
          carte.classList.toggle('filtre-cache', !ok);
        });
      });
    });
  }

  /* ---------- 5. Modale projet ---------- */
  const modal = document.getElementById('modal');
  if (modal) {
    const modalImg = modal.querySelector('.modal-img img');
    const modalTitre = modal.querySelector('[data-modal-titre]');
    const modalCat = modal.querySelector('[data-modal-cat]');
    const modalDesc = modal.querySelector('[data-modal-desc]');
    const modalLieu = modal.querySelector('[data-modal-lieu]');
    const modalAnnee = modal.querySelector('[data-modal-annee]');
    const modalSurface = modal.querySelector('[data-modal-surface]');

    function ouvrirModal(i) {
      const p = CONTENU.projets[i];
      if (!p) return;
      modalImg.src = img(p.imageKey);
      modalImg.onerror = () => { modalImg.onerror = null; modalImg.src = FALLBACK; };
      modalImg.alt = `Projet ${p.titre}`;
      modalTitre.textContent = p.titre;
      modalCat.textContent = p.categorie;
      modalDesc.textContent = p.description;
      modalLieu.textContent = p.lieu;
      modalAnnee.textContent = p.annee;
      modalSurface.textContent = p.surface || '—';
      modal.classList.add('ouvert');
      document.body.style.overflow = 'hidden';
    }
    function fermerModal() {
      modal.classList.remove('ouvert');
      document.body.style.overflow = '';
    }
    document.addEventListener('click', (e) => {
      const carte = e.target.closest('[data-projet-index]');
      if (carte) { ouvrirModal(parseInt(carte.dataset.projetIndex, 10)); return; }
      if (e.target.closest('[data-fermer-modal]') || e.target === modal) fermerModal();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fermerModal(); });
  }

  /* ---------- 6. Accordéon ---------- */
  document.querySelectorAll('[data-accordeon]').forEach((head) => {
    head.addEventListener('click', () => {
      const item = head.closest('.acc-item');
      const contenant = item.querySelector('.acc-content');
      const dejaOuvert = item.classList.contains('ouvert');
      document.querySelectorAll('.acc-item.ouvert').forEach((autre) => {
        autre.classList.remove('ouvert');
        autre.querySelector('.acc-content').style.maxHeight = null;
      });
      if (!dejaOuvert) {
        item.classList.add('ouvert');
        contenant.style.maxHeight = contenant.scrollHeight + 'px';
      }
    });
  });

  /* ---------- 7. Menu mobile ---------- */
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      nav.classList.toggle('ouvert');
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      toggle.classList.remove('open');
      nav.classList.remove('ouvert');
    }));
  }

  /* ---------- 8. Navigation active ---------- */
  const page = (location.pathname.split('/').pop() || 'index.html').split('?')[0];
  document.querySelectorAll('.nav a[data-page]').forEach((a) => {
    if (a.dataset.page === page) a.classList.add('active');
  });

  /* ---------- 9. En-tête, progression, parallaxe ---------- */
  const header = document.getElementById('header');
  const barre = document.querySelector('.progress span');
  const hero = document.querySelector('.hero');
  function auScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('solid', y > 60);
    if (barre) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barre.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
    if (hero) {
      const d = Math.min(y, window.innerHeight);
      hero.style.backgroundPosition = `center ${d * 0.22}px, center ${d * 0.22}px`;
      const interne = hero.querySelector('.hero-inner');
      if (interne) interne.style.transform = `translateY(${d * 0.08}px)`;
    }
  }
  window.addEventListener('scroll', auScroll, { passive: true });
  auScroll();

  /* ---------- 10. Révélations au scroll ---------- */
  const aReveler = document.querySelectorAll('.reveal, .reveal-ligne');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    aReveler.forEach((el) => obs.observe(el));
  } else {
    aReveler.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- 11. Compteurs ---------- */
  const compteurs = document.querySelectorAll('.compteur');
  if (compteurs.length) {
    let dejaCompte = false;
    const cible = compteurs[0].closest('.stats') || compteurs[0];
    const lancer = () => {
      if (dejaCompte) return;
      dejaCompte = true;
      compteurs.forEach((el) => {
        const cibleNombre = parseInt(el.dataset.cible, 10) || 0;
        const duree = 1500;
        const debut = performance.now();
        const pas = (maintenant) => {
          const t = Math.min((maintenant - debut) / duree, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(cibleNombre * ease);
          if (t < 1) requestAnimationFrame(pas);
        };
        requestAnimationFrame(pas);
      });
    };
    if ('IntersectionObserver' in window) {
      const obsC = new IntersectionObserver((e) => { if (e[0].isIntersecting) { lancer(); obsC.disconnect(); } }, { threshold: 0.4 });
      obsC.observe(cible);
    } else { lancer(); }
  }

  /* ---------- 12. Formulaire de contact ---------- */
  const form = document.getElementById('formContact');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const statut = form.querySelector('.form-statut');
      const nom = form.querySelector('[name="nom"]');
      const email = form.querySelector('[name="email"]');
      const message = form.querySelector('[name="message"]');
      if (!nom.value.trim() || !email.value.trim() || !message.value.trim()) {
        statut.textContent = 'Merci de remplir tous les champs obligatoires.';
        statut.classList.add('erreur');
        return;
      }
      statut.classList.remove('erreur');
      statut.textContent = 'Votre message est prêt — ouverture de votre messagerie…';
      const corps = `Nom : ${nom.value.trim()}\nTéléphone : ${form.querySelector('[name="telephone"]').value.trim() || '—'}\n\n${message.value.trim()}`;
      const lien = `mailto:${CONTENU.agence.email}?subject=${encodeURIComponent('Demande de projet — ' + nom.value.trim())}&body=${encodeURIComponent(corps)}`;
      window.location.href = lien;
      form.reset();
    });
  }
})();
