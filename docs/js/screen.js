/* ===========================================================================
   Campus Navigator — screen interaction layer.

   Turns each static reference screen into a tappable prototype: ripples and
   press feedback on every control, real screen-to-screen navigation, bottom
   sheets, toasts, a working Ask Navigator chat and live search filtering.

   Loaded by every file in docs/screens/ as:
       <script src="../js/screen.js" data-screen="home"></script>

   When the screen runs inside the preview shell it asks the parent frame to
   switch screens (so the sidebar stays in sync); standalone it just navigates.
   =========================================================================== */
(function () {
  'use strict';

  var self = document.currentScript;
  var SCREEN = (self && self.dataset.screen) ||
    (location.pathname.split('/').pop() || '').replace(/\.html$/, '') || 'home';

  var EMBEDDED = window.parent !== window;

  var C = {
    primary: '#753c88',
    primaryC: '#9055a2',
    onPrimary: '#ffffff',
    surface: '#fcf8ff',
    lowest: '#ffffff',
    low: '#f6f1ff',
    container: '#f0ebff',
    high: '#eae5ff',
    onSurface: '#1b1834',
    secondary: '#5f5982',
    outline: '#d0c2cf',
    indigo: '#2e294e',
    lilac: '#d499b9',
    success: '#4e9f7d',
    error: '#c0455b'
  };

  /* ====================================================================== */
  /* Plumbing                                                               */
  /* ====================================================================== */

  function go(screen, delay) {
    setTimeout(function () {
      if (EMBEDDED) {
        try { window.parent.postMessage({ type: 'cn-nav', screen: screen }, '*'); return; } catch (e) {}
      }
      location.href = screen + '.html';
    }, delay || 0);
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function text(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }

  /* Find controls whose visible label matches `re`. Material Symbols ligature
     spans put the icon name into textContent, so icons are matchable too.

     A card and the button inside it both match a label, so keep only the
     innermost matches — otherwise a tap on the button also fires the card's
     handler and the two navigate to different screens. */
  function ctls(re, sel) {
    var hits = $$(sel || 'button, a, [role="button"], .cursor-pointer').filter(function (el) {
      return re.test(text(el));
    });
    return hits.filter(function (el) {
      return !hits.some(function (o) { return o !== el && el.contains(o); });
    });
  }

  function ctl(re, sel) { return ctls(re, sel)[0] || null; }

  function sheetOpen() { return !!$('.cn-sheet'); }

  function tap(el, fn) {
    if (!el) return null;
    el.style.cursor = 'pointer';
    el.addEventListener('click', function (ev) {
      /* While a sheet is up, the screen behind it is inert. */
      if (sheetOpen() && !el.closest('.cn-sheet')) return;
      ev.preventDefault();
      ev.stopPropagation();
      fn.call(el, ev);
    });
    return el;
  }

  /* ====================================================================== */
  /* Injected chrome: ripple, toast, sheet                                  */
  /* ====================================================================== */

  var style = document.createElement('style');
  style.textContent = [
    '@keyframes cn-ripple{to{transform:scale(2.6);opacity:0}}',
    '.cn-ripple{position:absolute;border-radius:50%;pointer-events:none;',
    '  background:currentColor;opacity:.22;transform:scale(0);animation:cn-ripple .5s ease-out forwards;z-index:40}',
    '@keyframes cn-toast-in{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}',
    '@keyframes cn-shake{10%,90%{transform:translateX(-2px)}30%,70%{transform:translateX(4px)}50%{transform:translateX(-4px)}}',
    '.cn-shake{animation:cn-shake .4s both}',
    '@keyframes cn-sheet-in{from{transform:translateY(100%)}to{transform:none}}',
    '@keyframes cn-fade-in{from{opacity:0}to{opacity:1}}',
    '.cn-pressable{-webkit-tap-highlight-color:transparent}',
    '.cn-pressable:active{transform:scale(.975)}',
    '#cn-toasts{position:fixed;left:0;right:0;bottom:22px;z-index:9000;display:flex;',
    '  flex-direction:column;align-items:center;gap:8px;pointer-events:none;padding:0 16px}',
    '.cn-toast{max-width:330px;display:flex;align-items:center;gap:9px;padding:11px 16px;border-radius:999px;',
    '  background:' + C.indigo + ';color:#fff;font:600 12.5px/17px "Plus Jakarta Sans",sans-serif;',
    '  box-shadow:0 10px 30px rgba(27,24,52,.34);animation:cn-toast-in .26s cubic-bezier(.2,.8,.2,1)}',
    '.cn-toast .material-symbols-outlined{font-size:17px}',
    '.cn-backdrop{position:fixed;inset:0;background:rgba(27,24,52,.44);z-index:8000;',
    '  animation:cn-fade-in .2s ease-out;backdrop-filter:blur(2px)}',
    '.cn-sheet{position:fixed;left:0;right:0;bottom:0;z-index:8010;background:' + C.lowest + ';',
    '  border-radius:26px 26px 0 0;box-shadow:0 -14px 44px rgba(27,24,52,.26);max-height:84%;',
    '  display:flex;flex-direction:column;animation:cn-sheet-in .3s cubic-bezier(.2,.8,.2,1);',
    '  font-family:"Plus Jakarta Sans",sans-serif;color:' + C.onSurface + '}',
    '.cn-grip{width:38px;height:4px;border-radius:4px;background:' + C.outline + ';margin:10px auto 2px;flex:none}',
    '.cn-sheet-head{display:flex;align-items:center;gap:10px;padding:10px 20px 12px;flex:none}',
    '.cn-sheet-head h4{font:700 16px/22px inherit;margin:0}',
    '.cn-sheet-head p{font:500 11.5px/16px inherit;color:' + C.secondary + ';margin:0}',
    '.cn-sheet-body{overflow-y:auto;padding:0 20px 22px;flex:1}',
    '.cn-x{margin-left:auto;width:32px;height:32px;border:0;border-radius:50%;background:' + C.container + ';',
    '  color:' + C.onSurface + ';cursor:pointer;display:grid;place-items:center;flex:none}',
    '.cn-row{display:flex;gap:12px;align-items:center;padding:12px;border-radius:16px;background:' + C.low + ';margin-bottom:9px;cursor:pointer}',
    '.cn-row .av{width:38px;height:38px;border-radius:50%;background:' + C.container + ';color:' + C.primary + ';',
    '  display:grid;place-items:center;flex:none;font:700 13px/1 inherit}',
    '.cn-row strong{display:block;font:700 13px/18px inherit}',
    '.cn-row span{display:block;font:500 11.5px/16px inherit;color:' + C.secondary + '}',
    '.cn-bubble{max-width:82%;padding:10px 14px;border-radius:18px;font:500 12.5px/18px inherit;margin-bottom:9px}',
    '.cn-bubble.bot{background:' + C.container + ';color:' + C.onSurface + ';border-bottom-left-radius:6px}',
    '.cn-bubble.me{background:' + C.primary + ';color:#fff;margin-left:auto;border-bottom-right-radius:6px}',
    '.cn-src{display:block;margin-top:6px;font:600 10px/14px inherit;color:' + C.secondary + ';opacity:.9}',
    '.cn-chipbar{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}',
    '.cn-chip{border:1px solid ' + C.outline + ';background:' + C.lowest + ';color:' + C.primary + ';',
    '  border-radius:999px;padding:7px 12px;font:600 11.5px/15px inherit;cursor:pointer}',
    '.cn-chip:hover{background:' + C.container + '}',
    '.cn-typing{display:inline-flex;gap:3px;align-items:center}',
    '.cn-typing i{width:5px;height:5px;border-radius:50%;background:' + C.secondary + ';animation:cn-blink 1s infinite}',
    '.cn-typing i:nth-child(2){animation-delay:.16s}.cn-typing i:nth-child(3){animation-delay:.32s}',
    '@keyframes cn-blink{0%,60%,100%{opacity:.25}30%{opacity:1}}',
    '.cn-dim{opacity:.34;pointer-events:none;transition:opacity .2s}',
    /* Chrome paints pre-filled inputs with its own autofill background, which
       buries the designed field styling. Keep the design visible. */
    'input:-webkit-autofill,input:-webkit-autofill:hover,input:-webkit-autofill:focus,',
    'input:-internal-autofill-selected{-webkit-text-fill-color:' + C.onSurface + ' !important;',
    '  -webkit-box-shadow:0 0 0 1000px #F5F2F8 inset !important;caret-color:' + C.onSurface + ';',
    '  background-color:#F5F2F8 !important;background-image:none !important;transition:background-color 9999s ease-out}'
  ].join('\n');
  document.head.appendChild(style);

  /* ---- ripple + press feedback on anything clickable ---- */

  var CLICKABLE = 'button, a, [role="button"], .cursor-pointer, input[type="submit"], nav a, label';

  document.addEventListener('pointerdown', function (ev) {
    var el = ev.target.closest && ev.target.closest(CLICKABLE);
    if (!el || el.dataset.cnNoRipple) return;

    el.classList.add('cn-pressable');

    var cs = getComputedStyle(el);
    if (cs.position === 'static') el.style.position = 'relative';
    if (cs.overflow === 'visible') el.style.overflow = 'hidden';

    var r = el.getBoundingClientRect();
    var size = Math.max(r.width, r.height);
    var dot = document.createElement('span');
    dot.className = 'cn-ripple';
    dot.style.width = dot.style.height = size + 'px';
    dot.style.left = (ev.clientX - r.left - size / 2) + 'px';
    dot.style.top = (ev.clientY - r.top - size / 2) + 'px';
    el.appendChild(dot);
    setTimeout(function () { dot.remove(); }, 520);
  }, true);

  /* ---- toast ---- */

  var toastHost = document.createElement('div');
  toastHost.id = 'cn-toasts';
  function mountToasts() { (document.body || document.documentElement).appendChild(toastHost); }

  function toast(msg, icon, ms) {
    var t = document.createElement('div');
    t.className = 'cn-toast';
    t.innerHTML = (icon ? '<span class="material-symbols-outlined">' + icon + '</span>' : '') +
      '<span></span>';
    t.lastChild.textContent = msg;
    toastHost.appendChild(t);
    setTimeout(function () {
      t.style.transition = 'opacity .25s, transform .25s';
      t.style.opacity = '0';
      t.style.transform = 'translateY(8px)';
      setTimeout(function () { t.remove(); }, 260);
    }, ms || 1900);
    return t;
  }

  /* ---- bottom sheet ---- */

  function sheet(opts) {
    var back = document.createElement('div');
    back.className = 'cn-backdrop';

    var s = document.createElement('div');
    s.className = 'cn-sheet';
    s.innerHTML =
      '<div class="cn-grip"></div>' +
      '<div class="cn-sheet-head">' +
        '<div><h4></h4><p></p></div>' +
        '<button class="cn-x" aria-label="Close"><span class="material-symbols-outlined" style="font-size:18px">close</span></button>' +
      '</div>' +
      '<div class="cn-sheet-body"></div>';

    $('h4', s).textContent = opts.title || '';
    $('p', s).textContent = opts.subtitle || '';
    var body = $('.cn-sheet-body', s);
    if (typeof opts.body === 'string') body.innerHTML = opts.body;
    else if (opts.body) body.appendChild(opts.body);

    function close() {
      s.style.transition = back.style.transition = 'opacity .2s, transform .2s';
      s.style.transform = 'translateY(100%)';
      back.style.opacity = '0';
      setTimeout(function () { s.remove(); back.remove(); if (opts.onClose) opts.onClose(); }, 210);
    }

    $('.cn-x', s).addEventListener('click', close);
    back.addEventListener('click', close);
    document.body.appendChild(back);
    document.body.appendChild(s);
    return { el: s, body: body, close: close };
  }

  /* ---- segmented control helper (floor pickers, mode switches) ---- */

  function segment(buttons, onPick) {
    buttons.forEach(function (b) {
      tap(b, function () {
        buttons.forEach(function (o) {
          o.style.background = '';
          o.style.color = '';
          o.style.fontWeight = '';
          o.style.boxShadow = '';
        });
        b.style.background = C.primaryC;
        b.style.color = '#fff';
        b.style.fontWeight = '700';
        b.style.boxShadow = '0 2px 8px rgba(144,85,162,.4)';
        if (onPick) onPick(b, text(b));
      });
    });
  }

  /* ---- icon toggle helper ---- */

  function iconToggle(btn, offIcon, onIcon, onMsg, offMsg) {
    if (!btn) return;
    var icon = $('.material-symbols-outlined', btn) || btn;
    var on = false;
    tap(btn, function () {
      on = !on;
      icon.textContent = on ? onIcon : offIcon;
      icon.style.fontVariationSettings = on ? "'FILL' 1" : "'FILL' 0";
      icon.style.color = on ? C.primary : '';
      toast(on ? onMsg : offMsg, on ? onIcon : offIcon);
    });
  }

  /* ====================================================================== */
  /* Generic behaviours applied to every screen                             */
  /* ====================================================================== */

  function generic() {
    /* Any unclaimed back arrow walks the flow backwards. */
    var BACK = {
      login: 'welcome', signup: 'welcome', home: 'welcome',
      'location-details': 'home', navigation: 'location-details',
      'admin-route-editor': 'home'
    };
    $$('[aria-label="Go back"], button').forEach(function (b) {
      if (!/^arrow_back$/.test(text(b))) return;
      b.removeAttribute('onclick');
      tap(b, function () { go(BACK[SCREEN] || 'welcome'); });
    });

    /* Text inputs: submit on Enter, and never leave a dead caret. */
    $$('input, textarea').forEach(function (i) {
      i.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') { ev.preventDefault(); i.blur(); }
      });
    });

    /* Avatars open a small account sheet wherever they appear. */
    $$('img[alt*="avatar" i], img[alt*="profile" i]').forEach(function (img) {
      var host = img.closest('button, .cursor-pointer, div') || img;
      tap(host, profileSheet);
    });
  }

  function profileSheet() {
    sheet({
      title: 'Ayesha Khan',
      subtitle: 'BS Computer Science · COMSATS Wah Campus',
      body:
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">badge</span></span>' +
          '<div><strong>Account type</strong><span>User — set at sign-up and not changeable in-app</span></div></div>' +
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">school</span></span>' +
          '<div><strong>Campus</strong><span>COMSATS University Islamabad, Wah</span></div></div>' +
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">bookmark</span></span>' +
          '<div><strong>Saved places</strong><span>6 locations · 2 available offline</span></div></div>' +
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">translate</span></span>' +
          '<div><strong>Language</strong><span>English · اردو available</span></div></div>' +
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">logout</span></span>' +
          '<div><strong>Sign out</strong><span>Return to the welcome screen</span></div></div>'
    });
    var rows = $$('.cn-row');
    var out = rows[rows.length - 1];
    if (out) out.addEventListener('click', function () { toast('Signed out', 'logout'); go('welcome', 520); });
  }

  /* ====================================================================== */
  /* Ask Navigator — the RAG assistant, with canned retrieval               */
  /* ====================================================================== */

  var KB = [
    [/lab|cs lab|computer/i,
      'CS Lab 3 is on the 2nd floor, West Wing of Academic Block A — room A-214. It has 45 dual-boot workstations and is open 08:00–18:00 on weekdays.',
      'knowledge/03-user-browsing-and-navigation.md'],
    [/librar/i,
      'The Central Library sits across Central Lawn from Academic Block A, about a 3-minute walk from the Main Gate. Silent study is on the first floor.',
      'knowledge/03-user-browsing-and-navigation.md'],
    [/admin|register|university|focal/i,
      'Admins can never self-register. A focal person submits the request form, emails a signed authorisation letter on university letterhead, and support provisions the account by CLI with a temporary password that must be changed at first login.',
      'knowledge/admin-access.md'],
    [/offline|no internet|connection/i,
      'Everything you have opened is cached. Captures made offline queue in a pending-sync outbox keyed by session UUID and upload exactly once when you reconnect.',
      'knowledge/04-troubleshooting-and-faq.md'],
    [/wheelchair|accessib|ramp|lift|elevator/i,
      'Accessible routing is on by default. Routes prefer ramps and the Block A elevator; step-only segments are flagged before you start walking.',
      'knowledge/03-user-browsing-and-navigation.md'],
    [/gps|accuracy|location|capture/i,
      'Location capture averages 10 seconds of GPS fixes by inverse variance, drops stale readings and rejects spatial outliers beyond 2.5 MAD. Anything above 15 m accuracy is marked unverified.',
      'knowledge/admin-capture-location.md'],
    [/cafe|food|canteen|eat/i,
      'The Cafeteria & Social Hub is on the ground floor beside Central Lawn, roughly 2 minutes from Academic Block A. Hot food is served 08:30–16:30.',
      'knowledge/03-user-browsing-and-navigation.md'],
    [/exam|hall/i,
      'Examination Halls are in the Iqbal Block annexe. During exam weeks the app pins your allocated hall to the top of Home.',
      'knowledge/03-user-browsing-and-navigation.md']
  ];

  function answer(q) {
    for (var i = 0; i < KB.length; i++) if (KB[i][0].test(q)) return { a: KB[i][1], src: KB[i][2] };
    return {
      a: 'I could not find that in the campus knowledge base. Want me to escalate this to a campus admin? They usually reply within a few hours.',
      src: null
    };
  }

  function askNavigator(seed) {
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div id="cn-chat" style="display:flex;flex-direction:column"></div>' +
      '<div class="cn-chipbar" id="cn-sugg">' +
        '<button class="cn-chip">Where is CS Lab 3?</button>' +
        '<button class="cn-chip">Nearest cafeteria</button>' +
        '<button class="cn-chip">Is the route wheelchair friendly?</button>' +
        '<button class="cn-chip">How do admins register?</button>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-top:14px;position:sticky;bottom:0;background:' + C.lowest + ';padding-top:8px">' +
        '<input id="cn-ask" placeholder="Ask about the campus…" ' +
          'style="flex:1;border:1px solid ' + C.outline + ';border-radius:999px;padding:11px 16px;' +
          'font:500 12.5px/18px inherit;outline:none;background:' + C.low + ';color:' + C.onSurface + '">' +
        '<button id="cn-send" style="width:42px;height:42px;border:0;border-radius:50%;background:' + C.primary + ';' +
          'color:#fff;cursor:pointer;display:grid;place-items:center;flex:none">' +
          '<span class="material-symbols-outlined" style="font-size:19px">send</span></button>' +
      '</div>';

    var sh = sheet({
      title: 'Ask Navigator',
      subtitle: 'Retrieval-augmented · grounded in the campus knowledge base',
      body: wrap
    });

    var chat = $('#cn-chat', wrap);
    var input = $('#cn-ask', wrap);

    function bubble(cls, html) {
      var b = document.createElement('div');
      b.className = 'cn-bubble ' + cls;
      b.innerHTML = html;
      chat.appendChild(b);
      sh.body.scrollTop = sh.body.scrollHeight;
      return b;
    }

    function ask(q) {
      if (!q.trim()) return;
      bubble('me', '').textContent = q;
      input.value = '';
      var typing = bubble('bot', '<span class="cn-typing"><i></i><i></i><i></i></span>');

      setTimeout(function () {
        var r = answer(q);
        typing.textContent = r.a;
        if (r.src) {
          var s = document.createElement('em');
          s.className = 'cn-src';
          s.textContent = 'Retrieved from ' + r.src;
          typing.appendChild(s);
        } else {
          var esc = document.createElement('button');
          esc.className = 'cn-chip';
          esc.style.marginTop = '9px';
          esc.textContent = 'Escalate to a campus admin';
          esc.addEventListener('click', function (ev) {
            ev.stopPropagation();
            sh.close();
            toast('Escalated — an admin thread was opened', 'forum', 2400);
          });
          typing.appendChild(esc);
        }
        sh.body.scrollTop = sh.body.scrollHeight;
      }, 850);
    }

    bubble('bot', 'Salam! I know this campus inside out — rooms, labs, offices, timings and how the app works. What are you looking for?');

    $$('.cn-chip', wrap).forEach(function (c) {
      c.addEventListener('click', function (ev) { ev.stopPropagation(); ask(text(c)); });
    });
    $('#cn-send', wrap).addEventListener('click', function (ev) { ev.stopPropagation(); ask(input.value); });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); ask(input.value); }
    });

    if (seed) setTimeout(function () { ask(seed); }, 400);
    setTimeout(function () { input.focus(); }, 320);
  }

  /* ====================================================================== */
  /* Per-screen wiring                                                      */
  /* ====================================================================== */

  var SETUP = {

    splash: function () {
      var skip = $('#skipBtn');
      var done = false;
      function enter() { if (!done) { done = true; go('welcome'); } }
      if (skip) tap(skip, enter);
      setTimeout(enter, 3400);
    },

    welcome: function () {
      tap($('#btn-create-account'), function () { go('signup'); });
      tap($('#btn-log-in'), function () { go('login'); });
      tap($('#btn-guest'), function () {
        toast('Continuing as a visitor — browsing only', 'explore');
        go('home', 480);
      });

      var suggestion = ctl(/Admin Block to Iqbal Block/i);
      if (suggestion) tap(suggestion, function () { go('navigation'); });

      ctls(/Indoor Wayfinding|Real-time AR Steps/i).forEach(function (c) {
        tap(c, function () { toast(text(c) + ' — sign in to use this', 'info'); });
      });
    },

    login: function () {
      var email = $('input[type="email"]') || $$('input')[0];
      var pass = $('input[type="password"]') || $$('input')[1];

      /* Seed the demo credentials so the happy path works on the first tap;
         clearing a field still demonstrates the validation. */
      if (email && !email.value) email.value = 'fa21-bcs-001@wah.comsats.edu.pk';
      if (pass && !pass.value) pass.value = 'Campus@Wah2024';

      function submit() {
        if (email && pass && (!email.value.trim() || !pass.value.trim())) {
          [email, pass].forEach(function (i) {
            if (i && !i.value.trim()) {
              var box = i.closest('div');
              if (box) { box.classList.add('cn-shake'); setTimeout(function () { box.classList.remove('cn-shake'); }, 420); }
            }
          });
          toast('Enter your email and password', 'error');
          return;
        }
        toast('Signing you in…', 'progress_activity');
        go('home', 900);
      }

      var btn = ctl(/^Log In/i, 'button[type="submit"], button');
      if (btn) tap(btn, submit);

      var form = $('form');
      if (form) form.addEventListener('submit', function (ev) { ev.preventDefault(); submit(); });

      tap(ctl(/Continue with Google/i), function () {
        toast('Google OAuth → io.supabase.campusnav://login-callback/', 'g_translate', 2300);
        go('home', 1100);
      });
      tap(ctl(/^Sign Up$/i), function () { go('signup'); });
      tap(ctl(/Forgot password/i), function () { toast('Reset link sent to your email', 'mail'); });

      ctls(/^Admin$/i).forEach(function (t) {
        tap(t, function () { toast('Admin accounts are provisioned out-of-band, never self-registered', 'shield', 2800); });
      });
    },

    signup: function () {
      /* Fields whose design shows only a placeholder start filled, so the
         flow runs; emptying one still trips the validation below. */
      $$('input').forEach(function (i) {
        if (i.type !== 'checkbox' && !i.value && i.placeholder) i.value = i.placeholder;
      });

      function submit() {
        var empty = $$('input').filter(function (i) { return i.type !== 'checkbox' && !i.value.trim(); });
        if (empty.length) {
          var box = empty[0].closest('div');
          if (box) { box.classList.add('cn-shake'); setTimeout(function () { box.classList.remove('cn-shake'); }, 420); }
          empty[0].focus();
          toast('Please complete every field', 'error');
          return;
        }
        toast('Account created — role: user', 'check_circle');
        go('home', 1000);
      }

      tap(ctl(/Get Started/i), submit);
      tap(ctl(/Sign up with Google/i), function () {
        toast('Account created via Google — role: user', 'check_circle');
        go('home', 1000);
      });

      ctls(/Account type|User/i, 'span, div').slice(0, 1).forEach(function (chip) {
        tap(chip, function () { toast('Public sign-up can only ever create a user account', 'lock', 2600); });
      });

      tap(ctl(/^Log In$/i), function () { go('login'); });
    },

    home: function () {
      /* --- bottom navigation --- */
      var nav = $('nav[data-active-classes]') || $('nav');
      if (nav) {
        var active = (nav.dataset.activeClasses || 'bg-primary-container text-on-primary font-semibold shadow-sm').split(' ');
        var items = $$('a', nav);
        items.forEach(function (a) {
          tap(a, function () {
            items.forEach(function (o) {
              active.forEach(function (c) { o.classList.remove(c); });
              o.classList.add('text-secondary');
              o.removeAttribute('aria-current');
            });
            active.forEach(function (c) { a.classList.add(c); });
            a.classList.remove('text-secondary');
            a.setAttribute('aria-current', 'page');

            var path = a.dataset.path || text(a).toLowerCase();
            if (/browse/.test(path)) browseSheet();
            else if (/message/.test(path)) messagesSheet();
            else if (/profile/.test(path)) profileSheet();
            else window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        });
      }

      /* --- Ask Navigator --- */
      ctls(/Ask Navigator|Need quick directions/i).forEach(function (b) {
        tap(b, function () { askNavigator(); });
      });

      /* --- search --- */
      var search = $('#campusSearchInput') || $('input');
      var cards = $$('.grid .cursor-pointer');
      if (search) {
        search.addEventListener('input', function () {
          var q = search.value.trim().toLowerCase();
          cards.forEach(function (c) {
            c.classList.toggle('cn-dim', !!q && text(c).toLowerCase().indexOf(q) < 0);
          });
        });
        search.addEventListener('keydown', function (ev) {
          if (ev.key !== 'Enter') return;
          ev.preventDefault();
          var q = search.value.trim();
          if (!q) return;
          var hit = cards.filter(function (c) { return !c.classList.contains('cn-dim'); })[0];
          if (hit) { toast('Opening ' + text(hit).split(/\d/)[0].trim(), 'search'); go('location-details', 650); }
          else toast('Nothing on campus matches “' + q + '”', 'search_off');
        });
      }

      tap(ctl(/^mic$/i), function () { toast('Voice search needs a microphone — unavailable in the preview', 'mic_off', 2400); });
      tap(ctl(/^notifications$/i), function () {
        sheet({
          title: 'Notifications', subtitle: '2 new',
          body:
            '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">map</span></span>' +
              '<div><strong>Campus map updated</strong><span>6 new lab locations in Academic Block A · 2h ago</span></div></div>' +
            '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">forum</span></span>' +
              '<div><strong>Reply from Campus Admin</strong><span>“Block B entrance reopens on Monday.” · 5h ago</span></div></div>'
        });
      });

      /* --- section cards open details --- */
      cards.forEach(function (c) {
        tap(c, function () {
          toast('Opening ' + text(c).replace(/\d+\s*locations?/i, '').trim(), 'north_east');
          go('location-details', 480);
        });
      });

      /* --- "Go" buttons route straight into navigation --- */
      ctls(/^Go\b|near_me$/i).forEach(function (b) {
        tap(b, function () { go('navigation'); });
      });

      /* --- bookmarks --- */
      ctls(/^bookmark$/i).forEach(function (b) {
        iconToggle(b, 'bookmark', 'bookmark_added', 'Saved to your places', 'Removed from your places');
      });

      tap(ctl(/View map/i), function () { go('navigation'); });
      ctls(/^Change$/i).forEach(function (b) {
        tap(b, function () {
          sheet({
            title: 'Switch campus', subtitle: 'Each campus is an isolated tenant',
            body:
              '<div class="cn-row"><span class="av">CW</span><div><strong>COMSATS Wah</strong><span>Current · 63 locations</span></div></div>' +
              '<div class="cn-row"><span class="av">FI</span><div><strong>FAST-NUCES Islamabad</strong><span>48 locations</span></div></div>' +
              '<div class="cn-row"><span class="av">NH</span><div><strong>NUST H-12</strong><span>112 locations</span></div></div>'
          });
          $$('.cn-row').forEach(function (r, i) {
            r.addEventListener('click', function () {
              toast(i === 0 ? 'Already on this campus' : 'Switched to ' + text($('strong', r)), 'school');
            });
          });
        });
      });
    },

    'location-details': function () {
      tap($('#navigate-btn'), function () {
        toast('Building route from your location…', 'route');
        go('navigation', 850);
      });
      tap($('#share-btn'), function () { toast('Link copied — opens straight to CS Lab 3', 'link'); });
      tap(ctl(/Tap map to inspect floorplan/i), function () { toast('Floor 2 · West Wing plan loaded', 'floor'); });
      ctls(/^Change$/i).forEach(function (b) {
        tap(b, function () { toast('Start point set to your current location', 'my_location'); });
      });
      $$('.cursor-pointer').forEach(function (row) {
        if (/Building complex|Elevation|Digital Door|Infrastructure/i.test(text(row))) {
          tap(row, function () { toast(text(row).replace(/\s+/g, ' ').slice(0, 60), 'info'); });
        }
      });
    },

    navigation: function () {
      /* step card dismiss */
      tap(ctl(/^close$/i), function () {
        var card = this.closest('div[class*="rounded"]');
        if (card) {
          card.style.transition = 'opacity .25s, transform .25s';
          card.style.opacity = '0';
          card.style.transform = 'translateY(-10px)';
          setTimeout(function () { card.style.display = 'none'; }, 260);
        }
        toast('Step card hidden — tap Recalculate to bring it back', 'visibility_off', 2200);
      });

      /* simulation speed */
      var speeds = ['1x', '2x', '10x'];
      var si = 0;
      var play = ctl(/play_arrow|^\s*1x\s*$/i);
      if (play) {
        tap(play, function () {
          si = (si + 1) % speeds.length;
          var label = Array.prototype.filter.call(play.childNodes, function (n) { return n.nodeType === 3 || (n.tagName && !/material-symbols/.test(n.className || '')); });
          var span = $('span:not(.material-symbols-outlined)', play);
          if (span) span.textContent = speeds[si]; else if (label[0]) label[0].textContent = ' ' + speeds[si];
          toast('Simulation speed ' + speeds[si], 'speed');
        });
      }

      iconToggle(ctl(/^volume_up$/i), 'volume_up', 'volume_off', 'Voice guidance muted', 'Voice guidance on');

      tap(ctl(/^explore$/i), function () { toast('Re-centred on your position', 'my_location'); });

      var zoom = 17;
      tap(ctl(/^add$/i), function () { zoom = Math.min(20, zoom + 1); toast('Zoom ' + zoom, 'zoom_in', 1100); });
      tap(ctl(/^remove$/i), function () { zoom = Math.max(14, zoom - 1); toast('Zoom ' + zoom, 'zoom_out', 1100); });

      segment(ctls(/^(2F|1F|GF)$/), function (b, label) { toast('Floor ' + label, 'layers'); });

      tap(ctl(/Recalculate/i), function () {
        var t = toast('Recalculating from your position…', 'sync', 1200);
        setTimeout(function () { toast('Route updated · 215 m · 3 min', 'check_circle'); }, 1300);
      });

      tap(ctl(/End Route/i), function () {
        toast('Route ended', 'cancel');
        go('home', 700);
      });

      /* step list rows */
      $$('.cursor-pointer').forEach(function (row) {
        if (/Turn|Take|Start at/i.test(text(row))) {
          tap(row, function () { toast(text(row).slice(0, 56), 'directions_walk'); });
        }
      });
    },

    'admin-route-editor': function () {
      tap(ctl(/Save Route/i), function () {
        toast('Route published · 6 waypoints · visible to COMSATS Wah only', 'cloud_done', 2600);
      });
      tap(ctl(/^.*Preview$/i), function () {
        toast('Opening the student-facing preview', 'visibility');
        go('navigation', 700);
      });
      tap(ctl(/Test Walk Simulation/i), function () {
        toast('Starting 10× walk simulation', 'directions_run');
        go('navigation', 800);
      });
      tap(ctl(/Undo Point/i), function () { toast('Last waypoint removed · 5 remaining', 'undo'); });
      tap(ctl(/Clear All/i), function () { toast('All waypoints cleared', 'delete_sweep'); });
      tap(ctl(/Add Step/i), function () { toast('New instruction step added', 'add_circle'); });
      tap(ctl(/^my_location$/i), function () { toast('Snapped to your GPS fix · ±4 m', 'my_location'); });

      var z = 18;
      tap(ctl(/^add$/i), function () { z = Math.min(21, z + 1); toast('Zoom ' + z, 'zoom_in', 1100); });
      tap(ctl(/^remove$/i), function () { z = Math.max(15, z - 1); toast('Zoom ' + z, 'zoom_out', 1100); });

      segment(ctls(/^(3|2|1|G)$/), function (b, l) { toast('Editing floor ' + l, 'layers'); });

      ctls(/^edit_note$/i).forEach(function (b) {
        tap(b, function () { toast('Instruction override — type the text a student will read', 'edit_note', 2400); });
      });
      ctls(/^edit$/i).forEach(function (b) {
        tap(b, function () { toast('Starting anchor: tap the map to re-pin', 'edit_location'); });
      });
      tap(ctl(/Add Waypoints/i), function () { toast('Tap mode — tap the path to insert a waypoint', 'add_location_alt', 2300); });
      tap(ctl(/Record Live GPS/i), function () { toast('Recording · points logged every 5 m', 'fiber_manual_record', 2300); });
    }
  };

  /* --- extra sheets used by home --- */

  function browseSheet() {
    sheet({
      title: 'Browse campus', subtitle: '5 sections · 63 locations',
      body:
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">podium</span></span><div><strong>Lecture Rooms</strong><span>18 locations</span></div></div>' +
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">science</span></span><div><strong>Labs</strong><span>12 locations</span></div></div>' +
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">badge</span></span><div><strong>Teachers\' Offices</strong><span>21 locations</span></div></div>' +
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">edit_calendar</span></span><div><strong>Examination Halls</strong><span>6 locations</span></div></div>' +
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">local_cafe</span></span><div><strong>Facilities</strong><span>6 locations</span></div></div>'
    });
    $$('.cn-row').forEach(function (r) {
      r.addEventListener('click', function () { go('location-details'); });
    });
  }

  function messagesSheet() {
    sheet({
      title: 'Messages', subtitle: 'Realtime threads with campus admins',
      body:
        '<div class="cn-row"><span class="av">CA</span><div><strong>Campus Admin · Wah</strong><span>“Block B entrance reopens Monday.” · 5h</span></div></div>' +
        '<div class="cn-row"><span class="av">LB</span><div><strong>Library Desk</strong><span>“Silent study is on floor 1.” · 2d</span></div></div>' +
        '<div class="cn-row"><span class="av"><span class="material-symbols-outlined" style="font-size:19px">auto_awesome</span></span>' +
          '<div><strong>Ask Navigator</strong><span>Escalated conversations land here</span></div></div>'
    });
    var rows = $$('.cn-row');
    rows.forEach(function (r, i) {
      r.addEventListener('click', function () {
        if (i === rows.length - 1) { toast('Opening Ask Navigator', 'auto_awesome'); setTimeout(function () { askNavigator(); }, 400); }
        else toast('Thread opened — admin replies arrive over Realtime', 'forum', 2300);
      });
    });
  }

  /* ====================================================================== */

  /* Nothing on a prototype should feel dead. Anything still unclaimed after
     the per-screen wiring acknowledges the tap with its own label. */
  function fallback() {
    $$('button, a, [role="button"], .cursor-pointer').forEach(function (el) {
      if (el.style.cursor === 'pointer') return;          // already wired by tap()
      if (el.getAttribute('onclick')) return;             // the screen handles it
      if (el.closest('.cn-sheet, #cn-toasts')) return;
      if (el.querySelector('button, a, [role="button"]')) return;  // container, not a control

      var label = text(el).replace(/\s+/g, ' ').trim();
      if (!label || label.length > 64) return;
      /* Material Symbols ligatures read as snake_case icon names. */
      var pretty = /^[a-z0-9_]+$/.test(label) ? label.replace(/_/g, ' ') : label;

      tap(el, function () {
        toast(pretty.charAt(0).toUpperCase() + pretty.slice(1), 'touch_app', 1500);
      });
    });
  }

  function boot() {
    mountToasts();
    generic();
    var fn = SETUP[SCREEN];
    if (fn) { try { fn(); } catch (e) { if (window.console) console.error('[CampusNavigator]', e); } }
    fallback();
    document.documentElement.setAttribute('data-cn-ready', SCREEN);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
