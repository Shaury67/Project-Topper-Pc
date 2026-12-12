// Project Topper PC v10.3 — desktop navigation, motion, and launch polish.
(function () {
  'use strict';

  const style = document.createElement('style');
  style.textContent = `
    body{background:radial-gradient(ellipse at 12% 2%,#fff5ce 0,transparent 34%),#fffdf6}
    header{box-shadow:0 6px 24px #30284b0d}
    .drawer{width:min(292px,88vw);padding:24px 18px;background:linear-gradient(180deg,#fffefa,#f8f5ff);box-shadow:12px 0 42px #29233420}
    .drawer h2{padding:0 10px 12px;border-bottom:1px solid #eae5f0}
    .drawer button{min-height:44px;padding:11px 13px;border-radius:13px;transition:background .18s,transform .18s,box-shadow .18s}
    .drawer button:hover{transform:translateX(3px);background:#fff0a7;box-shadow:0 4px 12px #342a5010}
    .drawer button[aria-current=page]{background:#ffdf35;color:#292334;box-shadow:inset 3px 0 #7962d2}
    .drawer .pt10-shortcuts{margin-top:20px;padding:14px 12px;border-radius:15px;background:#f0ecfa;color:#625b78;font-size:12px;line-height:1.9}
    .drawer .pt10-shortcuts kbd{padding:2px 6px;border:1px solid #d5cee5;border-radius:5px;background:#fff;color:#302b40;font:700 11px system-ui}
    #content>section,#content>.grid{animation:pt10-enter .38s cubic-bezier(.2,.8,.2,1) both}
    #content>.grid>*{animation:pt10-enter .4s cubic-bezier(.2,.8,.2,1) both}
    #content>.grid>*:nth-child(2){animation-delay:.045s}
    #content>.grid>*:nth-child(3){animation-delay:.09s}
    #content>.grid>*:nth-child(4){animation-delay:.135s}
    .tile,.subjectHome,section{transition:transform .2s ease,box-shadow .2s ease}
    .subjectHome:hover,.tile:hover{box-shadow:0 15px 34px #30284b16}
    button:active,.btn:active{transform:scale(.975)}
    .hero{box-shadow:0 14px 34px #dbbd1830}
    .pt10-splash{position:fixed;inset:0;z-index:30;display:grid;place-items:center;overflow:hidden;background:radial-gradient(circle at 50% 35%,#fff9d8,#ffdf35 45%,#f4c820);opacity:1;transition:opacity .38s ease,visibility .38s ease}
    .pt10-splash.pt10-leaving{opacity:0;visibility:hidden;pointer-events:none}
    .pt10-splash:before,.pt10-splash:after{position:absolute;content:"✦";color:#fff9c9;opacity:.75;animation:pt10-drift 3.2s ease-in-out infinite}
    .pt10-splash:before{font-size:92px;left:13%;top:20%}
    .pt10-splash:after{font-size:55px;right:17%;bottom:21%;animation-delay:-1.3s}
    .pt10-splash-card{position:relative;text-align:center;padding:35px;animation:pt10-pop .65s cubic-bezier(.2,1.3,.4,1) both}
    .pt10-splash-mark{display:grid;place-items:center;width:92px;height:92px;margin:0 auto 17px;border-radius:28px;background:#fffdf4;font-size:48px;box-shadow:0 16px 38px #80640025;animation:pt10-float 2.4s ease-in-out infinite}
    .pt10-splash h1{margin:0;font-size:clamp(32px,5vw,48px);letter-spacing:-2px}
    .pt10-splash p{margin:8px 0 22px;color:#625322;font-weight:650}
    .pt10-progress{width:min(260px,65vw);height:7px;margin:0 auto 17px;border-radius:9px;background:#fff9d5;overflow:hidden}
    .pt10-progress span{display:block;width:100%;height:100%;transform:translateX(-100%);background:#7962d2;animation:pt10-load 1.25s ease forwards}
    .pt10-skip{padding:7px 12px;background:transparent;color:#4f4321;font-size:13px}
    .pt10-skip:hover{background:#fff8ce}
    .pt10-count-pop{animation:pt10-pop .42s cubic-bezier(.2,1.4,.4,1)}
    @keyframes pt10-enter{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    @keyframes pt10-pop{0%{opacity:0;transform:scale(.88)}75%{transform:scale(1.035)}100%{opacity:1;transform:scale(1)}}
    @keyframes pt10-float{50%{transform:translateY(-8px) rotate(3deg)}}
    @keyframes pt10-drift{50%{transform:translateY(-18px) rotate(24deg);opacity:.45}}
    @keyframes pt10-load{to{transform:translateX(0)}}
    @media(min-width:901px){
      body.pt10-sidebar-open main{max-width:1450px;margin-left:310px;margin-right:24px}
      body.pt10-sidebar-open header{padding-left:310px}
      body.pt10-sidebar-open .drawer{transform:translateX(0)}
      body.pt10-sidebar-open .shade{display:none}
      .drawer{width:280px;padding-top:22px}
    }
    @media(max-width:900px){
      body{background:#fffdf6}
      .drawer{padding:20px 16px}
    }
    @media(prefers-reduced-motion:reduce){
      .pt10-splash,.pt10-splash:before,.pt10-splash:after,.pt10-splash-card,.pt10-splash-mark,.pt10-progress span{animation:none!important;transition:none!important}
      .pt10-progress span{transform:none}
      #content>section,#content>.grid,#content>.grid>*{animation:none!important}
    }
    html[data-study-motion=reduced] .pt10-splash,html[data-study-motion=reduced] .pt10-splash:before,html[data-study-motion=reduced] .pt10-splash:after,html[data-study-motion=reduced] .pt10-splash-card,html[data-study-motion=reduced] .pt10-splash-mark,html[data-study-motion=reduced] .pt10-progress span{animation:none!important;transition:none!important}
    html[data-study-motion=reduced] .pt10-progress span{transform:none}
  `;
  document.head.appendChild(style);

  const desktop = () => window.matchMedia('(min-width: 901px)').matches;
  const originalMenu = menu;
  let preserveDesktopNavigation = false;
  menu = function (open) {
    originalMenu(open);
    if (desktop()) {
      const remainOpen = Boolean(open) || preserveDesktopNavigation;
      document.body.classList.toggle('pt10-sidebar-open', remainOpen);
      $('drawer').classList.toggle('open', remainOpen);
      $('shade').classList.remove('open');
    } else {
      document.body.classList.remove('pt10-sidebar-open');
    }
  };

  const menuButton = document.querySelector('header button[aria-label="Open navigation"]');
  if (menuButton) {
    menuButton.setAttribute('aria-label', 'Toggle study navigation');
    menuButton.title = 'Toggle study navigation (Alt+1–6 for shortcuts)';
    menuButton.onclick = function () {
      if (desktop()) {
        const open = !document.body.classList.contains('pt10-sidebar-open');
        document.body.classList.toggle('pt10-sidebar-open', open);
        $('drawer').classList.toggle('open', open);
        $('shade').classList.remove('open');
      }
      else menu(true);
    };
  }

  function syncDesktopNavigation() {
    if (desktop()) {
      document.body.classList.add('pt10-sidebar-open');
      $('drawer').classList.add('open');
      $('shade').classList.remove('open');
    } else {
      document.body.classList.remove('pt10-sidebar-open');
      $('drawer').classList.remove('open');
      $('shade').classList.remove('open');
    }
  }
  syncDesktopNavigation();
  window.addEventListener('resize', syncDesktopNavigation, { passive: true });

  const drawer = $('drawer');
  const closeNavigationButton = drawer.querySelector('button[onclick="menu(false)"]');
  if (closeNavigationButton) closeNavigationButton.dataset.pt10CloseNavigation = 'true';
  drawer.addEventListener('click', function (event) {
    const button = event.target.closest('button');
    preserveDesktopNavigation = Boolean(desktop() && button && !button.hasAttribute('data-pt10-close-navigation'));
    queueMicrotask(function () { preserveDesktopNavigation = false; });
  }, true);
  drawer.insertAdjacentHTML('beforeend',
    '<div class="pt10-shortcuts"><b>Keyboard shortcuts</b><br>' +
    '<kbd>Alt</kbd> + <kbd>1</kbd> Home · <kbd>2</kbd> Smart revision<br>' +
    '<kbd>Alt</kbd> + <kbd>3</kbd> Tests · <kbd>4</kbd> Flashcards<br>' +
    '<kbd>Alt</kbd> + <kbd>5</kbd> Planner · <kbd>6</kbd> Settings</div>');

  const shortcutRoutes = {
    '1': 'home', '2': 'sp-smart', '3': 'tests',
    '4': 'flash', '5': 'sp-planner', '6': 'settings'
  };
  document.addEventListener('keydown', function (event) {
    if (event.altKey && shortcutRoutes[event.key] && !event.ctrlKey && !event.metaKey) {
      if (event.target instanceof Element && event.target.closest('input,textarea,select,[contenteditable="true"]')) return;
      event.preventDefault();
      if (!desktop()) menu(false);
      show(shortcutRoutes[event.key]);
    } else if (event.key === 'Escape' && !desktop() && drawer.classList.contains('open')) {
      menu(false);
    }
  });

  function syncActiveNavigation() {
    const aliases = { chapters: 'home', results: 'sp-analysis', statistics: 'sp-analysis', plan: 'sp-planner', notes: 'sp-mistakes' };
    const active = aliases[current] || current;
    drawer.querySelectorAll('button').forEach(function (button) {
      const match = button.getAttribute('onclick')?.match(/show\(['"]([^'"]+)['"]\)/);
      const selected = match && (aliases[match[1]] || match[1]) === active;
      if (selected) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  }

  const previousShow = show;
  show = function (page) {
    const result = previousShow(page);
    syncActiveNavigation();
    return result;
  };

  const previousDone = done;
  done = function (index, complete) {
    const wasDone = Boolean(s.done[index]);
    const result = previousDone(index, complete);
    if (complete && !wasDone) {
      const count = $('count');
      count.classList.remove('pt10-count-pop');
      void count.offsetWidth;
      count.classList.add('pt10-count-pop');
      if (typeof ptToast === 'function') ptToast('Chapter complete! Great work ✨');
    }
    return result;
  };

  const previousSettingsPage = settingsPage;
  settingsPage = function () {
    previousSettingsPage();
    $('content').querySelectorAll('p').forEach(function (paragraph) {
      if (/App Version/i.test(paragraph.textContent)) paragraph.textContent = 'App Version - 10.3';
    });
  };
  spPages.settings = settingsPage;

  const previousShowForAbout = show;
  show = function (page) {
    const result = previousShowForAbout(page);
    if (page === 'about') {
      $('content').querySelectorAll('p').forEach(function (paragraph) {
        if (/App Version/i.test(paragraph.textContent)) paragraph.textContent = 'App Version - 10.3';
      });
    }
    return result;
  };

  function showLaunchAnimation() {
    const profileDialog = $('profile');
    const reopenProfile = profileDialog.open;
    if (reopenProfile) profileDialog.close();
    const splash = document.createElement('div');
    splash.className = 'pt10-splash';
    splash.setAttribute('role', 'status');
    splash.setAttribute('aria-label', 'Project Topper is starting');
    splash.innerHTML = '<div class="pt10-splash-card"><div class="pt10-splash-mark" aria-hidden="true">✦</div>' +
      '<h1>Project Topper</h1><p>Ready when you are. Let’s make today count.</p>' +
      '<div class="pt10-progress" aria-hidden="true"><span></span></div>' +
      '<button class="pt10-skip" type="button">Skip intro</button></div>';
    document.body.appendChild(splash);

    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      splash.classList.add('pt10-leaving');
      window.setTimeout(function () {
        splash.remove();
        if (reopenProfile && !profileDialog.open) openProfile();
      }, 400);
    }
    splash.querySelector('.pt10-skip').addEventListener('click', finish);
    window.setTimeout(finish, s.preferences?.reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 320 : 1400);
  }

  syncActiveNavigation();
  showLaunchAnimation();
})();
