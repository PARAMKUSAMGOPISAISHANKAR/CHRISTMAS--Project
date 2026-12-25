/**
 * ============================================================
 * CHRISTMAS 2026 — WISHES & MEMORY WALL
 * LocalStorage persistence, festive cards, reaction counters, delete control
 * ============================================================
 */

(function (window) {
  'use strict';

  const STORAGE_KEY = 'christmas_2026_wishes_v1';

  const defaultWishes = [
    {
      id: 'wish-default-1',
      name: 'Elena & Family',
      text: 'May everyone have a wonderful Christmas filled with pure peace and heartfelt joy!',
      badge: '🕊️ Peace',
      date: 'Dec 24, 2026',
      likes: 18,
      isUserCreated: false
    },
    {
      id: 'wish-default-2',
      name: 'Marcus Chen',
      text: 'May 2027 bring bold new opportunities, soaring adventures, and abundant success to all dreamers!',
      badge: '🚀 Success',
      date: 'Dec 24, 2026',
      likes: 27,
      isUserCreated: false
    },
    {
      id: 'wish-default-3',
      name: 'Sofia Ramirez',
      text: 'Sending boundless love, warm blankets, and cheerful smiles to everyone across the world!',
      badge: '❤️ Love',
      date: 'Dec 25, 2026',
      likes: 34,
      isUserCreated: false
    }
  ];

  let wishesList = [];

  function initWishes() {
    loadWishes();
    renderWishesWall();
    bindWishForm();
  }

  function loadWishes() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        wishesList = JSON.parse(stored);
      } else {
        wishesList = [...defaultWishes];
        saveWishes();
      }
    } catch (e) {
      console.warn('LocalStorage unavailable for wishes:', e);
      wishesList = [...defaultWishes];
    }
  }

  function saveWishes() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishesList));
    } catch (e) {
      console.warn('Could not save wishes to localStorage:', e);
    }
  }

  function renderWishesWall() {
    const grid = document.getElementById('wishes-wall-grid');
    if (!grid) return;
    grid.innerHTML = '';

    if (wishesList.length === 0) {
      grid.innerHTML = `
        <div class="empty-wishes-notice glass-card" style="grid-column: 1 / -1; text-align: center; padding: 2.5rem;">
          <p style="font-size: 1.1rem; color: #cbd5e1;">No wishes yet. Be the first to share your holiday wish on the wall! 🎄</p>
        </div>
      `;
      return;
    }

    wishesList.forEach(item => {
      const card = document.createElement('div');
      card.className = 'glass-card wish-wall-card';
      card.id = `card-${item.id}`;

      card.innerHTML = `
        <div class="wish-card-header">
          <div class="wish-avatar">🎄</div>
          <div class="wish-meta">
            <h4 class="wish-author">${escapeHTML(item.name)}</h4>
            <span class="wish-date">${escapeHTML(item.date)}</span>
          </div>
          <span class="glass-badge gold">${escapeHTML(item.badge || '✨ Holiday Wish')}</span>
        </div>
        <p class="wish-text">"${escapeHTML(item.text)}"</p>
        <div class="wish-card-footer">
          <button class="btn-wish-like" data-id="${item.id}" aria-label="Heart this wish">
            <span class="like-heart">❤️</span>
            <span class="like-count">${item.likes || 0}</span>
          </button>
          ${item.isUserCreated ? `
            <button class="btn-wish-delete" data-id="${item.id}" title="Delete your wish" aria-label="Delete your wish">
              🗑️
            </button>
          ` : ''}
        </div>
      `;

      // Like interaction
      const likeBtn = card.querySelector('.btn-wish-like');
      if (likeBtn) {
        likeBtn.addEventListener('click', () => handleLike(item.id));
      }

      // Delete interaction
      const deleteBtn = card.querySelector('.btn-wish-delete');
      if (deleteBtn) {
        deleteBtn.addEventListener('click', () => handleDelete(item.id));
      }

      grid.appendChild(card);
    });
  }

  function bindWishForm() {
    const form = document.getElementById('wish-submission-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputName = document.getElementById('wish-input-name');
      const inputText = document.getElementById('wish-input-text');
      const selectBadge = document.getElementById('wish-select-badge');

      const name = inputName ? inputName.value.trim() : '';
      const text = inputText ? inputText.value.trim() : '';
      const badge = selectBadge ? selectBadge.value : '✨ Holiday Wish';

      if (!name || !text) {
        if (window.GreetingGenerator) window.GreetingGenerator.showToast('⚠️ Please provide your name and a wish message!');
        return;
      }

      const newWish = {
        id: 'wish-user-' + Date.now(),
        name: name,
        text: text,
        badge: badge,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        likes: 1,
        isUserCreated: true
      };

      wishesList.unshift(newWish);
      saveWishes();
      renderWishesWall();

      // Reset form
      form.reset();

      if (window.GreetingGenerator) {
        window.GreetingGenerator.showToast('🌟 Your wish has been added to the Christmas Wall!');
      }

      if (window.HolidayAudio) {
        window.HolidayAudio.playBell();
      }

      if (window.ChristmasCountdown && typeof window.ChristmasCountdown.launchConfetti === 'function') {
        window.ChristmasCountdown.launchConfetti(20);
      }
    });
  }

  function handleLike(id) {
    const wish = wishesList.find(w => w.id === id);
    if (!wish) return;

    wish.likes = (wish.likes || 0) + 1;
    saveWishes();

    const countSpan = document.querySelector(`#card-${id} .like-count`);
    if (countSpan) {
      countSpan.textContent = wish.likes;
    }

    if (window.HolidayAudio) {
      window.HolidayAudio.playSparkle();
    }
  }

  function handleDelete(id) {
    if (!confirm('Are you sure you want to remove your wish from the wall?')) return;

    wishesList = wishesList.filter(w => w.id !== id);
    saveWishes();
    renderWishesWall();

    if (window.GreetingGenerator) {
      window.GreetingGenerator.showToast('🗑️ Wish removed.');
    }
  }

  function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  window.WishesWall = {
    init: initWishes,
    getWishes: () => [...wishesList]
  };

  document.addEventListener('DOMContentLoaded', initWishes);
})(window);
