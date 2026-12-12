// Project Topper — Android, Mobile Web & Full-Offline APK Optimization Layer
(function(){
'use strict';

const isCapacitor = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
const isAndroidUA = /Android/i.test(navigator.userAgent);
const isMobileScreen = () => window.matchMedia && window.matchMedia('(max-width: 820px)').matches;
const useCanvasPdfViewer = () => isCapacitor || isAndroidUA || (location.protocol !== 'file:' && isMobileScreen());

// Ensure viewport-fit=cover & theme-color meta tags exist
(function patchHeadMeta(){
  let vp = document.querySelector('meta[name=viewport]');
  if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1, viewport-fit=cover');
  if (!document.querySelector('meta[name=theme-color]')) {
    const tc = document.createElement('meta');
    tc.name = 'theme-color';
    tc.content = '#FFCC00';
    document.head.appendChild(tc);
  }
  if (!document.querySelector('link[rel=manifest]')) {
    const mf = document.createElement('link');
    mf.rel = 'manifest';
    mf.href = 'manifest.json';
    document.head.appendChild(mf);
  }
  if (!document.querySelector('link[rel=icon]')) {
    const ic = document.createElement('link');
    ic.rel = 'icon';
    ic.type = 'image/png';
    ic.href = 'icon-192.png';
    document.head.appendChild(ic);
  }
})();

// --- 1. Offline PDF.js Canvas Renderer (Solves blank PDF iframes on Android WebView) ---
let pdfJsPromise = null;
function loadPdfJs(){
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (pdfJsPromise) return pdfJsPromise;
  pdfJsPromise = new Promise((resolve, reject) => {
    const sc = document.createElement('script');
    sc.src = 'vendor/pdfjs/pdf.min.js';
    sc.onload = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdfjs/pdf.worker.min.js';
        resolve(window.pdfjsLib);
      } else {
        reject(new Error('PDF.js failed to initialize'));
      }
    };
    sc.onerror = () => reject(new Error('Could not load local PDF engine'));
    document.head.appendChild(sc);
  });
  return pdfJsPromise;
}

async function renderPdfToContainer(container, pdfUrl, titleText){
  container.innerHTML =
    '<div class="m-pdf-viewer">' +
      '<div class="m-pdf-ctrl">' +
        '<span class="m-pdf-status">Loading PDF…</span>' +
        '<div class="m-pdf-zoom">' +
          '<button type="button" class="soft" data-z="-">−</button>' +
          '<span class="m-pdf-zval">100%</span>' +
          '<button type="button" class="soft" data-z="+">+</button>' +
          '<button type="button" class="soft" data-z="fit">Fit</button>' +
        '</div>' +
      '</div>' +
      '<div class="m-pdf-pages"></div>' +
    '</div>';

  const statusEl = container.querySelector('.m-pdf-status');
  const pagesEl = container.querySelector('.m-pdf-pages');
  const zValEl = container.querySelector('.m-pdf-zval');
  let zoomMult = 1.0;
  let pdfDoc = null;
  let rendering = false;

  async function drawAll(){
    if (!pdfDoc || rendering) return;
    rendering = true;
    pagesEl.innerHTML = '';
    const dpr = Math.min(window.devicePixelRatio || 1, 2.2);
    const availW = Math.max(260, (pagesEl.clientWidth || window.innerWidth - 36) - 16);

    for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
      const page = await pdfDoc.getPage(pageNum);
      const baseVp = page.getViewport({ scale: 1 });
      const fitScale = availW / baseVp.width;
      const scale = fitScale * zoomMult;
      const vp = page.getViewport({ scale });

      const wrap = document.createElement('div');
      wrap.className = 'm-pdf-page';
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(vp.width * dpr);
      canvas.height = Math.floor(vp.height * dpr);
      canvas.style.width = Math.floor(vp.width) + 'px';
      canvas.style.height = Math.floor(vp.height) + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const badge = document.createElement('div');
      badge.className = 'm-pdf-pnum';
      badge.textContent = 'Page ' + pageNum + ' / ' + pdfDoc.numPages;

      wrap.appendChild(canvas);
      wrap.appendChild(badge);
      pagesEl.appendChild(wrap);

      await page.render({ canvasContext: ctx, viewport: vp }).promise;
    }
    statusEl.textContent = (titleText ? titleText + ' · ' : '') + pdfDoc.numPages + (pdfDoc.numPages === 1 ? ' page' : ' pages');
    zValEl.textContent = Math.round(zoomMult * 100) + '%';
    rendering = false;
  }

  container.querySelectorAll('.m-pdf-zoom button').forEach(btn => {
    btn.onclick = () => {
      const z = btn.dataset.z;
      if (z === '+') zoomMult = Math.min(2.2, +(zoomMult + 0.2).toFixed(2));
      else if (z === '-') zoomMult = Math.max(0.6, +(zoomMult - 0.2).toFixed(2));
      else zoomMult = 1.0;
      drawAll();
    };
  });

  try {
    const pdfjs = await loadPdfJs();
    const cleanUrl = pdfUrl.split('?')[0];
    pdfDoc = await pdfjs.getDocument(cleanUrl).promise;
    await drawAll();
  } catch (err) {
    statusEl.textContent = 'Offline PDF preview unavailable';
    pagesEl.innerHTML =
      '<div style="padding:18px;text-align:center">' +
        '<p class="muted">' + esc(err.message || 'Could not preview PDF inline.') + '</p>' +
        '<a class="btn green" href="' + esc(pdfUrl) + '" target="_blank" rel="noopener">Open / Download PDF</a>' +
      '</div>';
  }
}
window.ptRenderPdfOffline = renderPdfToContainer;

