/**
 * ============================================================
 * PROJECT NAME: CHRISTMAS 2026 — MAGICAL WINTER WONDERLAND
 * Core Orchestrator & Integration Script
 * Preserves original createSnowflake() & coordinates all festive modules
 * ============================================================
 */

(function (window, document) {
  'use strict';

  /**
   * PRESERVED FUNCTION: createSnowflake()
   * Bridges to the enhanced 3D Snowfall Engine while preserving the original name and behavior
   */
  window.createSnowflake = function () {
    if (window.SnowfallEngine && typeof window.SnowfallEngine.getState === 'function') {
      const state = window.SnowfallEngine.getState();
      if (state.enabled) {
        // Direct call to snowfall engine
        return window.SnowfallEngine.createSnowflake ? window.SnowfallEngine.createSnowflake() : null;
      }
    }
  };

  const VALID_SECTIONS = ['home', 'countdown', 'tree', 'gifts', 'greeting', 'music', 'wishes', 'gallery'];

  /**
   * Main Application Initializer
   */
  function initApp() {
    console.log('🎄 Christmas 2026 — Magical Winter Wonderland Initialized!');

    setupNavigation();
    setupModals();
    setupBackToTop();
    setupSectionRouting();
    setupCelebrationPreviewTrigger();
  }

  /**
   * Navigation Bar, Active Links & Mobile Drawer
   */
  function setupNavigation() {
    const hamburger = document.getElementById('nav-hamburger-btn');
    const drawer = document.getElementById('mobile-nav-drawer');
    const closeBtn = document.getElementById('mobile-nav-close-btn');

    if (hamburger && drawer) {
      hamburger.addEventListener('click', () => {
        drawer.classList.add('open');
      });
    }

    if (closeBtn && drawer) {
      closeBtn.addEventListener('click', () => {
        drawer.classList.remove('open');
      });
    }
  }

  /**
   * Section View Routing (SPA Architecture)
   * Only the selected section is displayed; Home is clean 100vh standalone view
   */
  function navigateToSection(sectionId, updateHash = true) {
    if (!VALID_SECTIONS.includes(sectionId)) {
      sectionId = 'home';
    }

    // 1. Update body view class
    VALID_SECTIONS.forEach(s => document.body.classList.remove(`view-${s}`));
    document.body.classList.add(`view-${sectionId}`);

    // 2. Toggle active-section class on sections
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(sec => {
      const isTarget = sec.id === sectionId;
      sec.classList.toggle('active-section', isTarget);
    });

    // 3. Update navbar & mobile drawer active link styles
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isActive = href === `#${sectionId}` || (sectionId === 'home' && (href === '#home' || href === '#'));
      link.classList.toggle('active', isActive);
    });

    // 4. Update URL hash if requested
    if (updateHash && window.location.hash !== `#${sectionId}`) {
      history.pushState(null, null, `#${sectionId}`);
    }

    // 5. Scroll to top of the opened view
    window.scrollTo({ top: 0, behavior: 'instant' });

    // 6. Close mobile drawer if open
    const drawer = document.getElementById('mobile-nav-drawer');
    if (drawer && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
    }

    // 7. When entering Tree section, trigger Santa's walking entrance
    if (sectionId === 'tree' && window.ChristmasTree && typeof window.ChristmasTree.walkSanta === 'function') {
      setTimeout(() => {
        window.ChristmasTree.walkSanta();
      }, 250);
    }
  }

  window.navigateToChristmasSection = navigateToSection;

  function setupSectionRouting() {
    // Intercept clicks on links that point to page sections
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute('href');
      const targetId = href ? href.replace(/^#/, '') : '';

      if (VALID_SECTIONS.includes(targetId)) {
        e.preventDefault();
        navigateToSection(targetId, true);
      }
    });

    // Handle browser forward / back button navigation
    window.addEventListener('popstate', () => {
      const hashId = window.location.hash ? window.location.hash.replace(/^#/, '') : 'home';
      navigateToSection(hashId, false);
    });

    // Initial section activation on load
    const initialHash = window.location.hash ? window.location.hash.replace(/^#/, '') : 'home';
    navigateToSection(initialHash, false);
  }

  /**
   * Global Modal Overlay Close Handling (Click outside, close button, Esc key)
   */
  function setupModals() {
    const modals = document.querySelectorAll('.glass-modal-overlay');

    modals.forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('active');
        }
      });

      const closeBtn = modal.querySelector('.modal-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          modal.classList.remove('active');
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        modals.forEach(m => m.classList.remove('active'));
      }
    });
  }

  /**
   * Back-to-Top Floating Button
   */
  function setupBackToTop() {
    const btn = document.getElementById('btn-back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /**
   * Test Celebration Button Handler (allows instant demonstration of Christmas 2026 Arrival)
   */
  function setupCelebrationPreviewTrigger() {
    const testBtn = document.getElementById('btn-test-celebration');
    if (testBtn) {
      testBtn.addEventListener('click', () => {
        if (window.ChristmasCountdown && typeof window.ChristmasCountdown.triggerCelebration === 'function') {
          window.ChristmasCountdown.triggerCelebration();
          if (window.GreetingGenerator) {
            window.GreetingGenerator.showToast('🎉 Christmas 2026 Celebration Triggered!');
          }
        }
      });
    }
  }

  // Trigger initialization when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})(window, document);
