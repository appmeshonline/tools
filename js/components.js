/* ============================================
   Shared Components — Header & Footer
   Injected into every page via JS
   ============================================ */

function getBasePath() {
  const path = window.location.pathname;
  if (path.includes('/tools/')) return '../../';
  if (path.includes('/pages/')) return '../';
  return './';
}

function renderHeader() {
  const base = getBasePath();
  const path = window.location.pathname;

  function isActive(page) {
    if (page === 'index' && (path === '/' || path.endsWith('index.html') || path === '')) return 'active';
    if (page === 'all-tools' && path.includes('all-tools')) return 'active';
    if (page === 'categories' && path.includes('categories')) return 'active';
    if (page === 'about' && path.includes('about')) return 'active';
    if (page === 'contact' && path.includes('contact')) return 'active';
    return '';
  }

  return `
  <header class="site-header" id="site-header">
    <div class="container header-inner">
      <a href="${base}index.html" class="header-logo" aria-label="appmehs.online home">
        <img src="${base}images/logo.png" alt="appmehs.online logo" width="140" height="36">
      </a>
      <nav class="header-nav" id="header-nav" aria-label="Main navigation">
        <a href="${base}index.html" class="${isActive('index')}">Home</a>
        <a href="${base}all-tools.html" class="${isActive('all-tools')}">All Tools</a>
        <a href="${base}categories.html" class="${isActive('categories')}">Categories</a>
        <a href="${base}about.html" class="${isActive('about')}">About</a>
        <a href="${base}contact.html" class="${isActive('contact')}">Contact</a>
      </nav>
      <div class="header-actions">
        <button class="theme-toggle" id="theme-toggle" aria-label="Toggle dark mode" title="Toggle theme">
          <span id="theme-icon">🌙</span>
        </button>
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu">
          <span id="menu-icon">☰</span>
        </button>
      </div>
    </div>
  </header>`;
}

function renderFooter() {
  const base = getBasePath();
  const year = new Date().getFullYear();

  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">
            <img src="${base}images/logo.png" alt="appmehs.online" width="120" height="32">
          </div>
          <p>Free online tools for everyone. All tools run in your browser — fast, private, and no login required.</p>
        </div>
        <div class="footer-section">
          <h4>Categories</h4>
          <a href="${base}all-tools.html?cat=text">Text Tools</a>
          <a href="${base}all-tools.html?cat=developer">Developer Tools</a>
          <a href="${base}all-tools.html?cat=seo">SEO Tools</a>
          <a href="${base}all-tools.html?cat=image">Image Tools</a>
          <a href="${base}all-tools.html?cat=pdf">PDF Tools</a>
          <a href="${base}all-tools.html?cat=misc">Misc Tools</a>
        </div>
        <div class="footer-section">
          <h4>Popular Tools</h4>
          <a href="${base}tools/text/word-counter.html">Word Counter</a>
          <a href="${base}tools/developer/json-formatter.html">JSON Formatter</a>
          <a href="${base}tools/misc/password-generator.html">Password Generator</a>
          <a href="${base}tools/image/image-compressor.html">Image Compressor</a>
          <a href="${base}tools/pdf/image-to-pdf.html">Image to PDF</a>
          <a href="${base}tools/misc/qr-code-generator.html">QR Code Generator</a>
        </div>
        <div class="footer-section">
          <h4>Links</h4>
          <a href="${base}about.html">About Us</a>
          <a href="${base}contact.html">Contact</a>
          <a href="${base}privacy.html">Privacy Policy</a>
          <a href="${base}sitemap.xml">Sitemap</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${year} appmehs.online — All rights reserved.</span>
        <span>Made with ❤️ for the web</span>
      </div>
    </div>
  </footer>`;
}

/* Inject header & footer into page */
function initComponents() {
  const headerSlot = document.getElementById('header-slot');
  const footerSlot = document.getElementById('footer-slot');
  if (headerSlot) headerSlot.innerHTML = renderHeader();
  if (footerSlot) footerSlot.innerHTML = renderFooter();
}

document.addEventListener('DOMContentLoaded', initComponents);
