// Stillora website scripts, shared by every page.

// Keeps the copyright year current.
const currentYear = new Date().getFullYear();
document.querySelectorAll('.year').forEach((el) => { el.textContent = currentYear; });

// QR code for this page's own address, so it's right wherever the page is hosted.
// Only on pages with a #qr box; needs qr.js loaded first.
(function () {
  const box = document.getElementById('qr');
  if (!box || !window.toQR) return;
  const url = location.href.split('#')[0];
  const m = window.toQR(url);
  const n = Math.round(Math.sqrt(m.length));
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y * n + x]) d += 'M' + x + ' ' + y + 'h1v1h-1z';
  box.innerHTML = '<svg viewBox="-2 -2 ' + (n + 4) + ' ' + (n + 4) + '" shape-rendering="crispEdges"><path d="' + d + '" fill="#1A1310"/></svg>';
})();
