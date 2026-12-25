/**
 * ============================================================
 * CHRISTMAS 2026 — INTERACTIVE 3D CHRISTMAS TREE
 * Dynamic lights, custom ornament decorator, star pulse, sparkler
 * ============================================================
 */

(function (window) {
  'use strict';

  const treeState = {
    lightsOn: true,
    lightColor: 'multicolor', // 'warm-gold', 'multicolor', 'ice-blue', 'ruby-red', 'emerald'
    lightEffect: 'blinking', // 'blinking', 'twinkle', 'breathing', 'steady'
    starOn: true,
    ornamentsAnimated: true,
    sparkleActive: true,
    customOrnaments: []
  };

  const lightColorPalettes = {
    'warm-gold': ['#ffd166', '#ffbe0b', '#ffeaa7', '#f39c12'],
    'multicolor': ['#ff4d6d', '#ffd166', '#06d6a0', '#118ab2', '#a569bd', '#ffffff'],
    'ice-blue': ['#a0e7e5', '#b4f8c8', '#caf0f8', '#00b4d8', '#ffffff'],
    'ruby-red': ['#e63946', '#ff4d6d', '#ff758f', '#ffb3c1', '#ffffff'],
    'emerald': ['#2a9d8f', '#52b788', '#74c69d', '#ffd166', '#ffffff']
  };

  let treeElement, starElement, lightsContainer, ornamentsContainer, sparklesContainer;

  function initTree() {
    treeElement = document.getElementById('christmas-tree-svg');
    starElement = document.getElementById('tree-star');
    lightsContainer = document.getElementById('tree-lights-group');
    ornamentsContainer = document.getElementById('tree-ornaments-group');
    sparklesContainer = document.getElementById('tree-sparkles-container');

    generateTreeLights();
    generateOrnaments();
    bindTreeControls();
    applyTreeState();
  }

  /**
   * Procedurally generate festive fairy light strands over the pine foliage
   */
  function generateTreeLights(count = 64) {
    if (!lightsContainer) return;
    lightsContainer.innerHTML = '';

    // Tree profile: apex (260, 60), base (60 to 460, 490)
    for (let i = 0; i < count; i++) {
      const progress = i / count;
      const y = 80 + progress * 400;
      const spread = progress * 195 + 15;
      const wave = Math.sin(progress * Math.PI * 5) * (spread * 0.75);
      const x = 260 + wave + (Math.random() - 0.5) * 28;

      const light = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      light.setAttribute('cx', x.toFixed(1));
      light.setAttribute('cy', y.toFixed(1));
      light.setAttribute('r', (Math.random() * 2.5 + 3.8).toFixed(1));
      light.setAttribute('class', 'tree-light-bulb');
      light.style.animationDelay = `${(Math.random() * 2.5).toFixed(2)}s`;

      lightsContainer.appendChild(light);
    }
  }

  /**
   * Procedurally place decorative baubles and ornaments
   */
  function generateOrnaments(count = 36) {
    if (!ornamentsContainer) return;
    ornamentsContainer.innerHTML = '';

    const ornamentColors = ['#e63946', '#ffd166', '#06d6a0', '#f72585', '#38bdf8', '#ffffff', '#fbbf24', '#c084fc'];

    for (let i = 0; i < count; i++) {
      const progress = 0.12 + (i / count) * 0.84;
      const y = 75 + progress * 395;
      const spread = progress * 175;
      const x = 260 + (Math.random() - 0.5) * spread * 1.8;

      const bauble = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      bauble.setAttribute('class', 'tree-bauble');

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', x.toFixed(1));
      circle.setAttribute('cy', y.toFixed(1));
      circle.setAttribute('r', (Math.random() * 3.5 + 7.5).toFixed(1));

      const color = ornamentColors[i % ornamentColors.length];
      circle.setAttribute('fill', color);
      circle.setAttribute('stroke', '#ffffff');
      circle.setAttribute('stroke-width', '1.2');
      circle.setAttribute('filter', 'drop-shadow(0 2px 5px rgba(0,0,0,0.5))');

      // Bauble cap
      const cap = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      cap.setAttribute('x', (x - 3).toFixed(1));
      cap.setAttribute('y', (y - 11).toFixed(1));
      cap.setAttribute('width', '6');
      cap.setAttribute('height', '3.5');
      cap.setAttribute('fill', '#ffd166');

      bauble.appendChild(circle);
      bauble.appendChild(cap);
      ornamentsContainer.appendChild(bauble);
    }
  }

  function applyTreeState() {
    if (!lightsContainer) return;

    // 1. Lights On / Off
    lightsContainer.style.display = treeState.lightsOn ? 'block' : 'none';

    // 2. Light Colors
    const palette = lightColorPalettes[treeState.lightColor] || lightColorPalettes.multicolor;
    const bulbs = lightsContainer.querySelectorAll('.tree-light-bulb');
    bulbs.forEach((b, idx) => {
      const col = palette[idx % palette.length];
      b.setAttribute('fill', col);
      b.style.color = col;
    });

    // 3. Light Animation Effect
    bulbs.forEach(b => {
      b.classList.remove('lights-blinking', 'lights-twinkle', 'lights-breathing');
      if (treeState.lightEffect !== 'steady') {
        b.classList.add(`lights-${treeState.lightEffect}`);
      }
    });

    // 4. Star Toggle
    if (starElement) {
      starElement.style.display = treeState.starOn ? 'block' : 'none';
      if (treeState.starOn) {
        starElement.classList.add('tree-star-pulse');
      } else {
        starElement.classList.remove('tree-star-pulse');
      }
    }

    // 5. Ornaments Sway
    if (ornamentsContainer) {
      if (treeState.ornamentsAnimated) {
        ornamentsContainer.classList.add('ornaments-animated');
      } else {
        ornamentsContainer.classList.remove('ornaments-animated');
      }
    }
  }

  function bindTreeControls() {
    // Christmas Tree Video Clip Integration
    const treeVideo = document.getElementById('christmas-tree-video');
    const btnVideoSound = document.getElementById('btn-video-sound-toggle');
    const treeSoundBtn = document.getElementById('tree-sound-btn');
    const videoSoundIcon = document.getElementById('video-sound-icon');
    const videoSoundText = document.getElementById('video-sound-text');

    const btnVideoPlay = document.getElementById('btn-video-play-toggle');
    const treePlayBtn = document.getElementById('tree-play-btn');
    const videoPlayIcon = document.getElementById('video-play-icon');
    const videoPlayText = document.getElementById('video-play-text');

    const treeReplayBtn = document.getElementById('tree-replay-btn');

    function toggleVideoSound() {
      if (!treeVideo) return;
      treeVideo.muted = !treeVideo.muted;
      const isMuted = treeVideo.muted;

      if (videoSoundIcon) videoSoundIcon.textContent = isMuted ? '🔇' : '🔊';
      if (videoSoundText) videoSoundText.textContent = isMuted ? 'Unmute' : 'Mute';
      if (treeSoundBtn) treeSoundBtn.textContent = isMuted ? '🔊 Unmute Video Sound' : '🔇 Mute Video Sound';

      if (!isMuted && treeVideo.paused) {
        treeVideo.play().catch(() => {});
      }
    }

    function toggleVideoPlayback() {
      if (!treeVideo) return;
      if (treeVideo.paused) {
        treeVideo.play().catch(() => {});
        if (videoPlayIcon) videoPlayIcon.textContent = '⏸️';
        if (videoPlayText) videoPlayText.textContent = 'Pause';
        if (treePlayBtn) treePlayBtn.textContent = '⏸️ Pause Video';
      } else {
        treeVideo.pause();
        if (videoPlayIcon) videoPlayIcon.textContent = '▶️';
        if (videoPlayText) videoPlayText.textContent = 'Play';
        if (treePlayBtn) treePlayBtn.textContent = '▶️ Play Video';
      }
    }

    if (btnVideoSound) btnVideoSound.addEventListener('click', toggleVideoSound);
    if (treeSoundBtn) treeSoundBtn.addEventListener('click', toggleVideoSound);
    if (btnVideoPlay) btnVideoPlay.addEventListener('click', toggleVideoPlayback);
    if (treePlayBtn) treePlayBtn.addEventListener('click', toggleVideoPlayback);

    if (treeVideo) {
      treeVideo.title = 'Click to Toggle Holiday Sound';
      treeVideo.addEventListener('click', toggleVideoSound);
    }

    if (treeReplayBtn && treeVideo) {
      treeReplayBtn.addEventListener('click', () => {
        treeVideo.currentTime = 0;
        treeVideo.play().catch(() => {});
        if (window.HolidayAudio) window.HolidayAudio.playSparkle();
      });
    }

    // Randomize Tree button
    const btnRandomizeTree = document.getElementById('btn-randomize-tree');
    if (btnRandomizeTree) {
      btnRandomizeTree.addEventListener('click', () => {
        randomizeTree();
      });
    }

    // Toggle Lights button
    const btnToggleLights = document.getElementById('btn-toggle-tree-lights');
    if (btnToggleLights) {
      btnToggleLights.addEventListener('click', () => {
        treeState.lightsOn = !treeState.lightsOn;
        applyTreeState();
        if (window.HolidayAudio) window.HolidayAudio.playSparkle();
      });
    }

    // Star Click to randomize and pulse
    if (starElement) {
      starElement.addEventListener('click', () => {
        randomizeTree();
      });
    }

    // Interactive gifts
    const giftSvgItems = document.querySelectorAll('.tree-gift-svg-item');
    giftSvgItems.forEach(gift => {
      gift.addEventListener('click', () => {
        if (window.HolidayAudio) window.HolidayAudio.playSparkle();
        if (window.ChristmasCountdown && window.ChristmasCountdown.launchConfetti) {
          window.ChristmasCountdown.launchConfetti(26);
        }
      });
    });

    // Mini gifts interactive celebration
    const giftMinis = document.querySelectorAll('.tree-gift-mini');
    giftMinis.forEach(gift => {
      gift.addEventListener('click', () => {
        if (window.HolidayAudio) window.HolidayAudio.playBell();
        if (window.ChristmasCountdown && window.ChristmasCountdown.launchConfetti) {
          window.ChristmasCountdown.launchConfetti(22);
        }
      });
    });

    // Toggle Lights
    const toggleLightsBtn = document.getElementById('tree-toggle-lights');
    if (toggleLightsBtn) {
      toggleLightsBtn.addEventListener('click', () => {
        treeState.lightsOn = !treeState.lightsOn;
        toggleLightsBtn.textContent = treeState.lightsOn ? 'Turn Lights OFF' : 'Turn Lights ON';
        toggleLightsBtn.classList.toggle('active', treeState.lightsOn);
        applyTreeState();
        if (window.HolidayAudio) window.HolidayAudio.playSparkle();
      });
    }

    // Color Selector
    const colorSelect = document.getElementById('tree-color-select');
    if (colorSelect) {
      colorSelect.addEventListener('change', (e) => {
        treeState.lightColor = e.target.value;
        applyTreeState();
      });
    }

    // Effect Selector
    const effectSelect = document.getElementById('tree-effect-select');
    if (effectSelect) {
      effectSelect.addEventListener('change', (e) => {
        treeState.lightEffect = e.target.value;
        applyTreeState();
      });
    }

    // Toggle Star
    const toggleStarBtn = document.getElementById('tree-toggle-star');
    if (toggleStarBtn) {
      toggleStarBtn.addEventListener('click', () => {
        treeState.starOn = !treeState.starOn;
        toggleStarBtn.textContent = treeState.starOn ? 'Star: ON' : 'Star: OFF';
        toggleStarBtn.classList.toggle('active', treeState.starOn);
        applyTreeState();
        if (window.HolidayAudio) window.HolidayAudio.playBell();
      });
    }

    // Animate Ornaments
    const toggleOrnamentsBtn = document.getElementById('tree-toggle-ornaments');
    if (toggleOrnamentsBtn) {
      toggleOrnamentsBtn.addEventListener('click', () => {
        treeState.ornamentsAnimated = !treeState.ornamentsAnimated;
        toggleOrnamentsBtn.classList.toggle('active', treeState.ornamentsAnimated);
        applyTreeState();
      });
    }

    // Decorate My Tree Modal
    const decorateBtn = document.getElementById('btn-decorate-tree');
    const decorateModal = document.getElementById('modal-decorate-tree');
    if (decorateBtn && decorateModal) {
      decorateBtn.addEventListener('click', () => {
        decorateModal.classList.add('active');
        if (window.HolidayAudio) window.HolidayAudio.playSparkle();
      });
    }

    // Add Custom Ornament Form in Modal
    const addOrnamentBtn = document.getElementById('btn-add-custom-ornament');
    const ornamentColorInput = document.getElementById('custom-ornament-color');
    if (addOrnamentBtn && ornamentColorInput) {
      addOrnamentBtn.addEventListener('click', () => {
        const color = ornamentColorInput.value;
        addCustomBauble(color);
        if (window.HolidayAudio) window.HolidayAudio.playBell();
      });
    }

    const santaQuotes = [
      "Ho Ho Ho! Merry Christmas! 🎄",
      "Happy Christmas! 🎄",
      "Ho! Ho! Ho! Merry Christmas 2026! 🎅",
      "Peace, joy & love to you and your family! ❤️",
      "Have you been good this year? 🎁",
      "Rudolph says hello from the sky! 🦌"
    ];
    let quoteIndex = 0;

    // Animated 3D Full-Body Santa Moving to the Tree Left Side
    const treeSantaCharacter = document.getElementById('tree-santa-character');
    const treeSantaSpeech = document.getElementById('tree-santa-speech');
    const treeSanta3dWrap = document.getElementById('tree-santa-3d-wrap');
    let santaWalkTimer = null;
    let santaCelebrateTimer = null;
    let observerPlayed = false;

    function triggerSanta3DWalk() {
      const target = treeSantaCharacter;
      if (!target) return;
      observerPlayed = true;

      if (santaWalkTimer) clearTimeout(santaWalkTimer);
      if (santaCelebrateTimer) clearTimeout(santaCelebrateTimer);

      target.classList.remove('standing-3d', 'walking-3d', 'celebrating-3d');
      if (treeSantaSpeech) {
        treeSantaSpeech.textContent = santaQuotes[0];
        treeSantaSpeech.style.animation = 'none';
      }

      // Force reflow so the 3D walk animation replays cleanly every time
      void target.offsetWidth;
      target.classList.add('walking-3d');

      if (window.HolidayAudio && typeof window.HolidayAudio.playSparkle === 'function') {
        window.HolidayAudio.playSparkle();
      }

      // When Santa reaches the tree (matches 3.4s CSS keyframe duration)
      santaWalkTimer = setTimeout(() => {
        target.classList.remove('walking-3d');
        target.classList.add('standing-3d');

        if (treeSantaSpeech) {
          void treeSantaSpeech.offsetWidth;
          treeSantaSpeech.style.animation = 'speechPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
        }
        if (window.HolidayAudio && typeof window.HolidayAudio.playBell === 'function') {
          window.HolidayAudio.playBell();
        }
        if (window.ChristmasCountdown && window.ChristmasCountdown.launchConfetti) {
          window.ChristmasCountdown.launchConfetti(22);
        }
      }, 3400);
    }

    if (treeSantaCharacter) {
      // Click Santa: joyful 3D hop, next quote, bell & confetti
      treeSantaCharacter.addEventListener('click', () => {
        if (treeSantaCharacter.classList.contains('walking-3d')) return;

        quoteIndex = (quoteIndex + 1) % santaQuotes.length;
        if (treeSantaSpeech) {
          treeSantaSpeech.textContent = santaQuotes[quoteIndex];
          treeSantaSpeech.style.animation = 'none';
          void treeSantaSpeech.offsetWidth;
          treeSantaSpeech.style.animation = 'speechPop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
        }

        // Trigger joyful 3D hop & turn
        if (santaCelebrateTimer) clearTimeout(santaCelebrateTimer);
        treeSantaCharacter.classList.remove('celebrating-3d');
        void treeSantaCharacter.offsetWidth;
        treeSantaCharacter.classList.add('celebrating-3d');
        santaCelebrateTimer = setTimeout(() => {
          treeSantaCharacter.classList.remove('celebrating-3d');
        }, 950);

        if (window.HolidayAudio && typeof window.HolidayAudio.playBell === 'function') {
          window.HolidayAudio.playBell();
        }
        if (window.ChristmasCountdown && window.ChristmasCountdown.launchConfetti) {
          window.ChristmasCountdown.launchConfetti(25);
        }
      });

      // Subtle interactive 3D cursor tilt when hovering Santa
      treeSantaCharacter.addEventListener('mousemove', (e) => {
        if (!treeSantaCharacter.classList.contains('standing-3d') || !treeSanta3dWrap) return;
        const rect = treeSantaCharacter.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        const tiltY = (relX * 26).toFixed(1);
        const tiltX = (-relY * 14).toFixed(1);
        treeSanta3dWrap.style.setProperty('--santa-tilt-y', `${tiltY}deg`);
        treeSanta3dWrap.style.setProperty('--santa-tilt-x', `${tiltX}deg`);
      });

      treeSantaCharacter.addEventListener('mouseleave', () => {
        if (!treeSanta3dWrap) return;
        treeSanta3dWrap.style.removeProperty('--santa-tilt-y');
        treeSanta3dWrap.style.removeProperty('--santa-tilt-x');
      });
    }

    // Store trigger on window module so navigation & scripts can replay it
    window.ChristmasTree._triggerSanta3DWalk = triggerSanta3DWalk;

    // Auto-trigger 3D Santa walk if the Tree section is already active on load
    const treeSection = document.getElementById('tree');
    if (treeSection && (treeSection.classList.contains('active-section') || document.body.classList.contains('view-tree'))) {
      setTimeout(triggerSanta3DWalk, 250);
    }

    // Scroll Observer fallback (for non-SPA views)
    if (treeSection && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !observerPlayed) {
            observerPlayed = true;
            triggerSanta3DWalk();
          }
        });
      }, { threshold: 0.25 });
      observer.observe(treeSection);
    }
  }

  function randomizeTree() {
    const palettes = ['warm-gold', 'multicolor', 'ice-blue', 'ruby-red', 'emerald'];
    const effects = ['blinking', 'twinkle', 'breathing', 'steady'];
    treeState.lightColor = palettes[Math.floor(Math.random() * palettes.length)];
    treeState.lightEffect = effects[Math.floor(Math.random() * effects.length)];
    treeState.lightsOn = true;

    generateTreeLights(48 + Math.floor(Math.random() * 12));
    generateOrnaments(24 + Math.floor(Math.random() * 8));
    applyTreeState();

    if (window.HolidayAudio) window.HolidayAudio.playSparkle();
    if (window.ChristmasCountdown && window.ChristmasCountdown.launchConfetti) {
      window.ChristmasCountdown.launchConfetti(16);
    }
  }

  function addCustomBauble(color) {
    if (!ornamentsContainer) return;
    const progress = 0.2 + Math.random() * 0.7;
    const y = 80 + progress * 320;
    const spread = progress * 130;
    const x = 200 + (Math.random() - 0.5) * spread * 1.8;

    const bauble = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    bauble.setAttribute('cx', x.toFixed(1));
    bauble.setAttribute('cy', y.toFixed(1));
    bauble.setAttribute('r', '8.5');
    bauble.setAttribute('fill', color);
    bauble.setAttribute('stroke', '#ffd166');
    bauble.setAttribute('stroke-width', '2');
    bauble.setAttribute('filter', 'drop-shadow(0 0 8px ' + color + ')');

    ornamentsContainer.appendChild(bauble);
    treeState.customOrnaments.push({ color, x, y });
  }

  window.ChristmasTree = {
    init: initTree,
    randomizeTree: randomizeTree,
    getState: () => ({ ...treeState }),
    addCustomBauble: addCustomBauble,
    walkSanta: () => {
      if (typeof window.ChristmasTree._triggerSanta3DWalk === 'function') {
        window.ChristmasTree._triggerSanta3DWalk();
      }
    },
    toggleLights: () => {
      treeState.lightsOn = !treeState.lightsOn;
      applyTreeState();
    }
  };

  document.addEventListener('DOMContentLoaded', initTree);
})(window);
