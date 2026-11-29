/* Campus Navigator — preview shell controller.
   Drives the device frame, the screen switcher and the shell theme.
   Preview chrome only; none of this ships inside the Flutter app. */
(function () {
  'use strict';

  var SCREENS = {
    splash: {
      title: 'Splash',
      note: 'IntroScreen - brand reveal while AuthController restores the cached Supabase session.'
    },
    welcome: {
      title: 'Welcome',
      note: 'WelcomeScreen - Sign in, Create account, Continue as visitor, and the register-your-university card.'
    },
    login: {
      title: 'Sign in',
      note: 'AuthFlowScreen login sheet. The RoleSelectorPill switches between the User and Admin forms.'
    },
    signup: {
      title: 'Create account',
      note: 'Sign-up sheet with the read-only "Account type: User" chip - public sign-up can only ever produce role = user.'
    },
    home: {
      title: 'User home',
      note: 'UserHomeTab - WaveGradientHeader, search, the Ask Navigator card, section grid and recently viewed.'
    },
    browse: {
      title: 'Browse Campus',
      note: 'UserBrowseTab - all 15 seeded locations with live section filter chips.'
    },
    location: {
      title: 'Location details',
      note: 'LocationDetailsScreen - status badges, metadata rows, keywords, mini-map and the Navigate CTA.'
    },
    navigation: {
      title: 'Active navigation',
      note: 'ActiveNavigationScreen - step card, Starting point picker, Simulate walk, Recalculate and Finish.'
    },
    messages: {
      title: 'Messages',
      note: 'MessagesInboxTab - support threads between students and campus admins over Supabase Realtime.'
    },
    profile: {
      title: 'Profile',
      note: 'ProfileTab - campus switcher, Dark Mode and Roman Urdu toggles, sign-out dialog.'
    },
    'admin-dashboard': {
      title: 'Admin dashboard',
      note: 'AdminDashboardTab - four stat cards, quick actions and the offline Pending sync outbox.'
    },
    'admin-sections': {
      title: 'Admin sections',
      note: 'AdminSectionsTab - create, edit and delete sections; every write passes is_university_admin().'
    },
    'admin-capture': {
      title: 'Capture Location',
      note: 'AdminCaptureLocationScreen - averaged GPS fix, map-link parser and Pick on map, with duplicate detection.'
    },
    'admin-route': {
      title: 'Route editor',
      note: 'AdminRouteEditorScreen - tap waypoints or record live GPS, then publish the polyline.'
    }
  };

  var ORDER = Object.keys(SCREENS);

  var frame = document.getElementById('screenFrame');
  var device = document.getElementById('device');
  var metaTitle = document.getElementById('metaTitle');
  var metaNote = document.getElementById('metaNote');

  var theme = 'light';
  var screen = 'home';

  try {
    theme = localStorage.getItem('cn-theme') || theme;
    screen = localStorage.getItem('cn-screen') || screen;
  } catch (e) { /* private mode */ }

  var qs = new URLSearchParams(location.search);
  if (qs.get('theme')) theme = qs.get('theme');
  if (qs.get('screen')) screen = qs.get('screen');

  if (theme !== 'light' && theme !== 'dark') theme = 'light';
  if (ORDER.indexOf(screen) < 0) screen = 'home';

  /* Bumped whenever docs/app/* changes so returning visitors are not
     served a stale screen out of the HTTP cache. */
  var BUILD = '1795913375';

  function load() {
    frame.src = 'screens/' + screen + '.html?v=' + BUILD;
  }

  frame.addEventListener('load', pushTheme);

  /* The shell chrome and the phone share one theme, so the toolbar toggle
     also flips the screen inside the frame, and the screen's own dark-mode
     button flips the shell back. */
  function pushTheme() {
    if (!frame.contentWindow) return;
    try { frame.contentWindow.postMessage({ type: 'cn-theme', mode: theme }, '*'); } catch (e) {}
  }

  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    document.querySelectorAll('[data-t]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.t === t));
    });
    try { localStorage.setItem('cn-theme', t); } catch (e) {}
    try { localStorage.setItem('cn-mode', t); } catch (e) {}
    pushTheme();
  }

  function applyScreen(s) {
    screen = s;
    document.querySelectorAll('[data-s]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.s === s));
    });
    var info = SCREENS[s];
    if (info) {
      metaTitle.textContent = info.title;
      metaNote.textContent = info.note;
    }
    try { localStorage.setItem('cn-screen', s); } catch (e) {}
    load();
  }

  /* The caption, toolbar and scroll cue float over the stage corners, so the
     device gets the full height and only a small breathing margin. The
     transform does not affect layout, so a negative margin reclaims the gap
     the unscaled box would otherwise leave behind. */
  var H = 884;
  var W = 430;

  function fit() {
    var stage = device.parentElement;
    var vh = Math.min(stage.clientHeight, window.innerHeight);
    var byHeight = (vh - 36) / H;
    var byWidth = (stage.clientWidth - 48) / W;
    var k = Math.max(0.4, Math.min(1.12, Math.min(byHeight, byWidth)));
    device.style.transform = 'scale(' + k + ')';
    device.style.margin = ((H * k - H) / 2) + 'px ' + ((W * k - W) / 2) + 'px';
  }

  document.querySelectorAll('[data-t]').forEach(function (b) {
    b.addEventListener('click', function () { applyTheme(b.dataset.t); });
  });

  document.querySelectorAll('[data-s]').forEach(function (b) {
    b.addEventListener('click', function () { applyScreen(b.dataset.s); });
  });

  var replay = document.getElementById('replay');
  if (replay) replay.addEventListener('click', load);

  /* Left/right arrows step through the flow. */
  document.addEventListener('keydown', function (e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var i = ORDER.indexOf(screen);
    var next = e.key === 'ArrowRight'
      ? (i + 1) % ORDER.length
      : (i - 1 + ORDER.length) % ORDER.length;
    applyScreen(ORDER[next]);
  });

  window.addEventListener('resize', fit);

  /* A screen inside the frame can drive the shell: tapping "Create Account"
     on Welcome moves the whole preview to Sign up, sidebar included. */
  window.addEventListener('message', function (e) {
    if (e.source !== frame.contentWindow) return;
    var d = e.data;
    if (!d || !d.type) return;
    if (d.type === 'cn-mode') {
      if (d.mode === 'light' || d.mode === 'dark') applyTheme(d.mode);
      return;
    }
    if (d.type !== 'cn-nav') return;
    if (ORDER.indexOf(d.screen) < 0) return;
    applyScreen(d.screen);
  });

  applyTheme(theme);
  applyScreen(screen);
  fit();
})();