// Upgrade any local PDF <iframe> on Android/APK into offline PDF.js canvas viewer
function upgradePdfIframes(){
  if (!useCanvasPdfViewer()) return;
  document.querySelectorAll('#content iframe').forEach(frame => {
    const src = frame.getAttribute('src') || '';
    if (!/\.pdf(\?.*)?$/i.test(src) || frame.dataset.pdfUpgraded) return;
    frame.dataset.pdfUpgraded = '1';
    const box = document.createElement('div');
    box.className = 'm-pdf-host';
    frame.replaceWith(box);
    renderPdfToContainer(box, src, frame.title || 'Study PDF');
  });
}

// Standalone Offline PDF Modal (for Textbooks/*.pdf and *-solutions.pdf links on Android!)
function openOfflinePdfModal(href, title){
  let dlg = document.getElementById('m-pdf-modal');
  if (!dlg) {
    dlg = document.createElement('dialog');
    dlg.id = 'm-pdf-modal';
    dlg.className = 'm-pdf-dialog';
    document.body.appendChild(dlg);
  }
  dlg.innerHTML =
    '<div class="m-pdf-dlg-head">' +
      '<b>' + esc(title || 'Offline PDF Reader') + '</b>' +
      '<div class="actions" style="margin:0">' +
        '<a class="btn green" href="' + esc(href) + '" download>⬇ Save</a>' +
        '<button type="button" class="soft" onclick="document.getElementById(\'m-pdf-modal\').close()">✕ Close</button>' +
      '</div>' +
    '</div>' +
    '<div id="m-pdf-dlg-body" class="m-pdf-dlg-body"></div>';
  dlg.showModal();
  renderPdfToContainer(document.getElementById('m-pdf-dlg-body'), href, title);
}
window.openOfflinePdfModal = openOfflinePdfModal;

// Intercept clicks on local PDF links (Textbooks & Solutions PDFs) inside Android APK
document.addEventListener('click', e => {
  if (!useCanvasPdfViewer()) return;
  const a = e.target.closest('a[href]');
  if (!a || a.hasAttribute('download')) return;
  const href = a.getAttribute('href') || '';
  if (/^(Study PDFs|Textbooks)\/.*\.pdf(\?.*)?$/i.test(href)) {
    e.preventDefault();
    openOfflinePdfModal(href, a.textContent.trim() || 'Offline PDF');
  }
});

