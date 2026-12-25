/**
 * ============================================================
 * CHRISTMAS 2026 — FESTIVE AUDIO & SOUND EFFECTS ENGINE
 * Synthesized Web Audio Carols + Local Audio Assets
 * 100% Offline, Zero external dependencies, Resilient fallbacks
 * ============================================================
 */

(function (window) {
  'use strict';

  let audioCtx = null;
  let isPlaying = false;
  let isMuted = false;
  let currentVolume = 0.65;
  let currentTrackIdx = 0;
  let currentMelodyTimer = null;

  // Carols Defined as Note Sequences [Frequency (Hz), Duration (s)]
  const carols = [
    {
      name: 'Jingle Bells',
      tempo: 140,
      notes: [
        [659.25, 0.3], [659.25, 0.3], [659.25, 0.6],
        [659.25, 0.3], [659.25, 0.3], [659.25, 0.6],
        [659.25, 0.3], [783.99, 0.3], [523.25, 0.3], [587.33, 0.3], [659.25, 0.9],
        [698.46, 0.3], [698.46, 0.3], [698.46, 0.45], [698.46, 0.2],
        [698.46, 0.3], [659.25, 0.3], [659.25, 0.3], [659.25, 0.2], [659.25, 0.2],
        [659.25, 0.3], [587.33, 0.3], [587.33, 0.3], [659.25, 0.3], [587.33, 0.6], [783.99, 0.6]
      ]
    },
    {
      name: 'We Wish You a Merry Christmas',
      tempo: 120,
      notes: [
        [523.25, 0.4], [698.46, 0.4], [698.46, 0.2], [783.99, 0.2], [698.46, 0.2], [659.25, 0.2],
        [587.33, 0.4], [587.33, 0.4], [587.33, 0.4], [783.99, 0.4], [783.99, 0.2], [880.00, 0.2],
        [783.99, 0.2], [698.46, 0.2], [659.25, 0.4], [523.25, 0.4], [523.25, 0.4],
        [880.00, 0.4], [880.00, 0.2], [987.77, 0.2], [880.00, 0.2], [783.99, 0.2],
        [698.46, 0.4], [587.33, 0.4], [523.25, 0.2], [523.25, 0.2], [587.33, 0.4], [783.99, 0.4],
        [659.25, 0.4], [698.46, 0.8]
      ]
    },
    {
      name: 'Silent Night',
      tempo: 90,
      notes: [
        [783.99, 0.6], [880.00, 0.2], [783.99, 0.4], [659.25, 0.9],
        [783.99, 0.6], [880.00, 0.2], [783.99, 0.4], [659.25, 0.9],
        [1174.66, 0.6], [1174.66, 0.4], [987.77, 0.9],
        [1046.50, 0.6], [1046.50, 0.4], [783.99, 0.9]
      ]
    }
  ];

  function getAudioContext() {
    if (!audioCtx) {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (AudioCtxClass) {
        audioCtx = new AudioCtxClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  /**
   * Synthesize a chime or bell tone
   */
  function playSynthTone(freq, duration, type = 'triangle', gainFactor = 0.4) {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Bell envelope: fast attack, exponential ring decay
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(currentVolume * gainFactor, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration + 0.05);
    } catch (e) {
      console.warn('Audio tone error', e);
    }
  }

  /**
   * Sequencer for background Christmas carol
   */
  function playTrack(idx) {
    stopCurrentMelody();
    currentTrackIdx = idx % carols.length;
    const track = carols[currentTrackIdx];

    updateMusicUI();

    let noteIndex = 0;

    function step() {
      if (!isPlaying) return;
      const note = track.notes[noteIndex];
      if (note) {
        const [freq, dur] = note;
        // Celesta/Chime timbre: combination of sine & triangle
        playSynthTone(freq, dur * 1.1, 'sine', 0.35);
        playSynthTone(freq * 2, dur * 0.7, 'triangle', 0.15); // gentle upper harmonic

        currentMelodyTimer = setTimeout(() => {
          noteIndex = (noteIndex + 1) % track.notes.length;
          step();
        }, dur * 1000);
      }
    }

    step();
  }

  function stopCurrentMelody() {
    if (currentMelodyTimer) {
      clearTimeout(currentMelodyTimer);
      currentMelodyTimer = null;
    }
  }

  function togglePlay() {
    getAudioContext();
    isPlaying = !isPlaying;

    if (isPlaying) {
      playTrack(currentTrackIdx);
    } else {
      stopCurrentMelody();
    }
    updateMusicUI();
    return isPlaying;
  }

  function nextTrack() {
    getAudioContext();
    currentTrackIdx = (currentTrackIdx + 1) % carols.length;
    if (isPlaying) {
      playTrack(currentTrackIdx);
    } else {
      updateMusicUI();
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    updateMusicUI();
    return isMuted;
  }

  function setVolume(val) {
    currentVolume = Math.max(0, Math.min(1, val));
  }

  // Sound Effects
  function playBellChime() {
    if (isMuted) return;
    playSynthTone(587.33, 0.4, 'sine', 0.5);
    setTimeout(() => playSynthTone(880.0, 0.8, 'sine', 0.6), 120);
  }

  function playGiftOpen() {
    if (isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((n, i) => {
      setTimeout(() => playSynthTone(n, 0.25, 'triangle', 0.4), i * 65);
    });
  }

  function playSparkleSound() {
    if (isMuted) return;
    const notes = [880, 1174.66, 1396.91, 1760];
    notes.forEach((n, i) => {
      setTimeout(() => playSynthTone(n, 0.18, 'sine', 0.3), i * 50);
    });
  }

  function updateMusicUI() {
    const playBtn = document.getElementById('music-play-btn');
    const playNavBtn = document.getElementById('nav-music-toggle');
    const titleSpan = document.getElementById('music-track-title');
    const muteBtn = document.getElementById('music-mute-btn');
    const waveIndicator = document.getElementById('music-wave-indicator');

    const trackName = carols[currentTrackIdx].name;

    if (titleSpan) titleSpan.textContent = isPlaying ? `Playing: ${trackName}` : 'Music Paused';
    if (playBtn) playBtn.textContent = isPlaying ? '⏸️ Pause' : '▶️ Play Music';
    if (playNavBtn) {
      playNavBtn.classList.toggle('playing', isPlaying);
      playNavBtn.setAttribute('title', isPlaying ? 'Pause Festive Music' : 'Play Festive Music');
    }
    if (muteBtn) muteBtn.textContent = isMuted ? '🔇 Unmute' : '🔊 Mute';
    if (waveIndicator) {
      waveIndicator.style.display = isPlaying ? 'flex' : 'none';
    }
  }

  function initAudioUI() {
    const playBtn = document.getElementById('music-play-btn');
    const navPlayBtn = document.getElementById('nav-music-toggle');
    const nextBtn = document.getElementById('music-next-btn');
    const muteBtn = document.getElementById('music-mute-btn');
    const volSlider = document.getElementById('music-volume-slider');

    if (playBtn) playBtn.addEventListener('click', togglePlay);
    if (navPlayBtn) navPlayBtn.addEventListener('click', togglePlay);
    if (nextBtn) nextBtn.addEventListener('click', nextTrack);
    if (muteBtn) muteBtn.addEventListener('click', toggleMute);
    if (volSlider) {
      volSlider.addEventListener('input', (e) => {
        setVolume(parseFloat(e.target.value));
      });
    }

    updateMusicUI();
  }

  window.HolidayAudio = {
    init: initAudioUI,
    togglePlay: togglePlay,
    nextTrack: nextTrack,
    toggleMute: toggleMute,
    setVolume: setVolume,
    playBell: playBellChime,
    playChime: playBellChime,
    playGiftOpen: playGiftOpen,
    playSparkle: playSparkleSound,
    isPlaying: () => isPlaying
  };

  document.addEventListener('DOMContentLoaded', initAudioUI);
})(window);
