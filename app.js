/* LIARD · Manual en vivo — comportamiento compartido de todas las pantallas.
   - Íconos lucide inline (I('nombre'))
   - Barra lateral por rol (body[data-role] = engineer | supplier | admin | shared | public)
   - data-href, pestañas, diálogos, menús, filtros, orden, validación, toasts
   - Informa su alto a la galería (postMessage) */
// Dentro de la galería, enfocar o desplazar no debe mover la página de afuera.
if (window.top !== window) {
  const f0 = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function (o) { f0.call(this, Object.assign({}, o, { preventScroll: true })); };
  Element.prototype.scrollIntoView = function () {};
}
// data-autofocus en lugar de autofocus: el autofocus nativo desplaza la galería que contiene la pantalla.
new MutationObserver(() => document.querySelectorAll('[data-autofocus]').forEach(n => { n.removeAttribute('data-autofocus'); n.focus(); })).observe(document.documentElement, { childList: true, subtree: true });
(function () {
  'use strict';

  /* ---------- Íconos ---------- */
  const F = '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>';
  const P = {
    'folder-kanban': '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',
    'cart': '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    'dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
    'sparkles': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
    'card': '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    'lifebuoy': '<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'minus': '<path d="M5 12h14"/>',
    'panel-left': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    'updown': '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
    'chev-d': '<path d="m6 9 6 6 6-6"/>', 'chev-u': '<path d="m18 15-6-6-6 6"/>',
    'chev-r': '<path d="m9 18 6-6-6-6"/>', 'chev-l': '<path d="m15 18-6-6 6-6"/>',
    'arrow-l': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', 'arrow-r': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-ur': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>', 'arrow-dr': '<path d="m7 7 10 10"/><path d="M17 7v10H7"/>',
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'filter': '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    'calendar': '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    'trash': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    'layers': '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    'eye': '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    'refresh': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    'dots-v': '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
    'dots-h': '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    'file': F,
    'file-code': F + '<path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/>',
    'file-sheet': F + '<path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
    'file-text': F + '<path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'user': '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    'user-circle': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/>',
    'building': '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
    'tag': '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    'sliders': '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
    'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'logout': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    'zap': '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    'clipboard': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    'library': '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    'store': '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
    'package': '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="m7.5 4.27 9 5.15"/>',
    'truck': '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    'crown': '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
    'play': '<polygon points="6 3 20 12 6 21 6 3"/>',
    'pause': '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    'scan': '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>',
    'mark': '<path d="M5 3a2 2 0 0 0-2 2"/><path d="M19 3a2 2 0 0 1 2 2"/><path d="M5 21a2 2 0 0 1-2-2"/><path d="M9 3h1"/><path d="M9 21h1"/><path d="M14 3h1"/><path d="M3 9v1"/><path d="M21 9v1"/><path d="M3 14v1"/><path d="m12 12 4 10 1.7-4.3L22 16Z"/>',
    'zoom-in': '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>',
    'zoom-out': '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="8" x2="14" y1="11" y2="11"/>',
    'maximize': '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
    'focus': '<circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>',
    'rotate': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    'table': '<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>',
    'external': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    'help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    'pencil': '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    'pencil-ruler': '<path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"/><path d="m8 6 2-2"/><path d="m18 16 2-2"/><path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'send': '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'unlink': '<path d="m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"/><path d="m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"/><line x1="8" x2="8" y1="2" y2="5"/><line x1="2" x2="5" y1="8" y2="8"/><line x1="16" x2="16" y1="19" y2="22"/><line x1="19" x2="22" y1="16" y2="16"/>',
    'cpu': '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    'activity': '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    'list': '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
    'grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'chart': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    'receipt': '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    'printer': '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'key': '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
    'calc': '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
    'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    'undo': '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
    'redo': '<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/>',
    'save': '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
    'loader': '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    'circle': '<circle cx="12" cy="12" r="10"/>',
    'crop': '<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>',
    'compare': '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><path d="M11 18H8a2 2 0 0 1-2-2V9"/>',
    'message': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'ban': '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    'history': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'wand': '<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/>',
    'gauge': '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    'star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    'columns': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>',
    'qr': '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    'box': '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    'dollar': '<line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    'percent': '<line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    'thumbs-down': '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/>',
    'inbox': '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    'cloud-off': '<path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"/>',
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    'hourglass': '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
  };
  function I(name, cls) {
    if (name === 'google') return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>';
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.circle) + '</svg>';
  }

  /* Marca de liard (front/public/liard-mark.svg y liard-wordmark.svg) */
  const MARK = '<svg viewBox="0 0 109.68 100" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M71.11,0.00 71.68,0.19 71.68,49.48 71.20,49.95 34.99,34.24 34.99,14.87 35.46,14.39 48.82,9.31 51.83,7.81Z M34.42,34.61 34.81,34.81 34.81,99.72 34.52,100.00 0.46,100.00 0.00,99.53 0.18,49.11Z M108.93,34.61 109.68,34.61 109.68,99.72 109.40,100.00 72.15,100.00 71.68,99.34 71.68,50.42 73.47,49.39Z"/></svg>';
  const WORD = '<svg viewBox="0 0 277.82 100" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M1.18,0.30 15.71,0.16 17.33,2.06 17.33,96.62 17.05,97.50 14.83,99.12 2.50,99.12 1.04,98.52 0.00,97.20 0.00,1.76Z M41.12,1.76 45.09,1.92 48.03,3.38 51.11,6.76 51.99,9.69 51.69,14.39 50.51,16.75 48.03,19.23 43.91,21.01 40.68,21.01 36.86,19.53 34.08,17.03 32.32,12.05 32.90,8.23 34.96,4.70 38.62,2.20Z M36.42,31.42 48.61,31.28 49.79,31.86 51.11,33.78 51.11,96.90 50.37,98.24 48.61,99.12 36.28,99.12 34.52,98.24 33.48,96.32 33.48,36.42 34.08,32.90Z M99.26,30.24 103.82,30.10 110.87,30.98 114.39,31.86 121.43,34.80 129.96,40.97 135.68,48.75 138.62,56.09 139.50,61.38 139.80,96.90 138.76,98.52 137.58,99.12 124.96,99.12 122.77,97.50 122.47,93.39 121.73,93.24 118.79,95.59 114.69,97.64 107.64,99.70 96.18,100.00 92.95,99.40 86.19,97.34 78.85,93.24 73.13,88.11 70.20,83.99 66.96,76.94 65.20,68.42 65.78,58.73 68.72,49.63 73.13,42.88 77.67,38.32 81.49,35.68 90.01,31.86Z M99.12,45.67 94.72,46.83 90.90,48.89 86.35,53.15 82.83,60.50 82.83,69.90 85.75,76.65 91.48,82.07 97.64,84.73 107.05,84.73 109.98,83.85 114.39,81.49 119.83,75.77 121.59,72.24 122.77,67.26 122.17,60.20 119.23,53.75 114.39,48.89 107.64,45.95Z M182.67,30.54 193.68,31.28 196.03,31.86 197.34,33.18 197.64,46.11 195.73,47.73 194.27,47.73 188.39,45.95 181.93,45.95 178.41,47.13 174.44,50.51 172.10,56.09 172.10,96.90 171.50,98.08 169.90,99.12 156.09,98.82 154.47,96.62 154.47,59.91 156.23,49.05 160.05,41.70 162.84,38.32 167.24,34.80 170.48,33.04 176.06,31.28Z M271.94,0.00 276.50,0.16 277.52,1.18 277.82,68.42 277.22,98.08 275.62,99.12 262.69,99.12 260.79,97.78 260.49,93.39 259.45,93.24 253.87,96.76 247.71,99.12 243.02,100.00 233.90,100.00 225.69,98.24 218.63,95.00 213.94,91.48 209.40,86.63 204.98,78.71 203.22,72.84 202.64,67.84 203.22,57.56 205.58,50.51 207.62,46.69 210.56,42.58 214.82,38.32 219.51,35.10 223.63,33.04 231.85,30.68 240.38,30.10 248.01,31.28 253.29,33.04 260.05,37.16 260.49,36.72 260.49,1.48 261.81,0.16Z M236.56,45.67 232.14,46.83 228.33,48.89 222.89,54.63 220.85,58.73 219.95,62.55 220.25,69.60 221.43,73.42 224.37,78.11 229.51,82.37 233.32,84.13 237.14,85.01 240.08,85.31 244.78,84.73 250.65,82.37 253.59,80.31 256.97,76.65 259.01,73.12 260.19,69.30 260.19,61.08 257.85,55.21 255.49,51.99 252.41,49.19 245.36,45.95Z"/></svg>';

  /* ---------- Utilidades ---------- */
  const qs = new URLSearchParams(location.search);
  function Q(k, d) { return qs.has(k) ? qs.get(k) : (d === undefined ? null : d); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.from((r || document).querySelectorAll(s)); }
  function money(n, cur) {
    const s = Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (cur === 'USD' ? 'US$ ' : '$ ') + s;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function toast(msg) {
    let box = $('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = I('check-circle') + '<span>' + msg + '</span>';
    box.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }
  function open(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    const f = el.querySelector('[autofocus]');
    if (f) setTimeout(() => f.focus(), 30);
    report();
  }
  function close(el) {
    if (typeof el === 'string') el = document.getElementById(el);
    if (el) el.classList.remove('open');
  }
  function setParam(k, v) {
    const u = new URL(location.href);
    if (v === null || v === undefined || v === '') u.searchParams.delete(k); else u.searchParams.set(k, v);
    history.replaceState(null, '', u.toString());
  }

  /* ---------- Rol y navegación ---------- */
  const role0 = document.body.dataset.role || 'public';
  const isSupplier = role0 === 'supplier' || (role0 === 'shared' && Q('rol') === 'proveedor');
  const SUP = isSupplier ? '&rol=proveedor' : '';
  const ENG_NAV = [
    { title: 'Operación', items: [
      { k: 'proyectos', t: 'Proyectos', i: 'folder-kanban', h: 'd-proyectos.html' },
      { k: 'pedidos', t: 'Pedidos', i: 'cart', h: 'd-pedidos.html' }] },
    { title: 'Organización', items: [
      { k: 'dashboard', t: 'Dashboard', i: 'dashboard', h: 'd-dashboard.html' },
      { k: 'equipo', t: 'Equipo', i: 'users', h: 'd-equipo.html' }] },
    { title: 'Facturación y uso', items: [
      { k: 'consumo', t: 'Consumo de IA', i: 'sparkles', h: 'd-cuenta.html?seccion=consumo-ia' },
      { k: 'plan', t: 'Plan', i: 'card', h: 'd-cuenta.html?seccion=plan' }] },
  ];
  const SUP_NAV = [
    { title: 'Resumen', i: 'dashboard', items: [{ k: 'dashboard', t: 'Dashboard', h: 'd-dashboard.html?rol=proveedor' }] },
    { title: 'Solicitudes', i: 'clipboard', items: [{ k: 'solicitudes', t: 'Solicitudes', h: 'd-prov-solicitudes.html' }] },
    { title: 'Catálogo', i: 'library', items: [
      { k: 'productos', t: 'Productos', h: 'd-prov-productos.html' },
      { k: 'lista', t: 'Lista de precios', h: 'd-prov-lista-precios.html' },
      { k: 'vinculacion', t: 'Vinculación', h: 'd-prov-vinculacion.html' },
      { k: 'consumo', t: 'Consumo de IA', h: 'd-cuenta.html?seccion=consumo-ia&rol=proveedor' }] },
    { title: 'Comercial', i: 'store', items: [
      { k: 'leads', t: 'Leads y facturación', h: 'd-prov-leads.html' },
      { k: 'plan', t: 'Plan', h: 'd-cuenta.html?seccion=plan&rol=proveedor' }] },
    { title: 'Equipo', i: 'users', items: [{ k: 'equipo', t: 'Miembros', h: 'd-equipo.html?rol=proveedor' }] },
  ];
  const ADMIN_TABS = [
    ['administradores', 'Administradores'], ['modelos', 'Modelos'], ['topes', 'Topes'], ['ciclo', 'Ciclo'],
    ['lotes', 'Lotes'], ['alarmas', 'Alarmas'], ['autores', 'Autores'], ['reglas', 'Reglas']];

  function wsState() {
    try { return localStorage.getItem('liard-ws') || 'org'; } catch (e) { return 'org'; }
  }
  function lockup() { return '<span class="lockup">' + MARK + '</span>'; }

  function buildSidebar() {
    const D = window.L || {};
    const me = isSupplier ? (D.supplierUser || {}) : (role0 === 'admin' ? (D.adminUser || D.user || {}) : (D.user || {}));
    const org = isSupplier ? (D.supplierOrg || {}) : (D.org || {});
    const ws = role0 === 'admin' ? 'personal' : wsState();
    const active = document.body.dataset.active || '';
    const wsBtn = ws === 'org'
      ? '<span class="av">' + esc(org.initials || 'TS') + '</span><span class="grow"><span class="t trunc" style="display:block">' + esc(org.name || '') + '</span><span class="s">' + esc(isSupplier ? 'Dueño' : 'Dueña') + '</span></span>'
      : '<span class="av">' + I('user', 'ic-4') + '</span><span class="grow"><span class="t" style="display:block">Espacio personal</span><span class="s">Solo vos</span></span>';
    let body = '';
    if (isSupplier) {
      body = SUP_NAV.map(g => '<div class="sb-sgroup" data-collapsible><div class="sb-shead" data-collapse>' + I(g.i, 'ic-4') + '<span>' + g.title + '</span>' + I('chev-d', 'ic-4 chev') + '</div><div class="sb-sub">' +
        g.items.map(it => '<a class="sb-item' + (it.k === active ? ' on' : '') + '" data-href="' + it.h + '">' + it.t + '</a>').join('') + '</div></div>').join('');
    } else {
      body = ENG_NAV.map(g => '<div class="sb-group"><div class="sb-label">' + g.title + '</div>' +
        g.items.map(it => '<a class="sb-item' + (it.k === active ? ' on' : '') + '" data-href="' + it.h + '">' + I(it.i) + '<span>' + it.t + '</span></a>').join('') + '</div>').join('') +
        '<div class="sb-group"><div class="sb-label">Soporte</div><a class="sb-item" data-open="ayuda">' + I('lifebuoy') + '<span>Ayuda</span><span class="kbd">?</span></a></div>';
    }
    const roleName = isSupplier ? 'Proveedor' : role0 === 'admin' ? 'Admin. de plataforma' : 'Ingeniero';
    return '<aside class="sb" aria-label="Navegación">' +
      '<div class="sb-head"><div class="sb-brand">' + '<a data-href="' + (isSupplier ? 'd-prov-solicitudes.html' : 'd-proyectos.html') + '" class="lockup" aria-label="liard, ir al inicio"><span class="lk-m">' + MARK + '</span><span class="lk-w">' + WORD + '</span></a>' +
      '<button class="sb-fold" aria-label="Plegar la navegación" data-toast="En la app, este botón pliega la barra lateral a solo íconos.">' + I('panel-left', 'ic-5') + '</button></div>' +
      '<button class="ws" data-menu="m-ws" aria-label="Cambiar de espacio">' + wsBtn + I('updown', 'ic-4') + '</button>' +
      (isSupplier ? '' : '<button class="btn-new" data-open="nuevo-proyecto">' + I('plus', 'ic-4') + 'Nuevo proyecto</button>') +
      '</div><nav class="sb-body">' + body + '</nav>' +
      '<div class="sb-foot"><div class="acct" data-menu="m-acct" role="button" aria-label="Abrir el menú de la cuenta"><span class="av">' + esc(me.initials || 'MS') + '</span><span class="grow"><span class="n trunc" style="display:block">' + esc(me.name || '') + '</span><span class="r">' + roleName + '</span></span>' + I('updown', 'ic-4') + '</div></div>' +
      '</aside>';
  }

  function sharedOverlays() {
    const D = window.L || {};
    const org = isSupplier ? (D.supplierOrg || {}) : (D.org || {});
    const ws = role0 === 'admin' ? 'personal' : wsState();
    const tours = (D.tours || []).map(t => '<div class="list-row" style="padding:12px 4px"><span class="icon-tile sm">' + I(t.i || 'compass') + '</span><span class="grow"><span class="b" style="display:block">' + t.t + '</span><span class="xs muted">' + t.d + '</span></span><button class="btn btn-outline btn-sm" data-toast="Tour «' + t.t + '»: en la app se resalta cada parte de la pantalla, paso a paso.">Ver tour</button></div>').join('');
    return '' +
      '<div class="menu" id="m-ws"><div class="mh">Tus espacios</div>' +
      '<div class="mi" data-ws="personal">' + I('user') + '<span class="grow">Espacio personal</span>' + (ws === 'personal' ? I('check') : '') + '</div>' +
      '<div class="mi" data-ws="org">' + I('building') + '<span class="grow">' + esc(org.name || '') + '</span>' + (ws === 'org' ? I('check') : '') + '</div>' +
      '<div class="ms"></div><div class="mi" data-open="crear-org">' + I('plus') + 'Crear organización</div></div>' +
      '<div class="menu" id="m-acct">' +
      '<div class="mi" data-href="d-cuenta.html?seccion=perfil' + SUP + '">' + I('user-circle') + 'Mi perfil</div>' +
      '<div class="mi" data-href="d-cuenta.html?seccion=notificaciones' + SUP + '">' + I('bell') + 'Notificaciones</div>' +
      '<div class="mi" data-href="d-cuenta.html?seccion=seguridad' + SUP + '">' + I('settings') + 'Seguridad</div>' +
      (isSupplier ? '' : '<div class="ms"></div><div class="mi" data-href="d-admin-modelos.html">' + I('shield') + 'Administración de plataforma</div>') +
      '<div class="ms"></div><div class="mi danger" data-href="d-login.html">' + I('logout') + 'Cerrar sesión</div></div>' +
      /* Nuevo proyecto */
      '<div class="modal" id="nuevo-proyecto"><form class="dialog" data-validate data-success-href="d-proyecto.html?estado=nuevo"><button type="button" class="x" data-close aria-label="Cerrar">' + I('x', 'ic-4') + '</button>' +
      '<div class="dialog-h"><h2>Nuevo Proyecto</h2><p>Una obra agrupa la tabla de referencia, los planos y su BOM.</p></div>' +
      '<div class="dialog-b"><div class="field"><label for="np-nombre">Nombre de la obra</label><input class="input" id="np-nombre" name="nombre" required autofocus placeholder="Ej.: Edificio Central Torre A"><span class="err-msg">Escribí el nombre de la obra.</span></div>' +
      '<div class="field"><label for="np-desc">Descripción <span class="muted">(opcional)</span></label><textarea class="textarea" id="np-desc" placeholder="Tableros, cliente, lo que te sirva para reconocerla"></textarea></div></div>' +
      '<div class="dialog-f"><button type="button" class="btn btn-outline" data-close>Cancelar</button><button class="btn btn-cta">Crear Proyecto</button></div></form></div>' +
      /* Crear organización */
      '<div class="modal" id="crear-org"><form class="dialog" data-validate data-success-toast="Organización creada. Quedaste como Dueño."><button type="button" class="x" data-close aria-label="Cerrar">' + I('x', 'ic-4') + '</button>' +
      '<div class="dialog-h"><h2>Crear organización</h2><p>Un espacio compartido para tu empresa. Una cuenta puede pertenecer a una sola organización.</p></div>' +
      '<div class="dialog-b"><div class="field"><label for="co-n">Nombre de la empresa</label><input class="input" id="co-n" required placeholder="Ej.: Tableros del Sur SA"><span class="err-msg">Escribí el nombre.</span></div>' +
      '<label class="check"><input type="checkbox" checked> Llevar mis ' + (isSupplier ? 'productos del catálogo' : 'proyectos personales') + ' a la organización</label>' +
      '<div class="note info">' + I('info') + '<span>Quedás como <b>Dueño</b>: podés invitar gente, crear roles y configurar la seguridad del equipo.</span></div></div>' +
      '<div class="dialog-f"><button type="button" class="btn btn-outline" data-close>Cancelar</button><button class="btn btn-cta">Crear organización</button></div></form></div>' +
      /* Ayuda */
      '<div class="sheet" id="ayuda"><div class="sheet-h"><div><div class="b lg">Ayuda</div><div class="xs muted">Atajo: tecla <kbd>?</kbd></div></div><button class="btn btn-ghost btn-icon" data-close aria-label="Cerrar">' + I('x', 'ic-4') + '</button></div>' +
      '<div class="sheet-b"><div class="card pad" style="box-shadow:none"><div class="b">Recorrido guiado</div><p class="xs muted mt-4">Te acompaña desde subir el primer plano hasta emitir el pedido.</p>' +
      '<button class="btn btn-cta btn-sm mt-12" data-href="d-proyecto.html">' + I('compass') + 'Guiame</button></div>' +
      '<div class="b mt-8">Tours de cada pantalla</div><div>' + tours + '</div>' +
      '<div class="card pad" style="box-shadow:none"><div class="b">Proyecto de ejemplo</div><p class="xs muted mt-4">Un proyecto ya procesado para practicar. Es de solo lectura.</p><button class="btn btn-outline btn-sm mt-12" data-href="d-proyecto.html?ejemplo=1">Abrir proyecto de ejemplo</button></div></div></div>' +
      /* Asistente */
      '<div class="chat float" id="asistente"><div class="chat-h">' + I('zap', 'ic-5') + '<div class="grow"><div class="b">Asistente de liard</div><div class="xs" style="opacity:.85">Planos, BOM, cotización y pedidos</div></div><button class="btn btn-ghost btn-icon sm" style="color:#fff" data-close aria-label="Cerrar">' + I('x', 'ic-4') + '</button></div>' +
      '<div class="chat-b" id="chat-b"><div class="msg bot">¡Hola! ¿En qué te ayudo? Te guío con planos, BOM, cotización y pedidos.</div></div>' +
      '<form class="chat-f" id="chat-f"><input class="input sm grow" placeholder="Escribí tu pregunta…" aria-label="Pregunta"><button class="btn btn-primary btn-icon" aria-label="Enviar">' + I('send', 'ic-4') + '</button></form></div>' +
      '<button class="fab" data-open="asistente" aria-label="Abrir el asistente">' + I('zap') + '</button>';
  }

  function buildShell() {
    if (role0 === 'public') return;
    const page = document.getElementById('page');
    if (!page) return;
    if (role0 === 'admin') {
      const a = document.body.dataset.admin || '';
      const hdr = document.createElement('div');
      hdr.innerHTML = '<header class="ph"><h1>Administración de plataforma</h1><p>Lo que solo ve el equipo de LIARD. Cada acción queda registrada con quién la hizo.</p></header>' +
        '<nav class="ltabs mt-16" aria-label="Secciones de administración">' + ADMIN_TABS.map(([k, t]) => '<a class="' + (k === a ? 'on' : '') + '" data-href="d-admin-' + k + '.html">' + t + '</a>').join('') + '</nav>';
      page.prepend(hdr);
      page.classList.add('medium');
    }
    const shell = document.createElement('div');
    shell.className = 'shell';
    shell.innerHTML = buildSidebar() + '<main class="main" id="contenido"></main>';
    page.parentNode.insertBefore(shell, page);
    shell.querySelector('.main').appendChild(page);
    const ov = document.createElement('div');
    ov.innerHTML = sharedOverlays();
    while (ov.firstChild) document.body.appendChild(ov.firstChild);
  }

  /* ---------- Comportamiento (delegado) ---------- */
  function positionMenu(menu, trigger) {
    const r = trigger.getBoundingClientRect();
    menu.classList.add('open');
    const mw = menu.offsetWidth, mh = menu.offsetHeight;
    let left = r.left + window.scrollX;
    if (menu.dataset.align === 'end' || left + mw > window.innerWidth - 8) left = r.right + window.scrollX - mw;
    let top = r.bottom + window.scrollY + 6;
    if (r.bottom + mh + 8 > window.innerHeight && r.top - mh - 6 > 0) top = r.top + window.scrollY - mh - 6;
    menu.style.left = Math.max(8, left) + 'px';
    menu.style.top = top + 'px';
    if (trigger.closest('.sb')) { menu.style.position = 'fixed'; menu.style.left = Math.max(8, r.left) + 'px'; menu.style.top = (r.bottom + mh + 8 > window.innerHeight ? r.top - mh - 6 : r.bottom + 6) + 'px'; menu.style.minWidth = r.width + 'px'; }
  }

  document.addEventListener('click', function (e) {
    const t = e.target;
    // cerrar menús abiertos al hacer clic fuera
    const menuTrig = t.closest('[data-menu]');
    $$('.menu.open').forEach(m => { if (!m.contains(t) && (!menuTrig || menuTrig.dataset.menu !== m.id)) m.classList.remove('open'); });
    if (menuTrig) {
      e.preventDefault();
      const m = document.getElementById(menuTrig.dataset.menu);
      if (m) { if (m.classList.contains('open')) m.classList.remove('open'); else positionMenu(m, menuTrig); }
      return;
    }
    const ws = t.closest('[data-ws]');
    if (ws) {
      try { localStorage.setItem('liard-ws', ws.dataset.ws); } catch (err) { /* sin almacenamiento */ }
      location.reload();
      return;
    }
    const op = t.closest('[data-open]');
    if (op) { e.preventDefault(); open(op.dataset.open); if (op.closest('.menu')) op.closest('.menu').classList.remove('open'); return; }
    const cl = t.closest('[data-close]');
    if (cl) { e.preventDefault(); const target = cl.dataset.close ? document.getElementById(cl.dataset.close) : cl.closest('.modal, .sheet, .chat'); close(target); return; }
    if (t.classList && t.classList.contains('modal')) { close(t); return; }
    const tab = t.closest('[data-tab]');
    if (tab) {
      const box = tab.closest('[data-tabs]');
      if (box) {
        const g = box.dataset.tabs;
        $$('[data-tab]', box).forEach(b => b.classList.toggle('on', b === tab));
        $$('[data-pane^="' + g + ':"]').forEach(p => { p.hidden = p.dataset.pane !== g + ':' + tab.dataset.tab; });
        if (box.dataset.tabsParam) setParam(box.dataset.tabsParam, tab.dataset.tab);
        box.dispatchEvent(new CustomEvent('tab', { detail: tab.dataset.tab, bubbles: true }));
        report();
        return;
      }
    }
    const ch = t.closest('[data-choice] > [data-v]');
    if (ch) {
      const box = ch.parentElement;
      if (box.dataset.choice === 'multi') ch.classList.toggle('on');
      else $$(':scope > [data-v]', box).forEach(b => b.classList.toggle('on', b === ch));
      box.dispatchEvent(new CustomEvent('choice', { detail: ch.dataset.v, bubbles: true }));
    }
    const sw = t.closest('.switch');
    if (sw) { sw.classList.toggle('on'); sw.setAttribute('aria-checked', sw.classList.contains('on')); sw.dispatchEvent(new Event('change', { bubbles: true })); }
    const st = t.closest('[data-step]');
    if (st) {
      const box = st.closest('.stepper-num'); const inp = box && box.querySelector('input');
      if (inp) { const min = inp.min !== '' ? +inp.min : 0; inp.value = Math.max(min, (+inp.value || 0) + (+st.dataset.step)); inp.dispatchEvent(new Event('input', { bubbles: true })); }
    }
    const col = t.closest('[data-collapse]');
    if (col) { const c = col.closest('[data-collapsible]'); if (c) { c.classList.toggle('closed'); report(); } }
    const th = t.closest('th[data-sort]');
    if (th) sortTable(th);
    const fc = t.closest('[data-filter-for] > [data-v]');
    if (fc) { const box = fc.parentElement; $$(':scope > [data-v]', box).forEach(b => b.classList.toggle('on', b === fc)); applyFilter(box.dataset.filterFor); }
    const ts = t.closest('[data-toast]');
    if (ts) { toast(ts.dataset.toast); }
    const hr = t.closest('[data-href]');
    if (hr && !t.closest('input, select, textarea, label') ) { e.preventDefault(); location.href = hr.dataset.href; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { $$('.modal.open, .sheet.open, .chat.open, .menu.open').forEach(m => m.classList.remove('open')); }
    if (e.key === '?' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && document.getElementById('ayuda')) open('ayuda');
  });

  /* Filtro por texto y por estado */
  const filterText = {};
  document.addEventListener('input', function (e) {
    const t = e.target;
    if (t.dataset && t.dataset.filter) { filterText[t.dataset.filter] = t.value.toLowerCase(); applyFilter(t.dataset.filter); }
    if (t.dataset && t.dataset.pw !== undefined) pwRules(t);
    const f = t.closest && t.closest('.field.invalid'); if (f) f.classList.remove('invalid');
  });
  function applyFilter(id) {
    const tbl = document.getElementById(id); if (!tbl) return;
    const txt = filterText[id] || '';
    const chip = $('[data-filter-for="' + id + '"] > .on');
    const st = chip ? chip.dataset.v : 'all';
    let shown = 0;
    $$('[data-row]', tbl).concat($$('tbody tr', tbl).filter(r => !r.hasAttribute('data-row') && !r.classList.contains('empty-row'))).forEach(r => {
      const okT = !txt || r.textContent.toLowerCase().includes(txt);
      const okS = st === 'all' || (r.dataset.status || '').split(' ').includes(st);
      r.hidden = !(okT && okS); if (!r.hidden) shown++;
    });
    const em = $('[data-empty-for="' + id + '"]'); if (em) em.hidden = shown > 0;
    report();
  }
  function sortTable(th) {
    const tbl = th.closest('table'); const tb = tbl.tBodies[0]; const idx = Array.from(th.parentNode.children).indexOf(th);
    const dir = th.classList.contains('asc') ? 'desc' : 'asc';
    $$('th', tbl).forEach(x => x.classList.remove('asc', 'desc')); th.classList.add(dir);
    const val = r => { const c = r.children[idx]; const s = (c && (c.dataset.v || c.textContent) || '').trim(); const n = parseFloat(s.replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(n) || /[a-zA-Záéíóú]{3}/.test(s.replace(/US\$|\$/g, '')) ? s.toLowerCase() : n; };
    const rows = Array.from(tb.rows).sort((a, b) => { const x = val(a), y = val(b); return (x > y ? 1 : x < y ? -1 : 0) * (dir === 'asc' ? 1 : -1); });
    rows.forEach(r => tb.appendChild(r));
  }

  /* Contraseña */
  function pwRules(inp) {
    const v = inp.value; const box = document.querySelector(inp.dataset.pw || '[data-pw-rules]'); if (!box) return;
    const rules = { len: v.length >= 8, upper: /[A-ZÁÉÍÓÚÑ]/.test(v), num: /\d/.test(v) };
    $$('[data-rule]', box).forEach(s => s.classList.toggle('ok', !!rules[s.dataset.rule]));
  }

  /* Validación de formularios */
  document.addEventListener('submit', function (e) {
    const f = e.target;
    if (f.id === 'chat-f') { e.preventDefault(); chat(f); return; }
    if (!f.hasAttribute('data-validate')) return;
    e.preventDefault();
    let ok = true;
    $$('input, select, textarea', f).forEach(inp => {
      const field = inp.closest('.field'); if (!field || inp.disabled || inp.closest('[hidden]')) return;
      let bad = false; const v = (inp.value || '').trim();
      if (inp.required && !v && inp.type !== 'checkbox') bad = true;
      if (inp.type === 'checkbox' && inp.required && !inp.checked) bad = true;
      if (!bad && v && inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) bad = true;
      if (!bad && v && inp.minLength > 0 && v.length < inp.minLength) bad = true;
      if (!bad && v && inp.dataset.pw !== undefined && !(v.length >= 8 && /[A-Z]/.test(v) && /\d/.test(v))) bad = true;
      if (!bad && inp.dataset.match) { const o = $(inp.dataset.match); if (o && o.value !== inp.value) bad = true; }
      if (!bad && v && inp.pattern && !new RegExp('^(?:' + inp.pattern + ')$').test(v)) bad = true;
      if (!bad && inp.type === 'number' && v && ((inp.min !== '' && +v < +inp.min) || (inp.max !== '' && +v > +inp.max))) bad = true;
      field.classList.toggle('invalid', bad); if (bad) ok = false;
    });
    if (!ok) { const first = $('.field.invalid input, .field.invalid select, .field.invalid textarea', f); if (first) first.focus(); report(); return; }
    f.dispatchEvent(new CustomEvent('valid', { bubbles: true }));
    if (f.dataset.successToast) toast(f.dataset.successToast);
    if (f.dataset.successOpen) open(f.dataset.successOpen);
    const m = f.closest('.modal'); if (m && !f.dataset.keepOpen) close(m);
    if (f.dataset.successHref) setTimeout(() => { location.href = f.dataset.successHref; }, f.dataset.successToast ? 700 : 0);
  });

  /* Asistente: respuestas de ejemplo */
  function chat(f) {
    const inp = f.querySelector('input'); const q = inp.value.trim(); if (!q) return;
    const b = document.getElementById('chat-b');
    b.insertAdjacentHTML('beforeend', '<div class="msg me">' + esc(q) + '</div>');
    inp.value = '';
    const l = q.toLowerCase();
    let a = 'En esta demo respondo con ejemplos. En la app real, el asistente mira la pantalla en la que estás y te contesta sobre tu proyecto.';
    if (/plano|proces|error/.test(l)) a = 'Para procesar, abrí el proyecto y tocá «Procesar planos». Si un plano queda en Error, leé el motivo y tocá «Reintentar»; si es muy grande, dividilo en tableros.';
    else if (/bom|material|lista/.test(l)) a = 'El BOM se completa en «Armado del BOM»: corregí las líneas con aviso, elegí la marca y guardá. Después tocá «Solicitar cotización».';
    else if (/cotiz|proveedor|precio/.test(l)) a = 'En la matriz de cotización cada columna es un proveedor. Probá «Más barato por línea» y después cambiá a mano lo que quieras.';
    else if (/pedido|orden/.test(l)) a = 'En «Pedidos» ves lo que respondieron los proveedores. En «Te toca a vos» están las ofertas que esperan tu decisión.';
    setTimeout(() => { b.insertAdjacentHTML('beforeend', '<div class="msg bot">' + a + '</div>'); b.scrollTop = b.scrollHeight; }, 450);
  }


  /* Etapas del proyecto (Edificio Central Torre A) para las pantallas de cotización, pedido y presupuesto */
  function flow(cur, foot) {
    const s = [['done', 'Planos', '5 planos procesados'], ['done', 'Revisión', '5 planos revisados'], ['warn', 'Armado del BOM', '2 líneas sin completar'],
      ['soft', 'Cotización', 'Falta elegir proveedores'], ['wait', 'Pedido', '1 enviado, esperando respuesta'], ['wait', 'Presupuesto', '5 ofertas pendientes']];
    const hrefs = ['d-proyecto.html', 'd-proyecto.html', 'd-armado.html', 'd-cotizacion.html', 'd-pedidos.html', 'd-presupuesto.html'];
    const ic = (st, i) => st === 'done' ? I('check') : st === 'warn' || st === 'soft' ? I('alert') : st === 'wait' ? I('clock') : (i + 1);
    return '<section class="flow"><div class="flow-steps" role="list" aria-label="Pasos de la obra">' + s.map((x, i) =>
      '<div class="flow-step ' + x[0] + (i === cur ? ' cur' : '') + '" role="listitem" data-href="' + hrefs[i] + '"><div class="fs-row"><span class="fs-ic">' + ic(x[0], i) + '</span><div style="min-width:0"><div class="fs-t trunc">' + x[1] + '</div><div class="fs-s trunc">' + x[2] + '</div></div></div></div>').join('') +
      '</div><div class="flow-foot"><span>2 de 6 listos</span>' + (foot || '') + '</div></section>';
  }
  function icons(root) { $$('[data-i]', root).forEach(n => { n.outerHTML = I(n.dataset.i); }); }

  /* ---------- Alto para la galería ---------- */
  let lastH = 0;
  function report() {
    requestAnimationFrame(() => {
      const h = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      if (Math.abs(h - lastH) > 2 && window.parent !== window) { lastH = h; window.parent.postMessage({ liardH: h }, '*'); }
    });
  }

  /* ---------- Arranque ---------- */
  function init() {
    buildShell();
    // pestañas iniciales (desde la URL si corresponde)
    $$('[data-tabs]').forEach(box => {
      const g = box.dataset.tabs; const p = box.dataset.tabsParam;
      let cur = p && Q(p);
      const btns = $$('[data-tab]', box);
      if (!cur || !btns.some(b => b.dataset.tab === cur)) { const on = btns.find(b => b.classList.contains('on')) || btns[0]; cur = on && on.dataset.tab; }
      btns.forEach(b => b.classList.toggle('on', b.dataset.tab === cur));
      $$('[data-pane^="' + g + ':"]').forEach(pn => { pn.hidden = pn.dataset.pane !== g + ':' + cur; });
    });
    if (Q('dialogo')) open(Q('dialogo'));
    if (Q('menu')) { const trig = $('[data-menu="' + Q('menu') + '"]'); const m = document.getElementById(Q('menu')); if (trig && m) positionMenu(m, trig); }
    report();
    window.addEventListener('load', report);
    window.addEventListener('resize', report);
    if (window.ResizeObserver) new ResizeObserver(report).observe(document.body);
  }

  window.App = { flow, icons, I, Q, $, $$, money, esc, toast, open, close, setParam, report, MARK, WORD, isSupplier, SUP };
  window.I = I; window.Q = Q; window.money = money; window.toast = toast;
  document.addEventListener('DOMContentLoaded', init);
})();
