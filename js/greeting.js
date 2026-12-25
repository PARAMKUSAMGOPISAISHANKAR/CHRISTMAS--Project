/**
 * ============================================================
 * CHRISTMAS 2026 — PERSONALIZED GREETING GENERATOR
 * Live preview, Web Share API, Clipboard API fallback, custom themes
 * ============================================================
 */

(function (window) {
  'use strict';

  // State
  const greetingState = {
    sender: 'Your Friend',
    recipient: 'Dear Friend',
    message: 'Wishing you and your family a wonderful Christmas 2026 filled with love, happiness, peace, and unforgettable joyful memories!',
    theme: 'classic-red' // 'classic-red', 'frosted-silver', 'royal-gold', 'northern-lights'
  };

  function initGreeting() {
    clearFormToPlaceholders();
    bindFormInputs();
    bindActionButtons();
    updateLivePreview();
  }

  function clearFormToPlaceholders() {
    const inputSender = document.getElementById('greet-sender');
    const inputRecipient = document.getElementById('greet-recipient');
    const inputMessage = document.getElementById('greet-message');
    const selectTheme = document.getElementById('greet-theme');

    if (inputSender) inputSender.value = '';
    if (inputRecipient) inputRecipient.value = '';
    if (inputMessage) inputMessage.value = '';
    if (selectTheme) selectTheme.value = greetingState.theme;
  }

  function bindFormInputs() {
    const inputSender = document.getElementById('greet-sender');
    const inputRecipient = document.getElementById('greet-recipient');
    const inputMessage = document.getElementById('greet-message');
    const selectTheme = document.getElementById('greet-theme');

    if (inputSender) {
      inputSender.addEventListener('input', (e) => {
        greetingState.sender = e.target.value.trim() || 'Your Friend';
        updateLivePreview();
      });
    }

    if (inputRecipient) {
      inputRecipient.addEventListener('input', (e) => {
        greetingState.recipient = e.target.value.trim() || 'Dear Friend';
        updateLivePreview();
      });
    }

    if (inputMessage) {
      inputMessage.addEventListener('input', (e) => {
        greetingState.message = e.target.value.trim() || 'Wishing you the happiest Christmas 2026!';
        updateLivePreview();
      });
    }

    if (selectTheme) {
      selectTheme.addEventListener('change', (e) => {
        greetingState.theme = e.target.value;
        updateLivePreview();
      });
    }
  }

  function updateLivePreview() {
    const card = document.getElementById('greeting-preview-card');
    const toText = document.getElementById('preview-recipient-name');
    const msgText = document.getElementById('preview-message-body');
    const fromText = document.getElementById('preview-sender-name');

    if (toText) toText.textContent = `Merry Christmas 2026, ${greetingState.recipient}!`;
    if (msgText) msgText.textContent = `"${greetingState.message}"`;
    if (fromText) fromText.textContent = `— With warmest love, ${greetingState.sender}`;

    if (card) {
      card.className = `glass-panel greeting-card-theme-${greetingState.theme}`;
    }
  }

  function bindActionButtons() {
    const btnCopy = document.getElementById('btn-copy-greeting');
    const btnShare = document.getElementById('btn-share-greeting');
    const btnReset = document.getElementById('btn-reset-greeting');
    const btnPreviewModal = document.getElementById('btn-preview-greeting-modal');

    if (btnCopy) {
      btnCopy.addEventListener('click', copyGreetingToClipboard);
    }

    if (btnShare) {
      btnShare.addEventListener('click', shareGreeting);
    }

    if (btnReset) {
      btnReset.addEventListener('click', resetGreeting);
    }

    if (btnPreviewModal) {
      btnPreviewModal.addEventListener('click', openPreviewModal);
    }
  }

  function formatGreetingText() {
    return `🎄 Merry Christmas 2026, ${greetingState.recipient}!\n\n"${greetingState.message}"\n\n— With warmest love, ${greetingState.sender}\n\n✨ Celebrate Christmas 2026 at the Magical Winter Wonderland!`;
  }

  async function copyGreetingToClipboard() {
    const text = formatGreetingText();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopyTextToClipboard(text);
      }
      showToast('✨ Greeting copied to clipboard!');
      if (window.HolidayAudio) window.HolidayAudio.playSparkle();
    } catch (err) {
      fallbackCopyTextToClipboard(text);
      showToast('✨ Greeting copied to clipboard!');
    }
  }

  function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      console.warn('Fallback copy failed', err);
    }
    document.body.removeChild(textArea);
  }

  async function shareGreeting() {
    const text = formatGreetingText();
    const shareData = {
      title: `Merry Christmas 2026, ${greetingState.recipient}!`,
      text: text,
      url: window.location.href
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        showToast('🌟 Shared successfully!');
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyGreetingToClipboard();
        }
      }
    } else {
      // Fallback: Copy to clipboard and inform user
      copyGreetingToClipboard();
      showToast('📋 Web Share not supported on this device. Greeting copied to clipboard!');
    }
  }

  function resetGreeting() {
    greetingState.sender = 'Your Friend';
    greetingState.recipient = 'Dear Friend';
    greetingState.message = 'Wishing you and your family a wonderful Christmas 2026 filled with love, happiness, peace, and unforgettable joyful memories!';
    greetingState.theme = 'classic-red';

    clearFormToPlaceholders();
    updateLivePreview();
    showToast('🔄 Greeting reset to default!');
  }

  function openPreviewModal() {
    const modal = document.getElementById('modal-greeting-preview');
    const content = document.getElementById('greeting-modal-body');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="greeting-modal-decor">✨ 🎄 ❄️</div>
      <h2 style="color: var(--c-gold-primary); margin-bottom: 1rem; font-size: 1.8rem;">Merry Christmas 2026, ${greetingState.recipient}!</h2>
      <p style="font-size: 1.15rem; line-height: 1.7; color: #f5f9ff; margin-bottom: 1.5rem; font-style: italic;">
        "${greetingState.message}"
      </p>
      <div style="font-weight: 700; color: #ff8a93; font-size: 1.05rem;">
        — With warmest love, ${greetingState.sender}
      </div>
    `;

    modal.classList.add('active');
    if (window.HolidayAudio) window.HolidayAudio.playSparkle();
  }

  function showToast(message) {
    let toast = document.getElementById('festive-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'festive-toast';
      toast.className = 'glass-panel festive-toast-alert';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  window.GreetingGenerator = {
    init: initGreeting,
    getState: () => ({ ...greetingState }),
    showToast: showToast
  };

  document.addEventListener('DOMContentLoaded', initGreeting);
})(window);