// Hook into render() so every newly rendered page upgrades PDF iframes & syncs bottom nav
const renderBeforeMobile = render;
render = function(h){
  renderBeforeMobile(h);
  upgradePdfIframes();
  syncBottomNav();
  // Wrap any wide tables so phones never scroll horizontally
  document.querySelectorAll('#content table').forEach(tbl => {
    if (!tbl.parentElement?.classList.contains('m-tbl-wrap')) {
      const w = document.createElement('div');
      w.className = 'm-tbl-wrap';
      tbl.parentNode.insertBefore(w, tbl);
      w.appendChild(tbl);
    }
  });
};

// --- 2. Native Android Bottom Navigation Bar ---
function buildBottomNav(){
  if (document.getElementById('m-bottom-nav')) return;
  const bar = document.createElement('nav');
  bar.id = 'm-bottom-nav';
  bar.setAttribute('aria-label', 'Mobile navigation');
  bar.innerHTML =
    '<button type="button" data-tab="home" onclick="show(\'home\')"><span>🏠</span><small>Home</small></button>' +
    '<button type="button" data-tab="sp-smart" onclick="show(\'sp-smart\')"><span>📚</span><small>Smart</small></button>' +
    '<button type="button" data-tab="tests" onclick="show(\'tests\')"><span>📝</span><small>Tests</small></button>' +
    '<button type="button" data-tab="flash" onclick="show(\'flash\')"><span>🃏</span><small>Cards</small></button>' +
    '<button type="button" data-tab="menu" onclick="menu(true)"><span>☰</span><small>More</small></button>';
  document.body.appendChild(bar);
  syncBottomNav();
}

function syncBottomNav(){
  const bar = document.getElementById('m-bottom-nav');
  if (!bar) return;
  bar.querySelectorAll('button').forEach(b => {
    const tab = b.dataset.tab;
    const isAct =
      (tab === 'home' && ['home', 'chapters', 'subject', 'chapter', 'whole-chapter', 'resource'].includes(current)) ||
      (tab === 'tests' && ['tests', 'exam', 'examresult'].includes(current)) ||
      (tab === current);
    b.classList.toggle('active', isAct);
  });
}

// --- 3. Capacitor Native Status Bar + Hardware Back Button ---
let lastBackPress = 0;
function initCapacitorHooks(){
  if (!isCapacitor) return;
  document.documentElement.classList.add('pt-native-apk');
  try {
    const SB = window.Capacitor.Plugins?.StatusBar;
    if (SB) {
      const syncSB = () => {
        const dark = document.documentElement.dataset.studyTheme === 'dark';
        SB.setBackgroundColor({ color: dark ? '#252631' : '#FFCC00' }).catch(() => {});
        SB.setStyle({ style: dark ? 'DARK' : 'LIGHT' }).catch(() => {});
      };
      syncSB();
      const oldTheme = window.spTheme;
      if (typeof oldTheme === 'function') {
        window.spTheme = function(v){ oldTheme(v); syncSB(); };
      }
    }
  } catch (e) {}

  try {
    const CapApp = window.Capacitor.Plugins?.App;
    if (CapApp && typeof CapApp.addListener === 'function') {
      CapApp.addListener('backButton', () => {
        const pdfDlg = document.getElementById('m-pdf-modal');
        if (pdfDlg && pdfDlg.open) { pdfDlg.close(); return; }
        const profDlg = $('profile');
        if (profDlg && profDlg.open) { profDlg.close(); return; }
        const exitDlg = $('exitDialog');
        if (exitDlg && exitDlg.open) { exitDlg.close(); return; }
        if ($('drawer')?.classList.contains('open')) { menu(false); return; }

        if (current !== 'home') {
          const backBtn = $('content')?.querySelector('button[onclick*="chapter("], button[onclick*="subjectPage("], button[onclick*="show(\'home\')"], button[onclick*="show(\'tests\')"]');
          if (backBtn) { backBtn.click(); return; }
          show('home');
          return;
        }
        const now = Date.now();
        if (now - lastBackPress < 2000) {
          CapApp.exitApp();
        } else {
          lastBackPress = now;
          if (typeof ptToast === 'function') ptToast('Press Back again to exit Project Topper');
        }
      });
    }
  } catch (e) {}
}

