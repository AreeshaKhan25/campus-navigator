/* Campus Navigator — preview shell controller.
   Drives the device frame, the screen switcher and the shell theme.
   Preview chrome only; none of this ships inside the Flutter app. */
(function () {
  'use strict';

  var SCREENS = {
    splash: {
      title: 'Splash',
      note: 'Raasta brand reveal while Supabase restores the cached session.'
    },
    welcome: {
      title: 'Welcome',
      note: 'Role entry point. Public sign-up can only ever produce role = user.'
    },
    login: {
      title: 'Log in',
      note: 'Email/password and Google OAuth, with a separate Admin tab.'
    },
    signup: {
      title: 'Sign up',
      note: 'Read-only "Account type: User" chip — there is no role selector.'
    },
    home: {
      title: 'User home',
      note: 'Campus hero, quick sections and the Ask Navigator RAG entry point.'
    },
    'location-details': {
      title: 'Location details',
      note: 'Metadata, timings and a one-tap handoff into turn-by-turn routing.'
    },
    navigation: {
      title: 'Active navigation',
      note: 'Live OSM map, step card, off-route detection and arrival threshold.'
    },
    'admin-route-editor': {
      title: 'Admin route editor',
      note: 'Focal-person tooling: pin capture, polyline editing and publishing.'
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

  function load() {
    frame.src = 'screens/' + screen + '.html';
  }

  function applyTheme(t) {
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    document.querySelectorAll('[data-t]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.t === t));
    });
    try { localStorage.setItem('cn-theme', t); } catch (e) {}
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
    if (!d || d.type !== 'cn-nav') return;
    if (ORDER.indexOf(d.screen) < 0) return;
    applyScreen(d.screen);
  });

  applyTheme(theme);
  applyScreen(screen);
  fit();
})();
