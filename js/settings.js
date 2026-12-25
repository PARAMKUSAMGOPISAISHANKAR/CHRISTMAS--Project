/**
 * ============================================================
 * CHRISTMAS 2026 — SETTINGS & PREFERENCES MANAGER
 * LocalStorage persistence, themes, light/dark mode, fullscreen, intensity toggles
 * ============================================================
 */

(function (window) {
  'use strict';

  const STORAGE_KEY = 'christmas_2026_settings_v1';

  const defaultSettings = {
    snowEnabled: true,
    snowIntensity: 'medium',
    windEnabled: false,
    musicEnabled: false,
    lightsEnabled: true,
    theme: 'midnight', // 'midnight' (dark), 'aurora' (dark), or 'light'
    animationsEnabled: true
  };

  let settings = { ...defaultSettings };

  function initSettings() {
    loadSettings();
    applySettingsToPage();
    bindSettingsUI();
  }

  function loadSettings() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        settings = { ...defaultSettings, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn('LocalStorage error in settings:', e);
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {
      console.warn('Could not save settings:', e);
    }
  }

  function applySettingsToPage() {
    // 1. Snowfall
    if (window.SnowfallEngine) {
      window.SnowfallEngine.toggle(settings.snowEnabled);
      window.SnowfallEngine.setIntensity(settings.snowIntensity);
      window.SnowfallEngine.toggleWind(settings.windEnabled);
    }

    // 2. Theme (Dark Midnight, Dark Aurora, or Light Mode)
    document.body.classList.remove('theme-midnight', 'theme-aurora', 'theme-light');
    document.body.classList.add(`theme-${settings.theme}`);

    // Update UI controls to match loaded state
    updateControlsUI();
  }

  function toggleLightDarkMode() {
    if (settings.theme === 'light') {
      settings.theme = 'midnight'; // Switch to dark
      if (window.GreetingGenerator) window.GreetingGenerator.showToast('🌙 Switched to Winter Night Mode (Dark)');
    } else {
      settings.theme = 'light'; // Switch to light
      if (window.GreetingGenerator) window.GreetingGenerator.showToast('☀️ Switched to Snowy Daylight Mode (Light)');
    }
    saveSettings();
    applySettingsToPage();
    if (window.HolidayAudio) window.HolidayAudio.playSparkle();
  }

  function updateControlsUI() {
    const chkSnow = document.getElementById('setting-snow-toggle');
    const selIntensity = document.getElementById('setting-snow-intensity');
    const chkWind = document.getElementById('setting-wind-toggle');
    const selTheme = document.getElementById('setting-theme-select');
    const chkLights = document.getElementById('setting-lights-toggle');

    if (chkSnow) chkSnow.checked = settings.snowEnabled;
    if (selIntensity) selIntensity.value = settings.snowIntensity;
    if (chkWind) chkWind.checked = settings.windEnabled;
    if (selTheme) selTheme.value = settings.theme;
    if (chkLights) chkLights.checked = settings.lightsEnabled;

    // Update Navbar and Mobile Toggle Buttons
    const navThemeBtn = document.getElementById('nav-theme-toggle');
    const navThemeIcon = document.getElementById('nav-theme-icon');
    const navThemeLabel = document.getElementById('nav-theme-label');
    const mobileThemeIcon = document.getElementById('mobile-theme-icon');
    const mobileThemeText = document.getElementById('mobile-theme-text');

    const isLight = settings.theme === 'light';

    if (navThemeIcon) {
      navThemeIcon.textContent = isLight ? '🌙' : '☀️';
    }
    if (navThemeLabel) {
      navThemeLabel.textContent = isLight ? 'Dark Mode' : 'Light Mode';
    }
    if (navThemeBtn) {
      navThemeBtn.title = isLight ? 'Switch to Winter Night (Dark Mode)' : 'Switch to Snowy Daylight (Light Mode)';
      navThemeBtn.setAttribute('aria-label', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
    }

    if (mobileThemeIcon) {
      mobileThemeIcon.textContent = isLight ? '🌙' : '☀️';
    }

    if (mobileThemeText) {
      mobileThemeText.textContent = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    }
  }

  function bindSettingsUI() {
    const modal = document.getElementById('modal-settings');
    const openBtns = document.querySelectorAll('.btn-open-settings');
    const closeBtn = document.getElementById('btn-close-settings');
    const resetBtn = document.getElementById('btn-reset-settings');
    const fullscreenBtn = document.getElementById('btn-toggle-fullscreen');
    const navThemeBtn = document.getElementById('nav-theme-toggle');
    const mobileThemeBtn = document.getElementById('mobile-theme-toggle');

    // Theme Toggle Buttons
    if (navThemeBtn) {
      navThemeBtn.addEventListener('click', toggleLightDarkMode);
    }

    if (mobileThemeBtn) {
      mobileThemeBtn.addEventListener('click', toggleLightDarkMode);
    }

    // Open/Close
    openBtns.forEach(b => b.addEventListener('click', () => {
      if (modal) modal.classList.add('active');
    }));

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
    }

    // Snow toggle
    const chkSnow = document.getElementById('setting-snow-toggle');
    if (chkSnow) {
      chkSnow.addEventListener('change', (e) => {
        settings.snowEnabled = e.target.checked;
        saveSettings();
        if (window.SnowfallEngine) window.SnowfallEngine.toggle(settings.snowEnabled);
      });
    }

    // Snow Intensity
    const selIntensity = document.getElementById('setting-snow-intensity');
    if (selIntensity) {
      selIntensity.addEventListener('change', (e) => {
        settings.snowIntensity = e.target.value;
        saveSettings();
        if (window.SnowfallEngine) window.SnowfallEngine.setIntensity(settings.snowIntensity);
      });
    }

    // Wind toggle
    const chkWind = document.getElementById('setting-wind-toggle');
    if (chkWind) {
      chkWind.addEventListener('change', (e) => {
        settings.windEnabled = e.target.checked;
        saveSettings();
        if (window.SnowfallEngine) window.SnowfallEngine.toggleWind(settings.windEnabled);
      });
    }

    // Theme selector in settings modal
    const selTheme = document.getElementById('setting-theme-select');
    if (selTheme) {
      selTheme.addEventListener('change', (e) => {
        settings.theme = e.target.value;
        saveSettings();
        applySettingsToPage();
      });
    }

    // Fullscreen toggle
    if (fullscreenBtn) {
      fullscreenBtn.addEventListener('click', toggleFullscreen);
    }

    // Reset settings
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        settings = { ...defaultSettings };
        saveSettings();
        applySettingsToPage();
        if (window.GreetingGenerator) window.GreetingGenerator.showToast('⚙️ Settings reset to default values.');
      });
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  window.SettingsManager = {
    init: initSettings,
    getSettings: () => ({ ...settings }),
    apply: applySettingsToPage,
    toggleTheme: toggleLightDarkMode
  };

  document.addEventListener('DOMContentLoaded', initSettings);
})(window);
