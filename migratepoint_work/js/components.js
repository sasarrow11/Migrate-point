// Shared components for MigratePoint website

function getBasePath() {
  const path = window.location.pathname;
  const parts = path.split('/').filter(Boolean);
  if (parts.length <= 1) return './';
  if (parts.length === 2) return '../';
  return '../../';
}

function buildNav(base) {
  return `

<nav class="nav" id="mainNav">
  <div class="nav-inner">
    <a href="${base}index.html" class="nav-logo">
      <img src="${base}images/logo.png" alt="MigratePoint Logo" onerror="this.style.display='none'">
      <span class="nav-logo-text">MigratePoint</span>
    </a>
    <ul class="nav-links">

      <li class="nav-item">
        <a href="${base}pages/about.html" class="nav-link">Why MigratePoint</a>
      </li>

      <li class="nav-item">
        <a href="${base}pages/business.html" class="nav-link">For Business</a>
      </li>

      <li class="nav-item">
        <a href="${base}pages/individuals.html" class="nav-link">For Individuals</a>
      </li>

    </ul>
    <div class="nav-actions">
      <a href="${base}pages/contact.html" class="btn-primary">Get Started</a>
    </div>
    <div class="hamburger" id="hamburger">
      <span></span><span></span><span></span>
    </div>
  </div>
</nav>

<!-- Mobile Menu -->
<div class="mobile-menu" id="mobileMenu">
  <div class="mobile-menu-header">
    <a href="${base}index.html" class="nav-logo">
      <img src="${base}images/logo.png" alt="MigratePoint" onerror="this.style.display='none'">
      <span class="nav-logo-text">MigratePoint</span>
    </a>
    <div class="mobile-close" id="mobileClose">✕</div>
  </div>
  <div class="mobile-nav-links">
    <a href="${base}pages/about.html" class="mobile-nav-link">Why MigratePoint</a>
    <a href="${base}pages/business.html" class="mobile-nav-link">For Business</a>
    <a href="${base}pages/individuals.html" class="mobile-nav-link">For Individuals</a>
    <a href="${base}pages/contact.html" class="mobile-nav-link">Contact</a>
  </div>
  <div class="mobile-nav-actions">
    <a href="${base}pages/contact.html" class="btn-primary" style="justify-content:center">Get Started</a>
  </div>
</div>
`;
}

function buildFooter(base) {
  return `
<footer>
  <div class="footer-inner">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="footer-logo">
          <img src="${base}images/logo.png" alt="MigratePoint" onerror="this.style.display='none'">
          <span class="footer-logo-text">MigratePoint</span>
        </div>
        <p class="footer-tagline">A modern immigration company simplifying the journey for individuals, families, and businesses with technology and expert legal guidance.</p>
        <div class="footer-socials">
          <a href="#" class="social-btn">fb</a>
          <a href="#" class="social-btn">tw</a>
          <a href="#" class="social-btn">in</a>
        </div>
      </div>
      <div class="footer-col">
        <h5>Business</h5>
        <a href="${base}pages/business.html">Business Overview</a>
        <a href="${base}pages/business.html">Case Management</a>
        <a href="${base}pages/business.html">Workflow Automation</a>
        <a href="${base}pages/business.html">Compliance</a>
        <a href="${base}pages/business.html">HR Integration</a>
        <a href="${base}pages/business.html">Legal Support</a>
      </div>
      <div class="footer-col">
        <h5>Family Immigration</h5>
        <a href="${base}pages/individuals/k1-fiance-visa.html">K-1 Fiancé Visa</a>
        <a href="${base}pages/individuals/marriage-green-card.html">Marriage Green Card</a>
        <a href="${base}pages/individuals/naturalization.html">Citizenship</a>
        <a href="${base}pages/individuals/b1-b2-travel-visa.html">B-1/B-2 Visitor Visa</a>
        <a href="${base}pages/individuals/extended-family.html">Extended Family</a>
      </div>
      <div class="footer-col">
        <h5>Work Visas</h5>
        <a href="${base}pages/individuals/h1b-visa.html">H-1B Visa</a>
        <a href="${base}pages/individuals/eb-1a.html">EB-1A Visa</a>
        <a href="${base}pages/individuals/o-1-visa.html">O-1 Visa</a>
        <a href="${base}pages/individuals/l1-visa.html">L-1 Visa</a>
        <a href="${base}pages/individuals/e-2-investor-visa.html">E-2 Investor</a>
      </div>
      <div class="footer-col">
        <h5>Company</h5>
        <a href="${base}pages/about.html">About Us</a>
        <a href="${base}pages/about.html">Our Team</a>
        <a href="${base}pages/contact.html">Careers</a>
        <a href="${base}pages/contact.html">Contact</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">©2026 MigratePoint Inc. All rights reserved.</span>
      <div class="footer-bottom-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Security</a>
        <a href="${base}pages/contact.html">Contact</a>
      </div>
    </div>
  </div>
</footer>
`;
}

document.addEventListener('DOMContentLoaded', () => {
  const base = getBasePath();

  const navPlaceholder = document.getElementById('nav-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) navPlaceholder.innerHTML = buildNav(base);
  if (footerPlaceholder) footerPlaceholder.innerHTML = buildFooter(base);

  // Mobile hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => { mobileMenu.classList.add('open'); document.body.style.overflow = 'hidden'; });
  }
  if (mobileClose && mobileMenu) {
    mobileClose.addEventListener('click', () => { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; });
  }

  // Nav scroll
  const nav = document.getElementById('mainNav');
  if (nav) window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 20));

  // Init dropdowns & mobile accordion (defined in nav-dropdown.js)
  if (typeof initDropdowns === 'function') initDropdowns();
  if (typeof initMobileAccordion === 'function') initMobileAccordion();
});
