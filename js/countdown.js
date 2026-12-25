/**
 * ============================================================
 * CHRISTMAS 2026 — LIVE COUNTDOWN SYSTEM
 * Target: December 25, 2026, 11:59 PM Local Time
 * Complete celebration state, confetti explosions, festive effects
 * ============================================================
 */

(function (window) {
  'use strict';

  // Target Date: Dec 25, 2026, 11:59:00 PM in user's local timezone
  const TARGET_YEAR = 2026;
  const TARGET_MONTH = 11; // 0-indexed: 11 = December
  const TARGET_DAY = 25;
  const targetDate = new Date(TARGET_YEAR, TARGET_MONTH, TARGET_DAY, 23, 59, 0);

  let countdownInterval = null;
  let hasCelebrated = false;

  // DOM Elements cache
  let elDays, elHours, elMinutes, elSeconds;
  let elCard, elCelebrationBanner;

  function initCountdown() {
    elDays = document.getElementById('count-days');
    elHours = document.getElementById('count-hours');
    elMinutes = document.getElementById('count-minutes');
    elSeconds = document.getElementById('count-seconds');
    elCard = document.getElementById('countdown-container');
    elCelebrationBanner = document.getElementById('celebration-banner');

    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
  }

  function updateCountdown() {
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    if (diff <= 0) {
      // Arrived at or passed Christmas 2026
      renderValues(0, 0, 0, 0);
      if (!hasCelebrated) {
        triggerCelebration();
      }
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    renderValues(days, hours, minutes, seconds);
  }

  function renderValues(days, hours, minutes, seconds) {
    updateCardWithAnim(elDays, days);
    updateCardWithAnim(elHours, hours);
    updateCardWithAnim(elMinutes, minutes);
    updateCardWithAnim(elSeconds, seconds);
  }

  function updateCardWithAnim(element, val) {
    if (!element) return;
    const formatted = val < 10 ? `0${val}` : `${val}`;
    if (element.textContent !== formatted) {
      element.textContent = formatted;
      element.classList.remove('number-changed');
      // Trigger reflow to restart animation
      void element.offsetWidth;
      element.classList.add('number-changed');
    }
  }

  /**
   * Christmas 2026 Arrival Celebration Trigger
   */
  function triggerCelebration() {
    hasCelebrated = true;
    if (elCelebrationBanner) {
      elCelebrationBanner.style.display = 'block';
      elCelebrationBanner.classList.add('fade-in-up');
    }

    // Launch celebratory golden confetti
    launchConfetti();

    // Trigger Santa celebration effect
    const santa = document.getElementById('santa-element');
    if (santa) {
      santa.style.filter = 'drop-shadow(0 0 35px #ffd166) drop-shadow(0 0 50px #ff3838)';
    }

    // Play celebration audio chime if audio system is ready
    if (window.HolidayAudio && typeof window.HolidayAudio.playChime === 'function') {
      window.HolidayAudio.playChime();
    }

    // High intensity snowfall celebration
    if (window.SnowfallEngine) {
      window.SnowfallEngine.setIntensity('high');
    }
  }

  /**
   * Golden & Festive Confetti Engine
   */
  function launchConfetti(count = 90) {
    const colors = ['#ffd166', '#ffbe0b', '#e63946', '#2a9d8f', '#ffffff', '#ff70a6'];
    const container = document.body;

    for (let i = 0; i < count; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';

      const color = colors[Math.floor(Math.random() * colors.length)];
      const left = Math.random() * 100; // vw
      const fallDuration = Math.random() * 3 + 3; // 3s - 6s
      const delay = Math.random() * 2;
      const size = Math.random() * 8 + 8; // 8px - 16px

      confetti.style.left = `${left}vw`;
      confetti.style.backgroundColor = color;
      confetti.style.width = `${size}px`;
      confetti.style.height = `${size * (Math.random() > 0.5 ? 1.4 : 1)}px`;
      confetti.style.borderRadius = Math.random() > 0.4 ? '3px' : '50%';
      confetti.style.setProperty('--fall-time', `${fallDuration}s`);
      confetti.style.animationDelay = `${delay}s`;

      container.appendChild(confetti);

      // Clean up DOM after animation completes
      setTimeout(() => {
        confetti.remove();
      }, (fallDuration + delay) * 1000 + 500);
    }
  }

  // Export functions
  window.ChristmasCountdown = {
    init: initCountdown,
    triggerCelebration: triggerCelebration,
    launchConfetti: launchConfetti,
    getTargetDate: () => targetDate
  };

  document.addEventListener('DOMContentLoaded', initCountdown);
})(window);
