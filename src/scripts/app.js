// Benchgrid Client Application Controller
// UUIDv7: 01a2a519-c820-772e-b1d4-21e600e35058
// SemVer: 10.0.0
// Timestamp: 2026-12-23T22:51:00Z

import { SEED_CATALOG, normalizeCatalogEntry } from './catalog.js';
import { BM25Engine } from './bm25.js';

export class BenchgridApp {
  constructor() {
    this.rawEntries = SEED_CATALOG.map(normalizeCatalogEntry);
    this.bm25 = new BM25Engine(this.rawEntries);
    this.currentStage = 'all';
    this.currentLens = 'all';
    this.currentQuery = '';
    this.undoTimeout = null;
  }

  init() {
    this.parseUrlParams();
    this.bindEvents();
    this.render();
  }

  parseUrlParams() {
    const params = new URLSearchParams(window.location.search);
    this.currentStage = params.get('stage') || 'all';
    this.currentLens = params.get('lens') || 'all';
    this.currentQuery = params.get('q') || '';

    const searchInput = document.getElementById('catalog-search');
    if (searchInput) {
      searchInput.value = this.currentQuery;
    }
  }

  updateUrl() {
    const params = new URLSearchParams();
    if (this.currentStage !== 'all') params.set('stage', this.currentStage);
    if (this.currentLens !== 'all') params.set('lens', this.currentLens);
    if (this.currentQuery.trim()) params.set('q', this.currentQuery.trim());

    const qs = params.toString();
    const newUrl = qs ? `?${qs}` : window.location.pathname;
    window.history.replaceState({}, '', newUrl);
  }

  bindEvents() {
    // Mobile navigation menu toggle
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const primaryNav = document.getElementById('primary-nav');
    if (menuToggle && primaryNav) {
      menuToggle.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('drawer-open');
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    // Search keyboard shortcut '/'
    window.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        const searchInput = document.getElementById('catalog-search');
        if (searchInput) searchInput.focus();
      }
      if (e.key === 'Escape') {
        const drawer = document.getElementById('build-drawer-backdrop');
        if (drawer && !drawer.classList.contains('hidden')) {
          this.closeDrawer();
        }
      }
    });

    // Live search input
    const searchInput = document.getElementById('catalog-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.currentQuery = e.target.value;
        this.updateUrl();
        this.render();
      });
    }

    // Reset filters button
    document.addEventListener('click', (e) => {
      if (e.target && (e.target.id === 'btn-reset-filters' || e.target.id === 'btn-reset-strip')) {
        this.currentStage = 'all';
        this.currentLens = 'all';
        this.currentQuery = '';
        if (searchInput) searchInput.value = '';
        this.updateUrl();
        this.render();
        const status = document.getElementById('filter-status');
        if (status) status.focus();
      }
    });
  }

  filterEntries() {
    let results = this.rawEntries;

    // 1. Text search
    if (this.currentQuery.trim()) {
      const scored = this.bm25.search(this.currentQuery.trim(), 50);
      results = scored.map(s => s.entry);
    }

    // 2. Stage filtering
    if (this.currentStage !== 'all') {
      results = results.filter(e => e.stage.toLowerCase() === this.currentStage.toLowerCase());
    }

    // 3. Lens filtering
    if (this.currentLens !== 'all') {
      results = results.filter(e => {
        if (this.currentLens === 'end-user') return e.audienceFit.endUser !== 'Unspecified';
        if (this.currentLens === 'customer') return e.audienceFit.customer !== 'Unspecified';
        if (this.currentLens === 'solo-dev') return e.audienceFit.soloDev !== 'Unspecified';
        return true;
      });
    }

    return results;
  }

  render() {
    const grid = document.getElementById('card-grid');
    const zeroMatch = document.getElementById('zero-match-container');
    const statusText = document.getElementById('status-text');
    if (!grid) return;

    const filtered = this.filterEntries();

    // Update status announcer (DEF-03, DEF-07)
    if (statusText) {
      const stageName = this.currentStage.charAt(0).toUpperCase() + this.currentStage.slice(1);
      const queryPart = this.currentQuery.trim() ? ` · Query="${this.currentQuery.trim()}"` : '';
      statusText.textContent = `Stage=${stageName} · Lens=${this.currentLens} · ${filtered.length} ${filtered.length === 1 ? 'entry' : 'entries'} shown${queryPart}`;
    }

    // Render cards or zero-match state
    if (filtered.length === 0) {
      grid.classList.add('hidden');
      if (zeroMatch) zeroMatch.classList.remove('hidden');
    } else {
      grid.classList.remove('hidden');
      if (zeroMatch) zeroMatch.classList.add('hidden');
      grid.innerHTML = filtered.map(e => this.renderCard(e)).join('');
    }

    this.updatePillStates();
  }

  updatePillStates() {
    document.querySelectorAll('[data-filter-stage]').forEach(btn => {
      const val = btn.getAttribute('data-filter-stage');
      const checked = val === this.currentStage;
      btn.setAttribute('aria-checked', checked ? 'true' : 'false');
      btn.classList.toggle('pill-active', checked);
      btn.onclick = () => {
        this.currentStage = val;
        this.updateUrl();
        this.render();
      };
    });

    document.querySelectorAll('[data-filter-lens]').forEach(btn => {
      const val = btn.getAttribute('data-filter-lens');
      const checked = val === this.currentLens;
      btn.setAttribute('aria-checked', checked ? 'true' : 'false');
      btn.classList.toggle('pill-active', checked);
      btn.onclick = () => {
        this.currentLens = val;
        this.updateUrl();
        this.render();
      };
    });
  }

  renderCard(entry) {
    const isOffline = entry.linkHealth === 'unreachable';
    const offlineAlert = isOffline ? `<span class="badge badge-offline" role="alert">[!] Target: Offline</span>` : '';
    const openBtn = isOffline
      ? `<button type="button" class="action-btn btn-disabled" disabled aria-disabled="true">Target Unavailable</button>`
      : (entry.targetUrl ? `<a href="${entry.targetUrl}" target="_blank" rel="noopener noreferrer" class="action-btn btn-primary">Open App <span class="sr-only">${entry.name} (opens in new tab)</span> &rarr;</a>` : '');

    return `
      <article class="entry-card ${isOffline ? 'entry-card-offline' : ''}" aria-labelledby="card-title-${entry.slug}">
        <div>
          <div class="card-header">
            <div class="badge-cluster">
              <span class="badge badge-${entry.stage.toLowerCase()}">${entry.stage}</span>
              <span class="badge badge-access">${entry.accessState}</span>
              ${offlineAlert}
            </div>
            <h2 id="card-title-${entry.slug}" class="card-title">${entry.name}</h2>
          </div>
          <p class="card-summary">${entry.summary}</p>
          <div class="card-lenses">
            <div class="lens-row"><span class="lens-label">End User:</span> ${entry.audienceFit.endUser}</div>
            <div class="lens-row"><span class="lens-label">Solo Dev:</span> ${entry.audienceFit.soloDev}</div>
          </div>
        </div>
        <footer class="card-actions">
          <a href="/apps/${entry.slug}/" class="action-btn btn-secondary">Inspect Details</a>
          ${openBtn}
        </footer>
      </article>
    `;
  }

  closeDrawer() {
    const backdrop = document.getElementById('build-drawer-backdrop');
    if (backdrop) backdrop.classList.add('hidden');
    const trigger = document.getElementById('btn-open-builds');
    if (trigger) trigger.focus();
  }
}

// Initialize when DOM is ready
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = new BenchgridApp();
    app.init();
    window.benchgrid = app;
  });
}
