// shared.js — injecte nav et footer sur toutes les pages
function getNav(activePage) {
  const links = [
    { href: 'index.html', label: 'Accueil' },
    { href: 'lots.html', label: 'Nos Lots' },
    { href: 'carte.html', label: 'Carte' },
    { href: 'about.html', label: 'À propos' },
    { href: 'contact.html', label: 'Contact' },
  ];
  return `
  <nav class="nav">
    <a href="index.html" class="nav-logo">
      <div class="nav-logo-icon">
        <svg viewBox="0 0 24 24"><path d="M12 3L2 12h3v9h6v-6h2v6h6v-9h3L12 3z"/></svg>
      </div>
      Mon <span>Terrain</span>
    </a>
    <ul class="nav-links">
      ${links.map(l => `<li><a href="${l.href}" class="${l.href === activePage ? 'active' : ''}">${l.label}</a></li>`).join('')}
    </ul>
    <div class="nav-actions">
      <a href="dashboard.html" class="btn btn-outline">Mon espace</a>
      <a href="paiement.html" class="btn btn-primary">Acheter un lot</a>
    </div>
  </nav>`;
}

function getFooter() {
  return `
  <footer class="footer">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="nav-logo" style="color:white">
          <div class="nav-logo-icon"><svg viewBox="0 0 24 24"><path d="M12 3L2 12h3v9h6v-6h2v6h6v-9h3L12 3z"/></svg></div>
          Mon <span style="color:#FFA726">Terrain</span>
        </a>
        <p>Plateforme officielle d'acquisition foncière. Titres certifiés, processus 100% en ligne.</p>
      </div>
      <div class="footer-col">
        <h4>Navigation</h4>
        <ul>
          <li><a href="index.html">Accueil</a></li>
          <li><a href="lots.html">Nos lots</a></li>
          <li><a href="carte.html">Carte interactive</a></li>
          <li><a href="about.html">À propos</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="paiement.html">Acheter en ligne</a></li>
          <li><a href="paiement.html">Paiement échelonné</a></li>
          <li><a href="dashboard.html">Mon espace</a></li>
          <li><a href="contact.html">Support</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="tel:+22720000000">+227 20 XX XX XX</a></li>
          <li><a href="mailto:contact@monterrain.ne">contact@monterrain.ne</a></li>
          <li><a href="#">Dosso, Niger</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 Mon Terrain — Tous droits réservés</p>
      <p><a href="#" style="opacity:.5;color:white">CGV</a> &nbsp;·&nbsp; <a href="#" style="opacity:.5;color:white">Confidentialité</a></p>
    </div>
  </footer>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const navEl = document.getElementById('nav-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  if (navEl) navEl.outerHTML = getNav(navEl.dataset.page || '');
  if (footerEl) footerEl.outerHTML = getFooter();
});
