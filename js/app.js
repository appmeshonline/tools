/* ============================================
   App.js — Core Application Logic
   Theme, Search, Mobile menu, Utilities
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initSearch();
});

/* ---- Theme Toggle ---- */
function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  // Wait for components to render
  setTimeout(() => {
    updateThemeIcon();
    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateThemeIcon();
      });
    }
  }, 50);
}

function updateThemeIcon() {
  const icon = document.getElementById('theme-icon');
  if (!icon) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  icon.textContent = isDark ? '☀️' : '🌙';
}

/* ---- Mobile Menu ---- */
function initMobileMenu() {
  setTimeout(() => {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('header-nav');
    const icon = document.getElementById('menu-icon');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      icon.textContent = isOpen ? '✕' : '☰';
    });

    // Close on link click
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        icon.textContent = '☰';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !btn.contains(e.target)) {
        nav.classList.remove('open');
        if (icon) icon.textContent = '☰';
      }
    });
  }, 50);
}

/* ---- Search ---- */
function initSearch() {
  setTimeout(() => {
    const searchInput = document.getElementById('search-input');
    const dropdown = document.getElementById('search-results');
    if (!searchInput || !dropdown) return;

    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.trim();
      if (q.length < 2) {
        dropdown.classList.remove('active');
        dropdown.innerHTML = '';
        return;
      }

      const results = searchTools(q);
      if (results.length === 0) {
        dropdown.innerHTML = '<div class="search-result-item"><div class="search-result-info"><h4>No tools found</h4><p>Try a different search term</p></div></div>';
        dropdown.classList.add('active');
        return;
      }

      const base = getBasePath();
      dropdown.innerHTML = results.slice(0, 8).map(tool => `
        <a href="${base}${tool.url.substring(1)}" class="search-result-item">
          <div class="search-result-icon ${CATEGORIES[tool.category].color}">${tool.icon}</div>
          <div class="search-result-info">
            <h4>${tool.name}</h4>
            <p>${CATEGORIES[tool.category].name}</p>
          </div>
        </a>
      `).join('');
      dropdown.classList.add('active');
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });

    // Close on Escape
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdown.classList.remove('active');
        searchInput.blur();
      }
    });
  }, 100);
}

/* ---- Utility Functions ---- */

function showToast(message, type = 'success') {
  // Remove existing
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Copied to clipboard!');
    }).catch(() => {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Copied to clipboard!');
  } catch {
    showToast('Failed to copy', 'error');
  }
  document.body.removeChild(ta);
}

function downloadFile(filename, content, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('File downloaded!');
}

function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('File downloaded!');
}

/* ---- Render Tool Cards ---- */
function renderToolCards(tools, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const base = getBasePath();

  if (tools.length === 0) {
    container.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1;">
        <div class="no-results-icon">🔍</div>
        <h3>No tools found</h3>
        <p>Try a different search term or category.</p>
      </div>`;
    return;
  }

  container.innerHTML = tools.map(tool => `
    <a href="${base}${tool.url.substring(1)}" class="tool-card" id="card-${tool.id}">
      <div class="tool-card-header">
        <div class="tool-card-icon ${CATEGORIES[tool.category].color}">${tool.icon}</div>
        <div>
          <h3>${tool.name}</h3>
          <span class="tool-card-category">${CATEGORIES[tool.category].name}</span>
        </div>
      </div>
      <p>${tool.description}</p>
      <div class="tool-card-footer">
        <span class="tool-card-link">Use Tool →</span>
        <span class="tool-card-tag">Free</span>
      </div>
    </a>
  `).join('');
}

/* ---- Render Category Cards ---- */
function renderCategoryCards(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const base = getBasePath();

  container.innerHTML = Object.entries(CATEGORIES).map(([key, cat]) => {
    const count = getCategoryToolCount(key);
    return `
      <a href="${base}all-tools.html?cat=${key}" class="category-card" id="cat-${key}">
        <div class="category-icon ${cat.color}">${cat.icon}</div>
        <h3>${cat.name}</h3>
        <span class="tool-count">${count} tool${count !== 1 ? 's' : ''}</span>
      </a>`;
  }).join('');
}

/* ---- Render Related Tools ---- */
function renderRelatedTools(toolId) {
  const container = document.getElementById('related-tools-grid');
  if (!container) return;

  const related = getRelatedTools(toolId);
  if (related.length === 0) {
    const section = document.querySelector('.related-tools');
    if (section) section.style.display = 'none';
    return;
  }

  const base = getBasePath();
  container.innerHTML = related.map(tool => `
    <a href="${base}${tool.url.substring(1)}" class="tool-card">
      <div class="tool-card-header">
        <div class="tool-card-icon ${CATEGORIES[tool.category].color}">${tool.icon}</div>
        <div>
          <h3>${tool.name}</h3>
          <span class="tool-card-category">${CATEGORIES[tool.category].name}</span>
        </div>
      </div>
      <p>${tool.description}</p>
      <div class="tool-card-footer">
        <span class="tool-card-link">Use Tool →</span>
        <span class="tool-card-tag">Free</span>
      </div>
    </a>
  `).join('');
}
