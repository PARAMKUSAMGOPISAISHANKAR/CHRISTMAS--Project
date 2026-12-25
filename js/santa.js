/**
 * ============================================================
 * CHRISTMAS 2026 — ADVANCED SANTA CLAUS MODULE
 * Dynamic flight path, sparkling stardust trail, Call & Meet Santa modals
 * ============================================================
 */

(function (window) {
  'use strict';

  let santaElement = null;
  let trailContainer = null;
  let trailInterval = null;

  function initSanta() {
    santaElement = document.getElementById('santa-element');
    createSparkleTrail();
    bindSantaButtons();
  }

  /**
   * Sparkle particle trail that follows Santa across the sky
   */
  function createSparkleTrail() {
    if (!santaElement) return;

    trailContainer = document.getElementById('santa-trail-container');
    if (!trailContainer) {
      trailContainer = document.createElement('div');
      trailContainer.id = 'santa-trail-container';
      trailContainer.setAttribute('aria-hidden', 'true');
      trailContainer.style.position = 'fixed';
      trailContainer.style.inset = '0';
      trailContainer.style.pointerEvents = 'none';
      trailContainer.style.zIndex = '51'; // In front of card alongside Santa (OVER ALL)
      document.body.appendChild(trailContainer);
    }

    // Periodically spawn stardust sparkles at Santa's current bounding position
    trailInterval = setInterval(() => {
      if (!santaElement || document.hidden) return;
      const rect = santaElement.getBoundingClientRect();

      // Only spawn if Santa is on screen
      if (rect.right > 0 && rect.left < window.innerWidth) {
        // Spawn magical golden stardust trailing the sleigh
        spawnSparkle(rect.left + rect.width * 0.2, rect.top + rect.height * 0.6);
        spawnSparkle(rect.left + rect.width * 0.5, rect.top + rect.height * 0.7);
      }
    }, 160);
  }

  function spawnSparkle(x, y) {
    if (!trailContainer) return;

    const sparkle = document.createElement('div');
    sparkle.className = 'santa-sparkle';
    sparkle.textContent = Math.random() > 0.5 ? '✨' : '⭐';

    const size = Math.random() * 10 + 10;
    const dur = Math.random() * 1.2 + 0.8;
    const driftY = Math.random() * 30 + 10;
    const driftX = (Math.random() - 0.5) * 20;

    sparkle.style.position = 'absolute';
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.fontSize = `${size}px`;
    sparkle.style.color = Math.random() > 0.5 ? '#ffd166' : '#fff';
    sparkle.style.textShadow = '0 0 8px rgba(255, 209, 102, 0.8)';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.opacity = '1';
    sparkle.style.transition = `transform ${dur}s ease-out, opacity ${dur}s ease-out`;

    trailContainer.appendChild(sparkle);

    // Animate out
    requestAnimationFrame(() => {
      sparkle.style.transform = `translate(${driftX}px, ${driftY}px) scale(0.3)`;
      sparkle.style.opacity = '0';
    });

    setTimeout(() => {
      sparkle.remove();
    }, dur * 1000 + 100);
  }

  /**
   * Modals: Call Santa & Meet Santa
   */
  function bindSantaButtons() {
    const callSantaBtn = document.getElementById('btn-call-santa');
    const meetSantaBtn = document.getElementById('btn-meet-santa');

    if (callSantaBtn) {
      callSantaBtn.addEventListener('click', openCallSantaModal);
    }

    if (meetSantaBtn) {
      meetSantaBtn.addEventListener('click', openMeetSantaModal);
    }
  }

  function openCallSantaModal() {
    const modal = document.getElementById('modal-call-santa');
    if (!modal) return;

    modal.classList.add('active');

    // Play ringing chime audio if enabled
    if (window.HolidayAudio) {
      window.HolidayAudio.playChime();
    }
  }

  function openMeetSantaModal() {
    const modal = document.getElementById('modal-meet-santa');
    if (!modal) return;

    modal.classList.add('active');
    if (window.HolidayAudio) {
      window.HolidayAudio.playSparkle();
    }
  }

  window.SantaModule = {
    init: initSanta,
    openCallModal: openCallSantaModal,
    openMeetModal: openMeetSantaModal
  };

  document.addEventListener('DOMContentLoaded', initSanta);
})(window);