// --- 4. Android & Responsive Styles ---
const mobStyle = document.createElement('style');
mobStyle.textContent = `
html,body{overflow-x:clip;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
header{padding-top:max(12px,env(safe-area-inset-top))}
button,.btn,select,input[type=checkbox],input[type=radio]{min-height:40px}
input[type=checkbox],input[type=radio]{min-height:20px;min-width:20px}
.m-tbl-wrap{width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}
#m-bottom-nav{display:none}
.m-pdf-viewer{border:1px solid #dfd9c8;border-radius:16px;background:#f4f2ec;overflow:hidden;margin:10px 0}
.m-pdf-ctrl{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;background:#fff8d6;border-bottom:1px solid #e7d996}
.m-pdf-status{font-weight:750;font-size:13.5px}
.m-pdf-zoom{display:flex;align-items:center;gap:6px}
.m-pdf-zoom button{padding:6px 11px;min-height:34px;font-size:14px}
.m-pdf-zval{font-weight:750;font-size:13px;min-width:44px;text-align:center}
.m-pdf-pages{max-height:74vh;overflow:auto;-webkit-overflow-scrolling:touch;padding:10px;display:flex;flex-direction:column;align-items:center;gap:12px}
.m-pdf-page{background:#fff;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.12);overflow:hidden;max-width:100%}
.m-pdf-page canvas{display:block;max-width:100%;height:auto}
.m-pdf-pnum{text-align:center;font-size:11.5px;color:#666;padding:4px 0;background:#faf9f5;border-top:1px solid #eee}
.m-pdf-dialog{width:min(96vw,860px);max-width:96vw;max-height:92vh;padding:14px;border-radius:20px}
.m-pdf-dlg-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px}
.m-pdf-dlg-body .m-pdf-pages{max-height:74vh}
@media (max-width: 820px){
  body{padding-bottom:calc(74px + env(safe-area-inset-bottom))}
  header{padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top));gap:8px}
  .brand{font-size:20px}
  #top-search{order:3;flex-basis:100%;max-width:none;margin-left:0}
  main{padding:14px 12px 26px}
  .hero{padding:20px;border-radius:22px;min-height:165px}
  .hero h1{font-size:28px;max-width:100%}
  .stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .stats .tile{padding:14px}
  .stats .big{font-size:25px}
  .wc-stepper{overflow-x:auto;flex-wrap:nowrap;padding-bottom:4px;-webkit-overflow-scrolling:touch}
  .wc-step-pill{flex:none;white-space:nowrap}
  .fc-text{font-size:18px}
  .pt-pdf-bar{padding:10px}
  .pt-pdf-bar button,.pt-pdf-bar .btn{flex:1;text-align:center;padding:9px 10px;font-size:13px}
  #m-bottom-nav{
    display:flex;position:fixed;left:0;right:0;bottom:0;z-index:8;
    background:#fffdf6f2;backdrop-filter:blur(14px);
    border-top:1px solid #ece3c4;
    padding:6px 6px calc(6px + env(safe-area-inset-bottom));
    margin:0;gap:4px;justify-content:space-around;box-shadow:0 -6px 20px rgba(36,33,57,0.08)
  }
  #m-bottom-nav button{
    flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;
    gap:2px;padding:6px 4px;min-height:50px;border-radius:14px;
    background:transparent;color:#5a5572;font-weight:750
  }
  #m-bottom-nav button span{font-size:19px;line-height:1}
  #m-bottom-nav button small{font-size:11px;color:inherit}
  #m-bottom-nav button.active{background:#ffdf35;color:#241d35}
  #pt-toast-host{bottom:calc(82px + env(safe-area-inset-bottom));right:12px;left:12px;max-width:none}
}
html[data-study-theme=dark] #m-bottom-nav{background:#22232ef5;border-color:#3c3e52}
html[data-study-theme=dark] #m-bottom-nav button{color:#b9bbcf}
html[data-study-theme=dark] #m-bottom-nav button.active{background:#ffdf35;color:#241d35}
html[data-study-theme=dark] .m-pdf-viewer{background:#1c1d26;border-color:#44465a}
html[data-study-theme=dark] .m-pdf-ctrl{background:#2e3040;border-color:#4b4d63;color:#f0f0f8}
`;
document.head.appendChild(mobStyle);

buildBottomNav();
initCapacitorHooks();
upgradePdfIframes();
})();
