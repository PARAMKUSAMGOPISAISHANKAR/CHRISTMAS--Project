/**
 * ============================================================
 * CHRISTMAS 2026 — INTERACTIVE 3D GIFT BOXES
 * 3D unboxing animation, unique surprises, confetti burst & sounds
 * ============================================================
 */

(function (window) {
  'use strict';

  const giftsData = [
    {
      id: 1,
      colorTheme: 'ruby-gold',
      boxColor: '#c1121f',
      ribbonColor: '#ffd166',
      tag: 'Love & Joy',
      message: 'May your home be filled with endless laughter, gentle warmth, and peace this Christmas and always!'
    },
    {
      id: 2,
      colorTheme: 'royal-navy',
      boxColor: '#1d3557',
      ribbonColor: '#e2e8f0',
      tag: 'Dreams & Hope',
      message: 'May your highest dreams, boldest hopes, and ambitions take flight with boundless success in 2027!'
    },
    {
      id: 3,
      colorTheme: 'emerald-gold',
      boxColor: '#1b4332',
      ribbonColor: '#ffb703',
      tag: 'Peace & Serenity',
      message: 'Wishing you profound inner peace, deep radiant love, and the warm company of those you cherish most!'
    },
    {
      id: 4,
      colorTheme: 'plum-rose',
      boxColor: '#7209b7',
      ribbonColor: '#f72585',
      tag: 'Health & Blessings',
      message: 'May the holiday season shower you and your loved ones with vibrant health, prosperity, and joyous wonder!'
    }
  ];

  function initGifts() {
    renderGiftBoxes();
    bindResetButton();
  }

  function renderGiftBoxes() {
    const container = document.getElementById('gifts-container');
    if (!container) return;
    container.innerHTML = '';

    giftsData.forEach(gift => {
      const box = document.createElement('div');
      box.className = 'gift-card glass-panel';
      box.id = `gift-card-${gift.id}`;
      box.setAttribute('role', 'button');
      box.setAttribute('tabindex', '0');
      box.setAttribute('aria-label', `Open Gift Box ${gift.id}`);

      box.innerHTML = `
        <div class="gift-box" id="gift-box-${gift.id}">
          <div class="gift-lid" style="--lid-color: ${gift.boxColor}; --ribbon-color: ${gift.ribbonColor}">
            <div class="gift-bow">🎀</div>
            <div class="gift-lid-band"></div>
          </div>
          <div class="gift-body" style="--body-color: ${gift.boxColor}; --ribbon-color: ${gift.ribbonColor}">
            <div class="gift-vertical-ribbon"></div>
            <div class="gift-horizontal-ribbon"></div>
            <div class="gift-tag-badge">${gift.tag}</div>
          </div>
        </div>
        <div class="gift-reveal-card" id="reveal-card-${gift.id}">
          <div class="gift-sparkle-icon">✨</div>
          <p class="gift-message-text">"${gift.message}"</p>
          <span class="gift-blessing-author">— With Christmas Warmth ❤️</span>
          <div class="gift-close-hint">✨ TAP TO CLOSE GIFT 🎀</div>
        </div>
        <div class="gift-instruction" id="gift-instruction-${gift.id}">TAP TO OPEN GIFT</div>
      `;

      box.addEventListener('click', () => toggleGift(gift.id));
      box.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleGift(gift.id);
        }
      });

      container.appendChild(box);
    });
  }

  function toggleGift(id) {
    const box = document.getElementById(`gift-box-${id}`);
    const card = document.getElementById(`gift-card-${id}`);
    const instruction = document.getElementById(`gift-instruction-${id}`);
    if (!box || !card) return;

    const isAlreadyOpen = box.classList.contains('opened');

    if (isAlreadyOpen) {
      // Re-wrap this specific gift
      box.classList.remove('opened');
      card.classList.remove('opened-state');
      if (instruction) instruction.textContent = 'TAP TO OPEN GIFT';
      if (window.HolidayAudio) window.HolidayAudio.playSparkle();
    } else {
      // Open this gift
      box.classList.add('opened');
      card.classList.add('opened-state');
      if (instruction) instruction.textContent = '✨ TAP TO CLOSE GIFT 🎀';

      // Trigger sound
      if (window.HolidayAudio) {
        window.HolidayAudio.playGiftOpen();
      }

      // Trigger local confetti burst around this card
      if (window.ChristmasCountdown && typeof window.ChristmasCountdown.launchConfetti === 'function') {
        window.ChristmasCountdown.launchConfetti(25);
      }
    }
  }

  function resetAllGifts() {
    const boxes = document.querySelectorAll('.gift-box');
    const cards = document.querySelectorAll('.gift-card');

    boxes.forEach(b => b.classList.remove('opened'));
    cards.forEach(c => c.classList.remove('opened-state'));

    giftsData.forEach(gift => {
      const instruction = document.getElementById(`gift-instruction-${gift.id}`);
      if (instruction) instruction.textContent = 'Tap to Open Gift';
    });

    if (window.HolidayAudio) {
      window.HolidayAudio.playSparkle();
    }
  }

  function bindResetButton() {
    const resetBtn = document.getElementById('btn-reset-gifts');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetAllGifts);
    }
  }

  window.GiftsModule = {
    init: initGifts,
    openGift: (id) => toggleGift(id),
    toggleGift: toggleGift,
    resetAll: resetAllGifts
  };

  document.addEventListener('DOMContentLoaded', initGifts);
})(window);
