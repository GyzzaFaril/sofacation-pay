/**
 * Sofacation Pay - Official Script
 * 
 * Lightweight interactions:
 * - Dynamic copyright year
 * - Native copy-link handler with toast feedback
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic copyright year
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. Copy Link Button Handler
  const copyBtn = document.getElementById('btn-copy-link');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimeout = null;

  function showToast(message, duration = 3000) {
    if (!toast) return;
    if (toastMessage) {
      toastMessage.textContent = message;
    }
    toast.classList.add('show');

    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }

    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const urlToCopy = window.location.origin + window.location.pathname;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(urlToCopy);
          showToast('Tautan portal berhasil disalin');
        } else {
          // Fallback for older browsers or non-secure context
          const tempInput = document.createElement('input');
          tempInput.value = urlToCopy;
          tempInput.style.position = 'fixed';
          tempInput.style.left = '-9999px';
          document.body.appendChild(tempInput);
          tempInput.focus();
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
          showToast('Tautan portal berhasil disalin');
        }
      } catch (err) {
        showToast('Gagal menyalin tautan');
      }
    });
  }
});
