/**
 * Production Security Shield
 * Anti-inspection & anti-debugging protections.
 * Only activates in production builds.
 */

const IS_PROD = import.meta.env.PROD;

/**
 * Block common inspect keyboard shortcuts
 */
function blockInspectShortcuts() {
  document.addEventListener('keydown', (e) => {
    // F12
    if (e.key === 'F12') {
      e.preventDefault();
      return false;
    }
    // Ctrl+Shift+I (DevTools)
    if (e.ctrlKey && e.shiftKey && e.key === 'I') {
      e.preventDefault();
      return false;
    }
    // Ctrl+Shift+C (Element picker)
    if (e.ctrlKey && e.shiftKey && e.key === 'C') {
      e.preventDefault();
      return false;
    }
    // Ctrl+Shift+J (Console)
    if (e.ctrlKey && e.shiftKey && e.key === 'J') {
      e.preventDefault();
      return false;
    }
    // Ctrl+U (View source)
    if (e.ctrlKey && e.key === 'u') {
      e.preventDefault();
      return false;
    }
  }, true);
}

/**
 * Disable right-click context menu
 */
function disableContextMenu() {
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
  });
}

/**
 * Detect DevTools opening via window size differential
 * Shows a warning overlay when DevTools are detected
 */
function detectDevTools() {
  let overlay = null;

  function createOverlay() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.id = 'devtools-warning';
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 999999;
      background: rgba(6, 8, 15, 0.97);
      display: flex; align-items: center; justify-content: center;
      flex-direction: column; gap: 16px;
      font-family: 'Inter', system-ui, sans-serif;
      color: #e2e8f0; text-align: center; padding: 2rem;
    `;
    overlay.innerHTML = `
      <div style="font-size: 3rem;">🛡️</div>
      <h2 style="font-size: 1.5rem; font-weight: 700; color: #38bdf8;">
        Protected Content
      </h2>
      <p style="font-size: 0.9rem; color: #94a3b8; max-width: 400px; line-height: 1.6;">
        Developer tools are not permitted on this site.
        Please close DevTools to continue browsing.
      </p>
    `;
    document.body.appendChild(overlay);
  }

  function removeOverlay() {
    if (overlay) {
      overlay.remove();
      overlay = null;
    }
  }

  // Check using window outer/inner dimensions
  function check() {
    const threshold = 160;
    const widthDiff = window.outerWidth - window.innerWidth;
    const heightDiff = window.outerHeight - window.innerHeight;

    if (widthDiff > threshold || heightDiff > threshold) {
      createOverlay();
    } else {
      removeOverlay();
    }
  }

  setInterval(check, 1000);
  window.addEventListener('resize', check);
}

/**
 * Prevent text selection on sensitive areas
 */
function preventTextSelection() {
  const style = document.createElement('style');
  style.textContent = `
    .no-select, [data-protected] {
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      user-select: none;
    }
  `;
  document.head.appendChild(style);
}

/**
 * Disable drag on images to prevent easy downloading
 */
function preventImageDrag() {
  document.addEventListener('dragstart', (e) => {
    if (e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });
}

/**
 * Initialize all production security measures
 */
export function initShield() {
  // Only activate in production
  if (!IS_PROD) return;

  blockInspectShortcuts();
  disableContextMenu();
  detectDevTools();
  preventTextSelection();
  preventImageDrag();
}
