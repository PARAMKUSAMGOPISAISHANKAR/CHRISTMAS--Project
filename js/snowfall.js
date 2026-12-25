/**
 * ============================================================
 * CHRISTMAS 2026 — REALISTIC SNOWFALL ENGINE
 * Preserves createSnowflake() with 3D depth, wind & control panel
 * ============================================================
 */

(function (window) {
  'use strict';

  // State
  const snowState = {
    enabled: true,
    intensity: 'medium', // 'low' (25), 'medium' (60), 'high' (120)
    wind: false,
    activeFlakes: 0,
    maxFlakes: 60,
    container: null,
    spawnInterval: null
  };

  const intensityLimits = {
    low: 25,
    medium: 60,
    high: 120
  };

  const snowflakeCharacters = ['❄', '❅', '❆', '•', '·', '✧'];

  /**
   * Preserved core function: createSnowflake()
   * Upgraded with depth layers, wind vectors, rotation & clean lifecycle
   */
  function createSnowflake() {
    if (!snowState.enabled || snowState.activeFlakes >= snowState.maxFlakes) {
      return null;
    }

    if (!snowState.container) {
      snowState.container = document.getElementById('snow-container');
      if (!snowState.container) {
        snowState.container = document.createElement('div');
        snowState.container.id = 'snow-container';
        snowState.container.setAttribute('aria-hidden', 'true');
        snowState.container.style.position = 'fixed';
        snowState.container.style.inset = '0';
        snowState.container.style.pointerEvents = 'none';
        snowState.container.style.zIndex = '90';
        snowState.container.style.overflow = 'hidden';
        document.body.appendChild(snowState.container);
      }
    }

    // Depth tier: 0 = background (tiny, slow), 1 = midground, 2 = foreground (large, fast)
    const tier = Math.random() < 0.2 ? 2 : Math.random() < 0.6 ? 1 : 0;
    const flake = document.createElement('div');
    flake.className = 'snow-particle';

    let char = snowflakeCharacters[Math.floor(Math.random() * snowflakeCharacters.length)];
    flake.textContent = char;

    let size, duration, opacity, zIndex, blur;
    if (tier === 2) {
      // Large foreground
      size = Math.random() * 12 + 18; // 18px - 30px
      duration = Math.random() * 4 + 4; // 4s - 8s
      opacity = Math.random() * 0.3 + 0.7;
      zIndex = 100;
      blur = 'blur(0.5px)';
    } else if (tier === 1) {
      // Medium
      size = Math.random() * 8 + 12; // 12px - 20px
      duration = Math.random() * 6 + 7; // 7s - 13s
      opacity = Math.random() * 0.4 + 0.5;
      zIndex = 85;
      blur = 'none';
    } else {
      // Tiny background
      size = Math.random() * 6 + 7; // 7px - 13px
      duration = Math.random() * 8 + 12; // 12s - 20s
      opacity = Math.random() * 0.3 + 0.3;
      zIndex = 40;
      blur = 'blur(1px)';
    }

    const startX = Math.random() * 100; // vw
    const driftX = snowState.wind 
      ? (Math.random() * 120 + 80) // heavy wind
      : (Math.random() * 50 - 25); // gentle drift

    flake.style.left = `${startX}vw`;
    flake.style.fontSize = `${size}px`;
    flake.style.opacity = opacity;
    flake.style.zIndex = zIndex;
    flake.style.filter = blur;
    flake.style.setProperty('--speed', `${duration}s`);
    flake.style.setProperty('--drift-x', `${driftX}px`);

    snowState.container.appendChild(flake);
    snowState.activeFlakes++;

    // Safe self-cleanup on animation completion
    flake.addEventListener('animationend', () => {
      flake.remove();
      snowState.activeFlakes = Math.max(0, snowState.activeFlakes - 1);
    }, { once: true });

    return flake;
  }

  function startSnowfall() {
    stopSnowfall();
    if (!snowState.enabled) return;

    snowState.maxFlakes = intensityLimits[snowState.intensity] || 60;
    const intervalMs = snowState.intensity === 'high' ? 120 : snowState.intensity === 'low' ? 450 : 220;

    // Prefill initial snowflakes distributed in viewport
    const prefill = Math.floor(snowState.maxFlakes * 0.35);
    for (let i = 0; i < prefill; i++) {
      const f = createSnowflake();
      if (f) {
        f.style.top = `${Math.random() * 80}vh`;
      }
    }

    snowState.spawnInterval = setInterval(createSnowflake, intervalMs);
  }

  function stopSnowfall() {
    if (snowState.spawnInterval) {
      clearInterval(snowState.spawnInterval);
      snowState.spawnInterval = null;
    }
  }

  function clearAllSnow() {
    stopSnowfall();
    if (snowState.container) {
      snowState.container.innerHTML = '';
      snowState.activeFlakes = 0;
    }
  }

  function setSnowIntensity(level) {
    if (['low', 'medium', 'high'].includes(level)) {
      snowState.intensity = level;
      if (snowState.enabled) {
        startSnowfall();
      }
    }
  }

  function toggleSnow(enabled) {
    snowState.enabled = typeof enabled === 'boolean' ? enabled : !snowState.enabled;
    if (snowState.enabled) {
      startSnowfall();
    } else {
      clearAllSnow();
    }
    return snowState.enabled;
  }

  function toggleWind(enabled) {
    snowState.wind = typeof enabled === 'boolean' ? enabled : !snowState.wind;
    return snowState.wind;
  }

  // Export functions to global scope
  window.createSnowflake = createSnowflake;
  window.SnowfallEngine = {
    start: startSnowfall,
    stop: stopSnowfall,
    clear: clearAllSnow,
    toggle: toggleSnow,
    toggleWind: toggleWind,
    setIntensity: setSnowIntensity,
    getState: () => ({ ...snowState })
  };

  // Init once DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    // Check reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      snowState.intensity = 'low';
      snowState.maxFlakes = 15;
    }
    startSnowfall();
  });

})(window);
