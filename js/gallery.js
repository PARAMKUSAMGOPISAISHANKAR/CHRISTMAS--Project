/**
 * ============================================================
 * CHRISTMAS 2026 — CHRISTMAS PHOTO GALLERY & LIGHTBOX
 * Browser-local image uploads, lightbox viewer, image management
 * ============================================================
 */

(function (window) {
  'use strict';

  const STORAGE_KEY = 'christmas_2026_gallery_v6';

  // Curated holiday memories showcasing all wonders of Christmas
  const defaultMemories = [
    {
      id: 'photo-1',
      title: 'Christmas Village at Twilight',
      caption: 'The snow-clad rooftops glowing warmly under the northern lights.',
      src: 'assets/images/village.png',
      date: 'Dec 2026',
      isUser: false
    },
    {
      id: 'photo-2',
      title: 'Santa with Reindeer Sleigh',
      caption: 'Santa Claus soaring high across the moonlit winter wonderland sky.',
      src: 'assets/images/santa.png',
      date: 'Dec 2026',
      isUser: false
    },
    {
      id: 'photo-3',
      title: 'Moonlit Reindeer Flight',
      caption: 'Santa and his glowing reindeer gliding across the starlit Christmas Eve sky.',
      src: 'assets/images/santa_moon_flight.jpg',
      date: 'Dec 2026',
      isUser: false
    },
    {
      id: 'photo-4',
      title: 'Cozy Christmas Fireplace',
      caption: 'Warm stone hearth with knitted stockings and glowing holiday embers.',
      src: 'assets/images/fireplace.jpg',
      date: 'Dec 2026',
      isUser: false
    },
    {
      id: 'photo-5',
      title: 'Cheerful Winter Snowman',
      caption: 'Smiling snowman in a snowy pine forest with a red scarf and top hat.',
      src: 'assets/images/snowman.jpg',
      date: 'Dec 2026',
      isUser: false
    },
    {
      id: 'photo-6',
      title: 'Golden Christmas Bells',
      caption: 'Ornate holiday bells adorned with red satin ribbon and winter holly.',
      src: 'assets/images/bells.jpg',
      date: 'Dec 2026',
      isUser: false
    }
  ];

  let galleryList = [];

  function initGallery() {
    loadGallery();
    renderGallery();
    bindUpload();
    bindLightbox();
  }

  function loadGallery() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length >= defaultMemories.length) {
          galleryList = parsed;
        } else {
          galleryList = [...defaultMemories];
          saveGallery();
        }
      } else {
        galleryList = [...defaultMemories];
        saveGallery();
      }
    } catch (e) {
      console.warn('LocalStorage error in gallery:', e);
      galleryList = [...defaultMemories];
    }
  }

  function saveGallery() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(galleryList));
    } catch (e) {
      console.warn('LocalStorage quota exceeded for gallery:', e);
      if (window.GreetingGenerator) {
        window.GreetingGenerator.showToast('⚠️ Storage limit reached. Some images may only stay in memory.');
      }
    }
  }

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    grid.innerHTML = '';

    galleryList.forEach(item => {
      const card = document.createElement('div');
      card.className = 'gallery-item glass-panel';
      card.id = `gallery-item-${item.id}`;

      card.innerHTML = `
        <div class="gallery-thumb-wrapper">
          <img src="${item.src}" alt="${escapeHTML(item.title)}" loading="lazy" class="gallery-thumb-img">
          <div class="gallery-thumb-overlay">
            <span class="gallery-zoom-icon">🔍 View</span>
          </div>
          ${item.isUser ? `
            <button class="gallery-delete-btn" data-id="${item.id}" title="Delete photo" aria-label="Delete photo">
              ×
            </button>
          ` : ''}
        </div>
        <div class="gallery-info">
          <h4 class="gallery-title">${escapeHTML(item.title)}</h4>
          <p class="gallery-caption">${escapeHTML(item.caption)}</p>
        </div>
      `;

      // Click to open in lightbox
      card.querySelector('.gallery-thumb-wrapper').addEventListener('click', (e) => {
        if (e.target.closest('.gallery-delete-btn')) return;
        openLightbox(item);
      });

      // Delete user photo
      const deleteBtn = card.querySelector('.gallery-delete-btn');
      if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          deletePhoto(item.id);
        });
      }

      grid.appendChild(card);
    });
  }

  function bindUpload() {
    const fileInput = document.getElementById('gallery-file-input');
    const uploadBtn = document.getElementById('btn-upload-photo');

    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', handleFileSelected);
    }
  }

  function handleFileSelected(e) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (!file.type.startsWith('image/')) {
      if (window.GreetingGenerator) window.GreetingGenerator.showToast('⚠️ Please choose a valid image file!');
      return;
    }

    // Limit file size to 2.5MB for browser local storage
    if (file.size > 2.5 * 1024 * 1024) {
      if (window.GreetingGenerator) window.GreetingGenerator.showToast('⚠️ Photo too large. Please select an image under 2.5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      const base64Src = event.target.result;
      const title = file.name.replace(/\.[^/.]+$/, "") || 'Christmas Memory';

      const newPhoto = {
        id: 'user-photo-' + Date.now(),
        title: title,
        caption: 'Uploaded by you to celebrate Christmas 2026!',
        src: base64Src,
        date: new Date().toLocaleDateString(),
        isUser: true
      };

      galleryList.unshift(newPhoto);
      saveGallery();
      renderGallery();

      if (window.GreetingGenerator) {
        window.GreetingGenerator.showToast('📸 Photo added to your Christmas Gallery!');
      }
      if (window.HolidayAudio) {
        window.HolidayAudio.playSparkle();
      }
    };

    reader.readAsDataURL(file);
    e.target.value = ''; // Reset input
  }

  function deletePhoto(id) {
    if (!confirm('Do you want to delete this photo from your gallery?')) return;
    galleryList = galleryList.filter(p => p.id !== id);
    saveGallery();
    renderGallery();
    if (window.GreetingGenerator) {
      window.GreetingGenerator.showToast('🗑️ Photo removed.');
    }
  }

  function bindLightbox() {
    const modal = document.getElementById('modal-gallery-lightbox');
    const closeBtn = document.getElementById('btn-close-lightbox');

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        modal.classList.remove('active');
      }
    });
  }

  function openLightbox(item) {
    const modal = document.getElementById('modal-gallery-lightbox');
    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const caption = document.getElementById('lightbox-caption');

    if (!modal || !img) return;

    img.src = item.src;
    img.alt = item.title;
    if (title) title.textContent = item.title;
    if (caption) caption.textContent = item.caption;

    modal.classList.add('active');
    if (window.HolidayAudio) window.HolidayAudio.playSparkle();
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

  window.ChristmasGallery = {
    init: initGallery,
    openLightbox: openLightbox
  };

  document.addEventListener('DOMContentLoaded', initGallery);
})(window);
