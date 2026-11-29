/* ===========================================================================
   Campus Navigator — interactive web port of the real Flutter app.

   Screens, copy, icons and seed data are taken from the Dart source:
     lib/ui/auth/welcome_screen.dart      lib/ui/screens/user_screens.dart
     lib/ui/auth/auth_flow_screen.dart    lib/ui/screens/admin_screens.dart
     lib/ui/auth/widgets/auth_components.dart
     lib/ui/screens/messages_and_bot_screens.dart
     lib/ui/screens/navigation_screen.dart
     lib/ui/theme/campus_theme.dart       lib/core/constants.dart
     lib/data/fake_seed.dart

   Each docs/screens/<name>.html loads this file with data-screen="<name>".
   =========================================================================== */
(function () {
  'use strict';

  var SELF = document.currentScript;
  var SCREEN = (SELF && SELF.dataset.screen) || 'home';
  var EMBEDDED = window.parent !== window;

  /* ===================================================================== */
  /* Seed data — lib/data/fake_seed.dart                                   */
  /* ===================================================================== */

  var UNIVERSITY = 'COMSATS Wah';
  var USER = { name: 'Areesha Khan', email: 'areesha.khan@wah.comsats.edu.pk', role: 'User' };
  var ADMIN = { name: 'Campus Admin', email: 'focal.person@wah.comsats.edu.pk', role: 'Admin' };

  var SECTIONS = [
    { id: 'sec-lecture-rooms', name: 'Lecture Rooms', desc: 'Main academic lecture theatres and smart classrooms across Blocks A and B.' },
    { id: 'sec-exam-halls', name: 'Examination Halls', desc: 'Centralized examination centres and invigilation halls.' },
    { id: 'sec-teachers-offices', name: "Teachers' Offices", desc: 'Faculty cabins, department chairs, and academic advisor offices.' },
    { id: 'sec-labs', name: 'Labs', desc: 'Computer science, AI/Robotics, and electronics research laboratories.' },
    { id: 'sec-facilities', name: 'Facilities', desc: 'Central library, student cafeteria, medical centre, and prayer area.' }
  ];

  var LOCATIONS = [
    { id: 'loc-lr-101', sec: 'sec-lecture-rooms', secName: 'Lecture Rooms', name: 'Lecture Hall A-101 (Main Auditorium)', building: 'Academic Block A', floor: 'Ground Floor', room: 'A-101', route: true, source: 'import',
      desc: '200-seat tiered lecture theatre equipped with dual projectors and lecture capture.',
      kw: ['A-101', 'Auditorium', 'CS101', 'Dr. Tariq Mahmood', 'Intro to Computing'] },
    { id: 'loc-lr-204', sec: 'sec-lecture-rooms', secName: 'Lecture Rooms', name: 'Smart Classroom A-204', building: 'Academic Block A', floor: '1st Floor', room: 'A-204', route: true, source: 'import',
      desc: 'Interactive seminar classroom used for Software Engineering and Mobile App Development.',
      kw: ['A-204', 'MAD', 'Flutter', 'Prof. Ayesha Siddiqui', 'Software Engineering'] },
    { id: 'loc-lr-b102', sec: 'sec-lecture-rooms', secName: 'Lecture Rooms', name: 'Lecture Room B-102', building: 'Engineering Block B', floor: 'Ground Floor', room: 'B-102', route: true, source: 'import',
      desc: 'Medium capacity lecture hall near the east courtyard entrance.',
      kw: ['B-102', 'Calculus', 'Linear Algebra', 'Dr. Bilal Raza'] },

    { id: 'loc-eh-main', sec: 'sec-exam-halls', secName: 'Examination Halls', name: 'Central Examination Hall 1', building: 'Examination Complex', floor: 'Ground Floor', room: 'EH-01', route: true, source: 'import',
      desc: 'Primary mid-term and final examination venue with 300 individual desks and lockers outside.',
      kw: ['EH-01', 'Exam Hall 1', 'Final Exam', 'Midterm', 'Lockers'] },
    { id: 'loc-eh-north', sec: 'sec-exam-halls', secName: 'Examination Halls', name: 'Examination Hall 2 (North Wing)', building: 'Examination Complex', floor: '1st Floor', room: 'EH-02', route: true, source: 'import',
      desc: 'Upper-floor examination hall accessible via the north staircase and elevator.',
      kw: ['EH-02', 'Exam Hall 2', 'North Wing', 'Controller of Examinations'] },
    { id: 'loc-eh-cbt', sec: 'sec-exam-halls', secName: 'Examination Halls', name: 'Computer-Based Testing (CBT) Centre', building: 'IT Tower', floor: '2nd Floor', room: 'CBT-201', route: true, source: 'capture',
      desc: 'Dedicated 120-workstation digital testing centre for coding quizzes and online exams.',
      kw: ['CBT-201', 'Digital Exam', 'Coding Test', 'Online Quiz'] },

    { id: 'loc-to-chair', sec: 'sec-teachers-offices', secName: "Teachers' Offices", name: 'CS Department Chair & Faculty Suite', building: 'Faculty Block C', floor: '2nd Floor', room: 'C-201', route: true, source: 'capture',
      desc: 'Offices of Dr. Tariq Mahmood (HOD CS), Prof. Ayesha Siddiqui, and academic advisors.',
      kw: ['C-201', 'Dr. Tariq Mahmood', 'Prof. Ayesha Siddiqui', 'HOD CS', 'Advisor'] },
    { id: 'loc-to-ai', sec: 'sec-teachers-offices', secName: "Teachers' Offices", name: 'AI & Data Science Faculty Offices', building: 'Faculty Block C', floor: '3rd Floor', room: 'C-305', route: false, source: 'import',
      desc: 'Faculty cubicles for Dr. Usman Ghani, Dr. Sara Khan, and graduate teaching assistants.',
      kw: ['C-305', 'Dr. Usman Ghani', 'Dr. Sara Khan', 'AI Faculty', 'Office Hours'] },
    { id: 'loc-to-ee', sec: 'sec-teachers-offices', secName: "Teachers' Offices", name: 'Electrical Engineering Faculty Wing', building: 'Engineering Block B', floor: '2nd Floor', room: 'B-210', route: true, source: 'import',
      desc: 'Offices for Dr. Bilal Raza, Dr. Nadia Farooq, and FYP supervision coordinators.',
      kw: ['B-210', 'Dr. Bilal Raza', 'Dr. Nadia Farooq', 'FYP Coordinator'] },

    { id: 'loc-lab-ai', sec: 'sec-labs', secName: 'Labs', name: 'AI & Robotics Innovation Lab', building: 'IT Tower', floor: '1st Floor', room: 'LAB-104', route: true, source: 'capture',
      desc: 'Equipped with GPU workstations, mobile testing devices, and embedded robotics kits.',
      kw: ['LAB-104', 'AI Lab', 'Robotics', 'GPU', 'Dr. Usman Ghani', 'VisioMAD'] },
    { id: 'loc-lab-mobile', sec: 'sec-labs', secName: 'Labs', name: 'Mobile & Cloud Systems Lab', building: 'IT Tower', floor: '1st Floor', room: 'LAB-108', route: true, source: 'capture',
      desc: '60-seat software development lab used for Flutter, Supabase, and cloud practicals.',
      kw: ['LAB-108', 'Mobile Lab', 'Flutter Lab', 'Prof. Ayesha Siddiqui'] },
    { id: 'loc-lab-dld', sec: 'sec-labs', secName: 'Labs', name: 'Digital Logic & Embedded Systems Lab', building: 'Engineering Block B', floor: '1st Floor', room: 'B-115', route: true, source: 'import',
      desc: 'Hardware oscilloscopes, FPGA boards, and microcontroller workbenches.',
      kw: ['B-115', 'DLD Lab', 'Embedded', 'Dr. Nadia Farooq'] },

    { id: 'loc-fac-lib', sec: 'sec-facilities', secName: 'Facilities', name: 'Central Digital Library & Study Commons', building: 'Library Building', floor: 'Ground & 1st Floor', room: 'LIB-01', route: true, source: 'capture',
      desc: 'Quiet study zones, group discussion rooms, printing service, and 24/7 digital archive access.',
      kw: ['LIB-01', 'Library', 'Study Room', 'Printing', 'Books', 'Wi-Fi'] },
    { id: 'loc-fac-cafe', sec: 'sec-facilities', secName: 'Facilities', name: 'Student Courtyard Cafeteria', building: 'Student Centre', floor: 'Ground Floor', room: 'SC-CAFE', route: true, source: 'import',
      desc: 'Hot meals, coffee bar, indoor/outdoor seating, and student lounge.',
      kw: ['Cafeteria', 'Canteen', 'Food', 'Coffee', 'Lunch', 'Student Centre'] },
    { id: 'loc-fac-med', sec: 'sec-facilities', secName: 'Facilities', name: 'Campus Medical & Student Help Desk', building: 'Admin & Student Services Wing', floor: 'Ground Floor', room: 'ADM-05', route: false, source: 'import',
      desc: 'First-aid clinic, lost-and-found desk, and visitor reception near the Main Gate.',
      kw: ['ADM-05', 'Medical', 'Clinic', 'First Aid', 'Reception', 'Help Desk'] }
  ];

  /* AppTerms.suggestedQuestions */
  var SUGGESTED = [
    'How do I navigate to a lecture room?',
    'How do I add a location from a Google Maps link?',
    'How does on-site GPS Location Capture work?',
    'How does Simulation mode work?',
    'How do I choose a different Starting point?',
    'What if I cannot find my room or teacher?'
  ];

  /* Answers grounded in knowledge/*.md */
  var KB = [
    [/lecture room|navigate to a lecture|how do i navigate/i,
      'Open **Browse** or search for the room, tap it to open **Location details**, then tap **Navigate**. Pick a Starting point (My location (GPS), Pick on map, or Choose a location) and the map draws the walking route with turn-by-turn **Steps**.',
      'knowledge/03-user-browsing-and-navigation.md'],
    [/google maps link|paste link|add a location from/i,
      'Admins only. In **Capture Location**, switch to the **Paste link** tab and paste the URL. The parser accepts Google, Apple, OSM and Waze links, short links (`maps.app.goo.gl`), decimal, DM and DMS coordinates, `geo:` URIs and Plus Codes, and auto-corrects swapped lat/lng.',
      'knowledge/admin-capture-location.md'],
    [/gps|capture|accuracy|on-site/i,
      'Stand at the spot and tap **My location**. The app averages **10 seconds** of GPS fixes by inverse variance (`1/accuracy²`), drops fixes older than 10 s and rejects spatial outliers beyond 2.5 MAD. Below 15 m it is marked **On-site verified**; above that you get a **Low GPS accuracy** warning.',
      'knowledge/admin-capture-location.md'],
    [/simulation|simulate/i,
      'On the navigation screen tap **Simulate walk**. A virtual walker follows the route at about 10× walking speed so you can demo or test turn-by-turn steps, off-route recalculation and arrival indoors. Tap **Stop simulation** to end it.',
      'knowledge/03-user-browsing-and-navigation.md'],
    [/starting point|start point/i,
      'Tap **Starting point** on the navigation screen. You can use **My location (GPS)**, **Pick on map** (tap anywhere to drop it), or **Choose a location** from any campus section. The route redraws immediately.',
      'knowledge/03-user-browsing-and-navigation.md'],
    [/cannot find|can.?t find|missing|not listed|teacher/i,
      'Try searching the room code, building or the teacher\'s name — keywords are indexed too. If it is still missing, open **Messages → Contact Admin** and send the room or teacher name. Campus admins reply in the same thread over Realtime.',
      'knowledge/04-troubleshooting-and-faq.md'],
    [/admin|register|focal|university/i,
      'Admins can never self-register. From **Welcome**, open *Want to register your university?* and send a request. Support verifies the authorisation letter out-of-band, then provisions the account by CLI with a temporary password that must be changed at first login.',
      'knowledge/admin-access.md'],
    [/offline|no internet|connection/i,
      'Sections, locations and routes you have opened are cached, so the app still starts and browses offline. Admin captures made offline queue in a **Pending sync** outbox keyed by session UUID and upload exactly once when you reconnect.',
      'knowledge/04-troubleshooting-and-faq.md'],
    [/librar/i,
      '**Central Digital Library & Study Commons** is in the Library Building, Ground & 1st Floor (LIB-01). Quiet study zones, group discussion rooms, printing and 24/7 digital archive access.',
      'knowledge/03-user-browsing-and-navigation.md'],
    [/cafe|food|canteen|lunch|eat/i,
      '**Student Courtyard Cafeteria** is in the Student Centre, Ground Floor (SC-CAFE) — hot meals, coffee bar, indoor and outdoor seating.',
      'knowledge/03-user-browsing-and-navigation.md'],
    [/lab/i,
      'There are three labs: **AI & Robotics Innovation Lab** (IT Tower, LAB-104), **Mobile & Cloud Systems Lab** (IT Tower, LAB-108) and **Digital Logic & Embedded Systems Lab** (Engineering Block B, B-115).',
      'knowledge/03-user-browsing-and-navigation.md']
  ];

  /* ===================================================================== */
  /* State                                                                 */
  /* ===================================================================== */

  var S = {
    mode: 'light',        /* UiPreferencesController.isDark      */
    ur: false,            /* UiPreferencesController.isRomanUrdu */
    role: 'user',         /* login role selector                 */
    locId: 'loc-lab-ai',  /* selected location                   */
    filter: 'all',
    chat: [],
    offline: false
  };

  try {
    S.mode = localStorage.getItem('cn-mode') || 'light';
    S.ur = localStorage.getItem('cn-ur') === '1';
    S.locId = localStorage.getItem('cn-loc') || S.locId;
  } catch (e) {}

  function save() {
    try {
      localStorage.setItem('cn-mode', S.mode);
      localStorage.setItem('cn-ur', S.ur ? '1' : '0');
      localStorage.setItem('cn-loc', S.locId);
    } catch (e) {}
  }

  /* UiPreferencesController.tr(en, ur) */
  function tr(en, ur) { return S.ur && ur ? ur : en; }

  function loc(id) { for (var i = 0; i < LOCATIONS.length; i++) if (LOCATIONS[i].id === id) return LOCATIONS[i]; return LOCATIONS[0]; }
  function inSection(id) { return LOCATIONS.filter(function (l) { return l.sec === id; }); }
  function initials(n) {
    var p = n.trim().split(/\s+/);
    return (p.length === 1 ? p[0][0] : p[0][0] + p[p.length - 1][0]).toUpperCase();
  }

  /* CampusColors.styleForSection */
  function secStyle(name, i) {
    var dark = S.mode === 'dark';
    var l = (name || '').toLowerCase();
    if (l.indexOf('lecture') >= 0 || l.indexOf('class') >= 0)
      return { bg: dark ? 'rgba(144,85,162,.30)' : '#e3d8f1', fg: dark ? '#d499b9' : '#2e294e', icon: 'school' };
    if (l.indexOf('exam') >= 0)
      return { bg: 'rgba(161,134,158,.22)', fg: '#a1869e', icon: 'edit_note' };
    if (l.indexOf('teacher') >= 0 || l.indexOf('office') >= 0 || l.indexOf('faculty') >= 0)
      return { bg: 'rgba(191,139,133,.22)', fg: '#bf8b85', icon: 'badge' };
    if (l.indexOf('lab') >= 0)
      return { bg: 'rgba(173,138,100,.22)', fg: '#ad8a64', icon: 'science' };
    if (l.indexOf('facilit') >= 0 || l.indexOf('library') >= 0 || l.indexOf('cafe') >= 0)
      return { bg: 'rgba(93,95,113,.18)', fg: dark ? '#e3d8f1' : '#5d5f71', icon: 'local_library' };
    var rot = [
      { bg: dark ? 'rgba(144,85,162,.30)' : '#e3d8f1', fg: dark ? '#d499b9' : '#2e294e', icon: 'school' },
      { bg: 'rgba(161,134,158,.22)', fg: '#a1869e', icon: 'edit_note' },
      { bg: 'rgba(191,139,133,.22)', fg: '#bf8b85', icon: 'badge' },
      { bg: 'rgba(173,138,100,.22)', fg: '#ad8a64', icon: 'science' },
      { bg: 'rgba(93,95,113,.18)', fg: dark ? '#e3d8f1' : '#5d5f71', icon: 'apartment' }
    ];
    return rot[(i || 0) % rot.length];
  }

  /* ===================================================================== */
  /* Helpers                                                               */
  /* ===================================================================== */

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* minimal markdown: **bold**, `code` */
  function md(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.92em">$1</code>');
  }

  function icon(n, cls) { return '<span class="mi' + (cls ? ' ' + cls : '') + '">' + n + '</span>'; }

  var root = document.getElementById('root');

  function go(screen, delay) {
    setTimeout(function () {
      if (EMBEDDED) {
        try { window.parent.postMessage({ type: 'cn-nav', screen: screen }, '*'); return; } catch (e) {}
      }
      location.href = screen + '.html';
    }, delay || 0);
  }

  function applyMode() {
    document.documentElement.setAttribute('data-mode', S.mode);
    document.body.setAttribute('data-mode', S.mode);
  }

  /* SnackBar */
  function snack(msg, kind, ms) {
    var host = document.querySelector('.snack-host');
    if (!host) {
      host = document.createElement('div');
      host.className = 'snack-host';
      root.appendChild(host);
    }
    var el = document.createElement('div');
    el.className = 'snack' + (kind ? ' ' + kind : '');
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(function () {
      el.style.transition = 'opacity .22s';
      el.style.opacity = '0';
      setTimeout(function () { el.remove(); }, 230);
    }, ms || 2600);
  }

  /* AlertDialog */
  function dialog(title, body, actions) {
    var back = document.createElement('div');
    back.className = 'dialog-back';
    var acts = actions.map(function (a, i) {
      return '<button data-i="' + i + '"' + (a.danger ? ' class="danger"' : '') + '>' + esc(a.label) + '</button>';
    }).join('');
    back.innerHTML = '<div class="dialog"><h4>' + esc(title) + '</h4><p>' + esc(body) + '</p><div class="acts">' + acts + '</div></div>';
    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      var b = e.target.closest('button[data-i]');
      if (!b) return;
      back.remove();
      var fn = actions[+b.dataset.i].on;
      if (fn) fn();
    });
    root.appendChild(back);
  }

  /* ===================================================================== */
  /* Shared widgets                                                        */
  /* ===================================================================== */

  /* Header controls: EN/UR pill, dark toggle, avatar */
  function headerCtl(who) {
    return '<button class="pill-btn ripple-host" data-act="ur">' + (S.ur ? 'UR' : 'EN') + '</button>' +
      '<button class="circle-btn ripple-host" data-act="mode">' + icon(S.mode === 'dark' ? 'light_mode' : 'dark_mode') + '</button>' +
      '<button class="avatar ripple-host" data-act="profile">' + initials(who.name) + '</button>';
  }

  /* FloatingPillNavBar */
  function navBar(items, current, orb) {
    var left = items.slice(0, 2), right = items.slice(2);
    function slot(it, idx) {
      return '<button class="nav-slot ripple-host' + (current === idx ? ' on' : '') + '" data-act="tab" data-to="' + it.to + '">' +
        icon(it.icon) + (it.badge ? '<i class="dot">' + it.badge + '</i>' : '') +
        '<span>' + esc(it.label) + '</span></button>';
    }
    return '<div class="nav-wrap"><div class="pill-nav">' +
      left.map(function (it, i) { return slot(it, i); }).join('') +
      '<div class="nav-orb-slot"><button class="nav-orb ripple-host" data-act="' + orb.act + '" title="' + esc(orb.tip) + '">' + icon(orb.icon) + '</button></div>' +
      right.map(function (it, i) { return slot(it, i + 2); }).join('') +
      '</div></div>';
  }

  function userNav(current) {
    return navBar([
      { icon: 'home', label: tr('Home', 'Home'), to: 'home' },
      { icon: 'chat_bubble', label: tr('Messages', 'Paighamat'), to: 'messages', badge: 2 },
      { icon: 'grid_view', label: tr('Browse', 'Browse'), to: 'browse' },
      { icon: 'person', label: tr('Profile', 'Profile'), to: 'profile' }
    ], current, { act: 'ask', icon: 'add', tip: 'Ask Navigator' });
  }

  function adminNav(current) {
    return navBar([
      { icon: 'home', label: tr('Dashboard', 'Dashboard'), to: 'admin-dashboard' },
      { icon: 'grid_view', label: tr('Sections', 'Hissay'), to: 'admin-sections' },
      { icon: 'chat_bubble', label: tr('Messages', 'Paighamat'), to: 'messages', badge: 2 },
      { icon: 'person', label: tr('Profile', 'Profile'), to: 'profile' }
    ], current, { act: 'tab-locations', icon: 'add', tip: 'Locations' });
  }

  /* LocationStatusBadges */
  function statusBadges(l) {
    var h = '<div class="badges">';
    h += l.route
      ? '<span class="badge-chip ok">' + icon('route') + tr('Route available', 'Rasta mojood') + '</span>'
      : '<span class="badge-chip warn">' + icon('wrong_location') + tr('No route', 'Rasta nahi') + '</span>';
    h += l.source === 'capture'
      ? '<span class="badge-chip ok">' + icon('verified') + 'On-site verified</span>'
      : '<span class="badge-chip info">' + icon('download') + 'Imported</span>';
    return h + '</div>';
  }

  function field(o) {
    return '<div class="field"><label>' + esc(o.label) + '</label>' +
      '<div class="field-box"' + (o.id ? ' data-f="' + o.id + '"' : '') + '>' + icon(o.icon) +
      '<input type="' + (o.type || 'text') + '" placeholder="' + esc(o.hint) + '"' +
      (o.value ? ' value="' + esc(o.value) + '"' : '') + (o.id ? ' id="in-' + o.id + '"' : '') + '>' +
      (o.eye ? '<button class="eye" data-act="eye">' + icon('visibility_off') + '</button>' : '') +
      '</div></div>';
  }

  function miniMap(opts) {
    opts = opts || {};
    var h = '<div class="map" style="' + (opts.style || '') + '">';
    h += '<svg viewBox="0 0 300 180" preserveAspectRatio="none">' +
      '<rect x="24" y="22" width="78" height="46" rx="6" fill="rgba(93,95,113,.14)"/>' +
      '<rect x="186" y="30" width="86" height="40" rx="6" fill="rgba(93,95,113,.14)"/>' +
      '<rect x="40" y="116" width="90" height="42" rx="6" fill="rgba(93,95,113,.14)"/>' +
      '<rect x="196" y="112" width="74" height="50" rx="6" fill="rgba(93,95,113,.14)"/>' +
      (opts.route
        ? '<path d="M70,150 L70,112 Q70,96 96,96 L168,96 Q190,96 190,74 L190,50" fill="none" stroke="#9055a2" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>'
        : '') +
      '</svg>';
    if (opts.pin) h += '<div class="map-pin" style="left:' + opts.pin[0] + '%;top:' + opts.pin[1] + '%">' + icon('location_on') + '</div>';
    if (opts.me) h += '<div class="map-me" style="left:' + opts.me[0] + '%;top:' + opts.me[1] + '%"></div>';
    (opts.labels || []).forEach(function (L) {
      h += '<div class="map-label" style="left:' + L[0] + '%;top:' + L[1] + '%">' + esc(L[2]) + '</div>';
    });
    h += (opts.extra || '') + '</div>';
    return h;
  }

  /* ===================================================================== */
  /* Ask Navigator sheet — messages_and_bot_screens.dart                   */
  /* ===================================================================== */

  function answer(q) {
    for (var i = 0; i < KB.length; i++) if (KB[i][0].test(q)) return { a: KB[i][1], src: KB[i][2] };
    return { a: 'I could not find that in the campus knowledge base. You can escalate this to a campus admin and they will reply in your **Messages** tab.', src: null };
  }

  function openAsk(seed) {
    if (document.querySelector('.sheet')) return;
    var back = document.createElement('div');
    back.className = 'sheet-back';

    var sh = document.createElement('div');
    sh.className = 'sheet';
    sh.style.height = '88%';
    sh.innerHTML =
      '<div class="grip"></div>' +
      '<div class="sheet-head">' +
        '<div class="tile-icon sm" style="background:var(--cta-gradient);color:#fff">' + icon('auto_awesome') + '</div>' +
        '<div class="grow"><div class="t-title-lg">Ask Navigator</div>' +
        '<div class="t-body-sm">' + tr('AI Campus Guide · Grounded in official docs', 'AI Campus Guide · Official guide se jawab') + '</div></div>' +
        '<button class="circle-btn ripple-host" data-act="ask-clear" title="Clear chat">' + icon('refresh') + '</button>' +
        '<button class="circle-btn ripple-host" data-act="ask-close" title="Close">' + icon('close') + '</button>' +
      '</div>' +
      '<div class="chips-row">' + SUGGESTED.map(function (q) {
        return '<button class="q-chip ripple-host" data-act="ask-q">' + esc(q) + '</button>';
      }).join('') + '</div>' +
      '<div class="sheet-body" id="chat"></div>' +
      '<div class="sheet-foot"><div class="composer">' +
        '<input id="ask-in" placeholder="' + tr('Ask about campus navigation…', 'Campus ke baray mein poochein…') + '">' +
        '<button class="send ripple-host" data-act="ask-send">' + icon('send') + '</button>' +
      '</div>' +
      '<button class="btn-text" data-act="ask-escalate" style="width:100%;margin-top:4px">' + icon('forum') +
      tr('Escalate to Campus Admin', 'Admin se rabta karein') + '</button></div>';

    back.addEventListener('click', closeAsk);
    root.appendChild(back);
    root.appendChild(sh);

    renderChat();
    if (!S.chat.length) {
      push('bot', tr(
        'Assalam-o-alaikum! I am your campus guide — ask me about rooms, labs, offices, routes or how the app works.',
        'Assalam-o-alaikum! Main aap ka campus guide hoon — kamray, labs, daftar ya rastay ke baray mein poochein.'
      ));
    }
    if (seed) setTimeout(function () { ask(seed); }, 350);
    setTimeout(function () { var i = document.getElementById('ask-in'); if (i) i.focus(); }, 320);
  }

  function closeAsk() {
    var sh = document.querySelector('.sheet'), bk = document.querySelector('.sheet-back');
    if (sh) { sh.style.transition = 'transform .22s'; sh.style.transform = 'translateY(100%)'; setTimeout(function () { sh.remove(); }, 220); }
    if (bk) { bk.style.transition = 'opacity .2s'; bk.style.opacity = '0'; setTimeout(function () { bk.remove(); }, 210); }
  }

  function push(who, text, src, pending) {
    S.chat.push({ who: who, text: text, src: src, pending: pending });
    renderChat();
  }

  function renderChat() {
    var c = document.getElementById('chat');
    if (!c) return;
    c.innerHTML = S.chat.map(function (m) {
      if (m.pending) {
        return '<div class="bubble bot" style="margin-bottom:10px"><div class="row gap10">' +
          '<span class="spin"></span><span style="font-size:13px;color:var(--blue-slate)">' +
          tr('Navigator is thinking...', 'Navigator soch raha hai...') + '</span></div></div>';
      }
      return '<div class="bubble ' + m.who + '" style="margin-bottom:10px">' + md(m.text) +
        (m.src ? '<em class="src">Retrieved from ' + esc(m.src) + '</em>' : '') + '</div>';
    }).join('');
    c.scrollTop = c.scrollHeight;
  }

  function ask(q) {
    q = (q || '').trim();
    if (!q) return;
    push('me', q);
    var inp = document.getElementById('ask-in');
    if (inp) inp.value = '';
    S.chat.push({ who: 'bot', pending: true });
    renderChat();
    setTimeout(function () {
      S.chat.pop();
      var r = answer(q);
      push('bot', r.a, r.src);
    }, 900);
  }

  /* ===================================================================== */
  /* Screens                                                               */
  /* ===================================================================== */

  var V = {};

  /* ---- IntroScreen (lib/ui/intro/intro_screen.dart) ----
     PastelWaveBackdrop + the Raasta logo lockup, the Skip pill and the
     three-dot progress indicator. The controller runs for 3200 ms and the
     active dot is (t * 6) floor % 3, so it steps every 533 ms. */
  V.splash = function () {
    setTimeout(function () { go('welcome'); }, 3200);

    setTimeout(function () {
      var dots = [].slice.call(document.querySelectorAll('.sp-dot'));
      if (!dots.length) return;
      var t0 = Date.now();
      var tick = setInterval(function () {
        var v = ((Date.now() - t0) / 3200) % 1;
        var active = Math.floor(v * 6) % 3;
        dots.forEach(function (d, i) { d.classList.toggle('on', i === active); });
        if (Date.now() - t0 > 3400) clearInterval(tick);
      }, 120);
    }, 0);

    return '<div class="splash">' +
      '<div class="splash-waves" aria-hidden="true"></div>' +

      '<div class="splash-top">' +
        '<button class="skip-pill ripple-host" data-act="skip">Skip</button>' +
      '</div>' +

      '<div class="splash-mid">' +
        '<div class="raasta-mark">' +
          '<svg viewBox="0 0 200 200" role="img" aria-label="Raasta Campus Navigator">' +
            '<defs>' +
              '<linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">' +
                '<stop offset="0%" stop-color="#b9a7e6"/>' +
                '<stop offset="48%" stop-color="#e3a7c8"/>' +
                '<stop offset="100%" stop-color="#f7c9a6"/>' +
              '</linearGradient>' +
            '</defs>' +
            '<rect x="0" y="0" width="200" height="200" rx="52" fill="url(#rg)"/>' +
            /* mortarboard, then the cap band, then the pin on top */
            '<path d="M100 30 L166 56 L100 82 L34 56 Z" fill="#2a2550"/>' +
            '<path d="M70 69 L70 83 Q100 105 130 83 L130 69 Q100 91 70 69 Z" fill="#2a2550"/>' +
            '<path d="M166 56 L166 92" stroke="#2a2550" stroke-width="5" stroke-linecap="round"/>' +
            '<circle cx="166" cy="98" r="6.5" fill="#2a2550"/>' +
            '<path d="M100 74 C78 74 60 92 60 115 C60 141 86 160 100 176 C114 160 140 141 140 115 C140 92 122 74 100 74 Z" fill="#fff" stroke="#2a2550" stroke-width="9" stroke-linejoin="round"/>' +
            '<circle cx="100" cy="116" r="22" fill="none" stroke="#2a2550" stroke-width="4"/>' +
            '<path d="M112 103 L104 121 L100 116 Z" fill="#2a2550"/>' +
            '<path d="M88 129 L96 111 L100 116 Z" fill="#2a2550"/>' +
          '</svg>' +
        '</div>' +

        '<div class="raasta-urdu">\u0631\u0627\u0633\u062a\u06c1</div>' +
        '<div class="raasta-word">RAASTA</div>' +

        '<div class="splash-tagline">Find your way around campus</div>' +
        '<div class="splash-sub">Campus Navigator \u00b7 Smart Multi-University Guide</div>' +
      '</div>' +

      '<div class="splash-dots">' +
        '<span class="sp-dot"></span><span class="sp-dot on"></span><span class="sp-dot"></span>' +
      '</div>' +
      '</div>';
  };

  /* ---- WelcomeScreen ---- */
  V.welcome = function () {
    return '<div class="scroll" style="padding:20px"><div class="col" style="min-height:100%;justify-content:space-between;gap:16px">' +
      '<div class="col" style="align-items:center">' +
        '<div class="row gap10" style="justify-content:center">' +
          '<div style="width:46px;height:46px;border-radius:14px;background:var(--cta-gradient);display:grid;place-items:center">' +
            '<svg width="24" height="26" viewBox="0 0 76 86"><path d="M38 4 L70 20 L70 52 C70 68 56 78 38 82 C20 78 6 68 6 52 L6 20 Z" fill="rgba(255,255,255,.2)" stroke="#fff" stroke-width="4"/><path d="M38 24 L50 56 L38 48 L26 56 Z" fill="#fff"/></svg>' +
          '</div>' +
          '<div style="font:800 17.5px/1.3 var(--font);color:var(--space-indigo);letter-spacing:-.25px">Campus Navigator</div>' +
        '</div>' +
        '<div class="t-display-sm" style="font-size:32px;margin-top:12px">' + tr('Welcome', 'Khush Aamdeed') + '</div>' +
        '<p class="t-body-md" style="text-align:center;max-width:330px;margin-top:6px;opacity:.86">' +
          tr('Find any room, office or lab on campus and get guided there.',
             'Campus mein koi bhi kamra, daftar ya lab dhoondein aur wahan tak rehnumai lein.') + '</p>' +
      '</div>' +

      /* CampusExplorerIllustration */
      '<div class="grow" style="display:grid;place-items:center;padding:4px 0;min-height:0">' +
        '<svg width="238" height="238" viewBox="0 0 200 200" aria-hidden="true" style="max-height:100%">' +
          '<circle cx="100" cy="100" r="82" fill="var(--lavender-veil)" opacity=".55"/>' +
          '<circle cx="100" cy="100" r="60" fill="none" stroke="#9055a2" stroke-opacity=".28" stroke-width="1.5" stroke-dasharray="5 7"/>' +
          '<path d="M44 140 Q100 118 156 140" fill="none" stroke="#9055a2" stroke-opacity=".5" stroke-width="3" stroke-dasharray="7 8" stroke-linecap="round"/>' +
          '<rect x="52" y="86" width="34" height="44" rx="4" fill="#d499b9" opacity=".75"/>' +
          '<rect x="118" y="74" width="38" height="56" rx="4" fill="#e8c1c5" opacity=".9"/>' +
          '<rect x="126" y="84" width="9" height="9" rx="2" fill="#fff" opacity=".8"/><rect x="140" y="84" width="9" height="9" rx="2" fill="#fff" opacity=".8"/>' +
          '<rect x="126" y="100" width="9" height="9" rx="2" fill="#fff" opacity=".8"/><rect x="140" y="100" width="9" height="9" rx="2" fill="#fff" opacity=".8"/>' +
          '<circle cx="100" cy="68" r="15" fill="#9055a2"/><path d="M100 58 L106 76 L100 72 L94 76 Z" fill="#fff"/>' +
          '<circle cx="100" cy="146" r="9" fill="#2e294e"/><circle cx="100" cy="146" r="17" fill="none" stroke="#2e294e" stroke-opacity=".3" stroke-width="2"/>' +
        '</svg>' +
      '</div>' +

      '<div class="col gap10">' +
        '<button class="btn-indigo ripple-host pressable" data-act="signin">' + tr('Sign in', 'Dakhil hon') + '</button>' +
        '<button class="btn-outline ripple-host pressable" data-act="signup">' + tr('Create account', 'Account banayein') + '</button>' +
        '<button class="btn-text" data-act="visitor" style="align-self:center">' + icon('explore') + tr('Continue as visitor', 'Mehmaan ke taur par') + '</button>' +
        '<button class="ripple-host" data-act="register-uni" style="text-align:left;background:rgba(255,255,255,.78);border:1px solid rgba(11,29,81,.22);border-radius:18px;padding:12px 14px;display:flex;align-items:center;gap:12px;min-height:58px">' +
          '<span style="width:38px;height:38px;border-radius:12px;background:rgba(11,29,81,.1);display:grid;place-items:center;color:var(--deep-navy);flex:none">' + icon('account_balance') + '</span>' +
          '<span class="grow"><span style="display:block;font:700 13.5px/1.3 var(--font);color:var(--deep-navy)">Want to register your university?</span>' +
          '<span style="display:block;font:500 12px/1.3 var(--font);color:var(--blue-slate);margin-top:2px">Contact our support team</span></span>' +
          '<span class="mi" style="color:var(--deep-navy);font-size:22px">chevron_right</span>' +
        '</button>' +
      '</div>' +
      '</div></div>';
  };

  /* ---- _SheetAuthScaffold wrapper ---- */
  function authScaffold(inner) {
    var admin = S.role === 'admin';
    return '<div class="col" style="height:100%;background:var(--header-wave)">' +
      '<div class="row" style="justify-content:space-between;padding:6px 16px 4px 10px;flex:none">' +
        '<button class="btn-text" data-act="back-welcome">' + icon('arrow_back') + 'Back</button>' +
        (admin ? '<span class="admin-badge">' + icon('shield') + 'Admin</span>'
               : '<span class="badge-chip frosted">' + icon('explore') + 'User</span>') +
      '</div>' +
      '<div class="grow" style="min-height:0;background:var(--surface);border-radius:28px 28px 0 0;box-shadow:0 -6px 24px rgba(46,41,78,.12);overflow:hidden">' +
        '<div class="scroll" style="padding:22px 20px 28px">' + inner + '</div>' +
      '</div></div>';
  }

  /* ---- Login sheet ---- */
  V.login = function () {
    var admin = S.role === 'admin';
    return authScaffold(
      '<div class="t-display-sm" style="font-size:26px">' + tr('Sign in', 'Dakhil hon') + '</div>' +
      '<div class="mt16 role-pill" data-role="' + S.role + '">' +
        '<div class="thumb"></div>' +
        '<button class="role-tab' + (!admin ? ' on' : '') + '" data-act="role" data-role="user">' + icon('explore') + '<strong>User</strong><span>Student or visitor</span></button>' +
        '<button class="role-tab' + (admin ? ' on' : '') + '" data-act="role" data-role="admin">' + icon('admin_panel_settings') + '<strong>Admin</strong><span>University admin</span></button>' +
      '</div>' +

      '<div class="mt18">' + field({ label: admin ? 'Official email' : 'Email', hint: admin ? 'focal.person@wah.comsats.edu.pk' : 'areesha.khan@wah.comsats.edu.pk', icon: 'mail', id: 'email', type: 'email', value: admin ? 'focal.person@wah.comsats.edu.pk' : 'areesha.khan@wah.comsats.edu.pk' }) + '</div>' +
      '<div class="mt12">' + field({ label: 'Password', hint: 'Enter your password', icon: 'lock', id: 'pw', type: 'password', eye: true, value: 'Campus@2026' }) + '</div>' +

      '<div class="row mt12" style="justify-content:space-between">' +
        '<button class="row gap8" data-act="remember"><span class="check on">' + icon('check') + '</span><span class="t-body-md">Remember me</span></button>' +
        '<button class="btn-text" data-act="forgot" style="min-height:40px;color:var(--amethyst)">Forgot password?</button>' +
      '</div>' +

      '<div class="mt16"><button class="gpill ripple-host pressable' + (admin ? ' admin' : '') + '" data-act="do-login">' +
        (admin ? 'Sign in as Admin' : 'Sign in') + '</button></div>' +

      (admin
        ? '<div class="mt16 info-banner"><div class="row gap10">' + icon('verified_user') +
          '<p class="grow">Admin accounts are issued by our support team after verification.</p></div>' +
          '<div style="text-align:right"><button class="btn-text" data-act="register-uni" style="color:var(--amethyst);min-height:40px">' +
          icon('account_balance') + 'Register your university</button></div></div>'
        : '<div class="mt16 divider-label">or</div>' +
          '<div class="mt12"><button class="google-btn ripple-host pressable" data-act="google">' +
            '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M45 24c0-1.6-.1-2.7-.4-4H24v7.5h12c-.2 2-1.5 5-4.4 7l6.7 5.2C42.2 36 45 30.6 45 24z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-6.9-5.4c-1.9 1.3-4.4 2.2-7.6 2.2-5.8 0-10.7-3.8-12.5-9.1l-7.1 5.5C8 40.3 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.5 28.4c-.5-1.4-.7-2.9-.7-4.4s.3-3 .7-4.4l-7.1-5.5C2.9 17 2 20.4 2 24s.9 7 2.4 9.9l7.1-5.5z"/><path fill="#EA4335" d="M24 10.6c3.3 0 6.1 1.1 8.4 3.3l6.1-6.1C34.9 4.3 29.9 2 24 2 15.4 2 8 7.7 4.4 14.1l7.1 5.5C13.3 14.4 18.2 10.6 24 10.6z"/></svg>' +
            'Continue with Google</button></div>' +
          '<div class="row mt16 gap6" style="justify-content:center"><span class="t-body-md muted">New here?</span>' +
          '<button data-act="signup" style="font:700 14px/1 var(--font);color:var(--amethyst)">Create account</button></div>')
    );
  };

  /* ---- Sign-up sheet (user only) ---- */
  V.signup = function () {
    return authScaffold(
      '<span class="badge-chip info" style="border:1px solid rgba(144,85,162,.3)">' + icon('person') + 'Account type: User</span>' +
      '<div class="t-display-sm mt12" style="font-size:26px">Create account</div>' +
      '<div class="mt16">' + field({ label: 'Full name', hint: 'Areesha Khan', icon: 'person', id: 'name', value: 'Areesha Khan' }) + '</div>' +
      '<div class="mt12">' + field({ label: 'Email', hint: 'areesha.khan@wah.comsats.edu.pk', icon: 'mail', id: 'email2', type: 'email', value: 'areesha.khan@wah.comsats.edu.pk' }) + '</div>' +
      '<div class="mt12">' + field({ label: 'Password', hint: 'At least 6 characters', icon: 'lock', id: 'pw2', type: 'password', eye: true, value: 'Campus@2026' }) + '</div>' +
      '<div class="mt8 pw-bar"><i class="on" style="background:var(--success)"></i><i class="on" style="background:var(--success)"></i><i class="on" style="background:var(--success)"></i></div>' +
      '<div class="mt12">' + field({ label: 'Confirm password', hint: 'Re-enter password', icon: 'lock_reset', id: 'pw3', type: 'password', eye: true, value: 'Campus@2026' }) + '</div>' +
      '<button class="row gap10 mt16" data-act="terms" style="text-align:left"><span class="check on">' + icon('check') + '</span>' +
        '<span class="t-body-md grow">I agree to the Campus Navigator terms and privacy policy.</span></button>' +
      '<div class="mt16"><button class="gpill ripple-host pressable" data-act="do-signup">Create account</button></div>' +
      '<div class="mt16 divider-label">or</div>' +
      '<div class="mt12"><button class="google-btn ripple-host pressable" data-act="google">' +
        '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M45 24c0-1.6-.1-2.7-.4-4H24v7.5h12c-.2 2-1.5 5-4.4 7l6.7 5.2C42.2 36 45 30.6 45 24z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-6.9-5.4c-1.9 1.3-4.4 2.2-7.6 2.2-5.8 0-10.7-3.8-12.5-9.1l-7.1 5.5C8 40.3 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.5 28.4c-.5-1.4-.7-2.9-.7-4.4s.3-3 .7-4.4l-7.1-5.5C2.9 17 2 20.4 2 24s.9 7 2.4 9.9l7.1-5.5z"/><path fill="#EA4335" d="M24 10.6c3.3 0 6.1 1.1 8.4 3.3l6.1-6.1C34.9 4.3 29.9 2 24 2 15.4 2 8 7.7 4.4 14.1l7.1 5.5C13.3 14.4 18.2 10.6 24 10.6z"/></svg>' +
        'Sign up with Google</button></div>' +
      '<div class="row mt16 gap6" style="justify-content:center"><span class="t-body-md muted">Already have an account?</span>' +
        '<button data-act="signin" style="font:700 14px/1 var(--font);color:var(--amethyst)">Sign in</button></div>' +
      '<div class="row mt8" style="justify-content:center"><button class="btn-text" data-act="register-uni" style="color:var(--amethyst);font-size:12.5px">' +
        icon('account_balance') + 'University admin? Register your university</button></div>'
    );
  };

  /* ---- UserHomeTab ---- */
  V.home = function () {
    var first = USER.name.split(' ')[0];
    var recents = [loc('loc-lab-ai'), loc('loc-fac-lib'), loc('loc-lr-204')];
    var shown = S.filter === 'all' ? SECTIONS : SECTIONS.filter(function (x) { return x.id === S.filter; });

    function secCard(sec, i) {
      var st = secStyle(sec.name, i);
      return '<button class="sec-card ripple-host pressable" data-act="section" data-id="' + sec.id + '">' +
        '<span class="top">' +
          '<span class="tile-icon" style="background:' + st.bg + ';color:' + st.fg + '">' + icon(st.icon) + '</span>' +
          '<span class="arrow">' + icon('north_east') + '</span>' +
        '</span>' +
        '<span><span class="nm">' + esc(sec.name) + '</span>' +
        '<span class="ct">' + inSection(sec.id).length + ' ' + tr('locations', 'maqamat') + '</span></span>' +
        '</button>';
    }

    function rvCard(l, i) {
      var st = secStyle(l.secName, i);
      var walk = [3, 5, 2, 6, 4][i % 5];
      return '<div class="rv-card">' +
        '<div class="row gap10">' +
          '<span class="tile-icon sm" style="background:' + st.bg + ';color:' + st.fg + '">' + icon(st.icon) + '</span>' +
          '<span class="grow" style="min-width:0">' +
            (l.route
              ? '<span class="badge-chip ok">' + icon('route') + tr('Route available', 'Rasta mojood') + '</span>'
              : '<span class="badge-chip warn">' + icon('wrong_location') + tr('No route', 'Rasta nahi') + '</span>') +
          '</span>' +
          '<button class="bookmark ripple-host" data-act="bookmark" title="Save">' + icon('bookmark_border') + '</button>' +
        '</div>' +
        '<button data-act="loc" data-id="' + l.id + '" style="text-align:left;width:100%">' +
          '<span class="t-title-md" style="display:block">' + esc(l.name) + '</span>' +
          '<span class="line" style="margin-top:5px">' + icon('apartment') +
            '<span>' + esc(l.building + ', ' + l.floor) + '</span></span>' +
          '<span class="line" style="margin-top:3px">' + icon('meeting_room') +
            '<span>' + esc(l.room + ' \u00b7 ' + l.secName) + '</span></span>' +
        '</button>' +
        '<div class="foot">' +
          '<span class="walk">' + icon('directions_walk') + walk + ' ' + tr('min walk', 'minute paidal') + '</span>' +
          '<button class="goto ripple-host pressable" data-act="go-nav" data-id="' + l.id + '">' +
            tr('Go', 'Chalein') + icon('near_me') + '</button>' +
        '</div>' +
        '</div>';
    }

    return '<div class="scroll pb-nav">' +
      '<div class="wave-header" style="padding-bottom:22px">' +

        '<div class="appbar">' +
          '<span class="logo">' +
            '<svg viewBox="0 0 76 86" aria-hidden="true"><path d="M38 4 L70 20 L70 52 C70 68 56 78 38 82 C20 78 6 68 6 52 L6 20 Z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="5"/><path d="M38 24 L50 56 L38 48 L26 56 Z" fill="#fff"/></svg>' +
          '</span>' +
          '<span class="wordmark grow ell">Campus Navigator</span>' +
          '<button class="pill-btn ripple-host" data-act="ur">' + (S.ur ? 'UR' : 'EN') + '</button>' +
          '<button class="circle-btn ripple-host" data-act="mode" style="width:34px;height:34px">' +
            icon(S.mode === 'dark' ? 'light_mode' : 'dark_mode') + '</button>' +
        '</div>' +

        '<div class="row gap12 mt16">' +
          '<span class="avatar-wrap"><span class="avatar" style="width:48px;height:48px;font-size:16px">' +
            initials(USER.name) + '</span><span class="online"></span></span>' +
          '<div class="grow" style="min-width:0">' +
            '<div class="uni-name ell">' + esc(UNIVERSITY) + '</div>' +
            '<div class="t-display-sm ell" style="margin-top:1px">' +
              tr('Good morning, ' + first, 'Subah bakhair, ' + first) + '</div>' +
          '</div>' +
          '<button class="circle-btn bell ripple-host" data-act="notifications">' +
            icon('notifications') + '<span class="ping"></span></button>' +
        '</div>' +

        '<div class="mt12"><span class="sync-strip">' + icon(S.offline ? 'cloud_off' : 'cloud_done') +
          '<span class="ell">' + (S.offline
            ? tr('Offline \u00b7 showing cached campus data', 'Offline \u00b7 mehfooz data')
            : tr('Campus map synced 2h ago', 'Campus map 2 ghante pehle sync hua')) + '</span></span></div>' +

        '<div class="search-pill mt16">' + icon('search') +
          '<button class="grow ell" data-act="search" style="text-align:left;font:400 14px/1 var(--font);color:var(--blue-slate)">' +
            tr('Search rooms, teachers, facilities', 'Kamray, asatiza ya sahuliyat talash karein') + '</button>' +
          '<button class="mic ripple-host" data-act="voice" title="Voice search">' + icon('mic') + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="pad">' +
        '<div class="rail">' +
          '<button class="chip ripple-host' + (S.filter === 'all' ? ' on' : '') + '" data-act="filter" data-id="all">' +
            icon('apps') + tr('All', 'Tamam') + '</button>' +
          SECTIONS.map(function (x, i) {
            return '<button class="chip ripple-host' + (S.filter === x.id ? ' on' : '') + '" data-act="filter" data-id="' + x.id + '">' +
              icon(secStyle(x.name, i).icon) + esc(x.name) + '</button>';
          }).join('') +
        '</div>' +

        '<div class="ask-hero mt18">' +
          '<span class="eyebrow"><i></i>Campus AI</span>' +
          '<h3>' + tr('Need quick directions?', 'Rasta chahiye?') + '</h3>' +
          '<p>' + tr('Ask how the app works, or find any lecture hall, lab or faculty office in seconds.',
                     'Poochein app kaise chalti hai, ya koi bhi lecture hall, lab ya daftar secondon mein dhoondein.') + '</p>' +
          '<button class="cta ripple-host pressable" data-act="ask">' + icon('auto_awesome') + 'Ask Navigator</button>' +
        '</div>' +

        '<div class="sec-head mt24"><h2>' + tr('Campus Sections', 'Campus ke Hissay') + '</h2>' +
          '<button data-act="tab" data-to="browse">' + tr('Explore all', 'Sab dekhein') + '</button></div>' +
        '<div class="grid2 mt12">' + shown.map(function (x) {
          return secCard(x, SECTIONS.indexOf(x));
        }).join('') + '</div>' +

        '<div class="sec-head mt24"><h2>' + tr('Recently viewed', 'Haal hi mein dekhe gaye') + '</h2>' +
          '<button data-act="tab" data-to="browse">' + tr('View map', 'Naqsha dekhein') + '</button></div>' +
        '<div class="col gap12 mt12">' + recents.map(rvCard).join('') + '</div>' +
      '</div></div>' + userNav(0);
  };

  /* ---- UserBrowseTab ---- */
  V.browse = function () {
    var list = S.filter === 'all' ? LOCATIONS : inSection(S.filter);
    return '<div class="scroll pb-nav">' +
      '<div class="wave-header">' +
        '<div class="row gap8"><div class="grow"><div class="t-title-lg">' + tr('Browse Campus', 'Campus Dekhein') + '</div>' +
        '<div class="uni-name" style="margin-top:2px">' + LOCATIONS.length + ' ' + tr('locations', 'maqamat') + ' · ' + SECTIONS.length + ' ' + tr('sections', 'hissay') + '</div></div>' +
        headerCtl(USER) + '</div>' +
        '<div class="row gap8 mt16" style="overflow-x:auto;padding-bottom:2px">' +
          '<button class="q-chip ripple-host" data-act="filter" data-id="all" style="' + (S.filter === 'all' ? 'background:var(--amethyst);color:#fff' : '') + '">' + tr('All', 'Tamam') + '</button>' +
          SECTIONS.map(function (s) {
            return '<button class="q-chip ripple-host" data-act="filter" data-id="' + s.id + '" style="' + (S.filter === s.id ? 'background:var(--amethyst);color:#fff' : '') + '">' + esc(s.name) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="pad col gap12">' + list.map(function (l, i) {
        var st = secStyle(l.secName, i);
        return '<button class="list-card ripple-host pressable" data-act="loc" data-id="' + l.id + '">' +
          '<span class="tile-icon sm" style="background:' + st.bg + ';color:' + st.fg + '">' + icon(st.icon) + '</span>' +
          '<span class="grow" style="min-width:0">' +
            '<span class="t-title-md ell" style="display:block">' + esc(l.name) + '</span>' +
            '<span class="t-body-sm ell" style="display:block;margin-top:2px">' + esc([l.building, l.floor, l.room].join(' · ')) + '</span>' +
          '</span>' +
          (l.route ? '<span class="mi" style="font-size:18px;color:var(--success)">route</span>'
                   : '<span class="mi" style="font-size:18px;color:var(--camel)">wrong_location</span>') +
          '</button>';
      }).join('') + '</div></div>' + userNav(2);
  };

  /* ---- LocationDetailsScreen ---- */
  V.location = function () {
    var l = loc(S.locId);
    var st = secStyle(l.secName, 0);
    return '<div class="scroll">' +
      '<div class="hero-head">' +
        '<div class="row" style="justify-content:space-between">' +
          '<button class="circle-btn ripple-host" data-act="back-home">' + icon('arrow_back') + '</button>' +
          '<div class="row gap6">' +
            '<button class="pill-btn ripple-host" data-act="ur">' + (S.ur ? 'UR' : 'EN') + '</button>' +
            '<button class="circle-btn ripple-host" data-act="mode">' + icon(S.mode === 'dark' ? 'light_mode' : 'dark_mode') + '</button>' +
            '<button class="circle-btn ripple-host" data-act="share">' + icon('share') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="row gap12 mt18" style="align-items:flex-start">' +
          '<span style="width:64px;height:64px;border-radius:20px;background:var(--camel);color:var(--on-camel);display:grid;place-items:center;flex:none;box-shadow:var(--card-shadow)">' +
            '<span class="mi" style="font-size:32px">' + st.icon + '</span></span>' +
          '<div class="grow" style="min-width:0">' +
            '<span style="display:inline-block;background:var(--card);color:var(--amethyst);border-radius:999px;padding:3px 12px;font:600 12px/1.4 var(--font)">' + esc(l.secName) + '</span>' +
            '<div class="t-display-lg" style="margin-top:6px">' + esc(l.name) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="pad">' +
        statusBadges(l) +

        '<div class="card mt18">' +
          '<div class="meta-row">' + icon('apartment') + '<div class="grow"><div class="lbl">' + tr('Building', 'Imarat (Building)') + '</div><div class="val">' + esc(l.building) + '</div></div></div>' +
          '<div class="hr"></div>' +
          '<div class="meta-row">' + icon('layers') + '<div class="grow"><div class="lbl">' + tr('Floor', 'Manzil (Floor)') + '</div><div class="val">' + esc(l.floor) + '</div></div></div>' +
          '<div class="hr"></div>' +
          '<div class="meta-row">' + icon('meeting_room') + '<div class="grow"><div class="lbl">' + tr('Room number', 'Kamra number') + '</div><div class="val">' + esc(l.room) + '</div></div></div>' +
        '</div>' +

        '<div class="t-title-md mt20">' + tr('Keywords & Faculty', 'Asatiza aur Keywords') + '</div>' +
        '<div class="row gap8 mt8" style="flex-wrap:wrap">' + l.kw.map(function (k) {
          return '<span class="kw-chip">' + esc(k) + '</span>';
        }).join('') + '</div>' +

        '<div class="t-title-md mt20">' + tr('About this location', 'Is jagah ke baray mein') + '</div>' +
        '<p class="t-body-md mt8" style="color:var(--blue-slate)">' + esc(l.desc) + '</p>' +

        '<div class="card mt20" style="padding:8px">' +
          '<div style="border-radius:16px;overflow:hidden">' +
            miniMap({
              style: 'height:170px',
              pin: [50, 46],
              labels: [[22, 26, l.building], [78, 76, 'Main Gate']],
              extra: '<button class="ripple-host" data-act="navigate" style="position:absolute;inset:0;width:100%"></button>' +
                     '<span style="position:absolute;right:10px;bottom:10px;background:var(--card);border-radius:999px;padding:5px 12px;font:600 12px/1.3 var(--font);box-shadow:var(--card-shadow)">' +
                     tr('Tap to expand', 'Naqsha barra karein') + '</span>'
            }) +
          '</div>' +
        '</div>' +
        '<div style="height:20px"></div>' +
      '</div></div>' +

      '<div class="sticky-cta"><button class="gpill ripple-host pressable" data-act="navigate">' +
        icon('navigation') + tr('Navigate', 'Rasta Shuru Karein') + '</button></div>';
  };

  /* ---- ActiveNavigationScreen ---- */
  var NAV = {
    sim: false,
    stepIdx: 1,
    steps: [
      { i: 'straight', t: 'Head north from Main Gate', d: 60 },
      { i: 'turn_left', t: 'Turn left at Central Lawn pathway', d: 40 },
      { i: 'stairs', t: 'Take the IT Tower staircase to 1st Floor', d: 30 },
      { i: 'turn_right', t: 'Turn right in the corridor towards LAB-104', d: 25 }
    ],
    start: 'My location (GPS)'
  };

  V.navigation = function () {
    var l = loc(S.locId);
    var cur = NAV.steps[NAV.stepIdx];
    var remaining = NAV.steps.slice(NAV.stepIdx).reduce(function (a, s) { return a + s.d; }, 0);
    var mins = Math.max(1, Math.round(remaining / 1.3 / 60));

    return '<div class="col" style="height:100%">' +
      '<div class="row gap10" style="padding:12px 16px;flex:none;background:var(--surface);z-index:5">' +
        '<button class="circle-btn ripple-host" data-act="back-loc">' + icon('arrow_back') + '</button>' +
        '<div class="grow" style="min-width:0"><div class="t-title-md ell">' + tr('Active Route', 'Rasta Jari') + '</div>' +
        '<div class="t-body-sm ell">' + esc(l.name) + '</div></div>' +
        '<button class="circle-btn ripple-host" data-act="mode">' + icon(S.mode === 'dark' ? 'light_mode' : 'dark_mode') + '</button>' +
      '</div>' +

      '<div class="grow" style="position:relative;min-height:0">' +
        miniMap({
          style: 'position:absolute;inset:0',
          route: true, pin: [63, 28], me: [23, 83],
          labels: [[21, 25, 'Academic Block A'], [76, 28, 'IT Tower'], [28, 88, 'Main Gate'], [55, 56, 'Central Lawn']],
          extra:
            '<div class="map-ctl" style="right:12px;top:72px">' +
              '<button data-act="zoom-in" title="Zoom in">' + icon('add') + '</button>' +
              '<button data-act="zoom-out" title="Zoom out">' + icon('remove') + '</button>' +
              '<button data-act="recenter" title="Recenter">' + icon('my_location') + '</button>' +
            '</div>'
        }) +

        /* current step card */
        '<div class="card" style="position:absolute;left:12px;right:12px;top:12px;padding:14px">' +
          '<div class="row gap12">' +
            '<span class="tile-icon sm" style="background:var(--cta-gradient);color:#fff">' + icon(cur.i === 'straight' ? 'straight' : cur.i) + '</span>' +
            '<span class="grow" style="min-width:0">' +
              '<span class="t-label-sm" style="display:block">' + tr('In ' + cur.d + ' m', cur.d + ' m baad') + ' · ' + tr('Step', 'Qadam') + ' ' + (NAV.stepIdx + 1) + '/' + NAV.steps.length + '</span>' +
              '<span class="t-title-md" style="display:block;margin-top:2px">' + esc(cur.t) + '</span>' +
            '</span>' +
            '<button class="circle-btn ripple-host" data-act="next-step" title="Next step">' + icon('skip_next') + '</button>' +
          '</div>' +
          (NAV.sim ? '<div class="row gap8 mt12"><span class="badge-chip ok">' + icon('directions_run') + tr('Simulation running · 10×', 'Simulation chal raha hai · 10×') + '</span></div>' : '') +
        '</div>' +
      '</div>' +

      /* bottom sheet: starting point, ETA, actions */
      '<div style="flex:none;background:var(--card);border-radius:28px 28px 0 0;box-shadow:0 -8px 28px rgba(46,41,78,.14);padding:14px 16px 16px">' +
        '<div class="grip" style="margin:0 auto 12px"></div>' +
        '<button class="row gap12 ripple-host" data-act="start-point" style="width:100%;text-align:left">' +
          '<span class="tile-icon sm" style="background:rgba(144,85,162,.14);color:var(--amethyst)">' + icon('trip_origin') + '</span>' +
          '<span class="grow" style="min-width:0"><span class="t-body-sm" style="display:block">' + tr('Starting point', 'Shuru ki jagah') + '</span>' +
          '<span class="t-title-md ell" style="display:block">' + esc(NAV.start) + '</span></span>' +
          '<span class="mi" style="color:var(--amethyst)">expand_more</span>' +
        '</button>' +

        '<div class="row gap12 mt12" style="justify-content:space-between">' +
          '<span><span class="t-display-sm">' + mins + ' min</span><span class="t-body-sm"> ' + tr('remaining', 'baqi') + '</span></span>' +
          '<span class="t-body-sm">' + remaining + ' m · ' + tr('Steps', 'Qadam') + ' ' + (NAV.stepIdx + 1) + '/' + NAV.steps.length + '</span>' +
        '</div>' +

        '<div class="row gap8 mt12">' +
          '<button class="google-btn ripple-host pressable grow" data-act="sim" style="min-height:46px">' +
            icon(NAV.sim ? 'stop_circle' : 'directions_run') +
            (NAV.sim ? tr('Stop simulation', 'Simulation rokein') : tr('Simulate walk', 'Simulate chalayein')) + '</button>' +
          '<button class="circle-btn ripple-host" data-act="recalc" title="Recalculate" style="width:46px;height:46px">' + icon('refresh') + '</button>' +
        '</div>' +

        '<div class="mt12"><button class="gpill ripple-host pressable" data-act="finish">' +
          icon('flag') + tr('Finish Navigation', 'Mukammal Karein') + '</button></div>' +
      '</div></div>';
  };

  /* ---- MessagesInboxTab ---- */
  V.messages = function () {
    var threads = [
      { who: 'Campus Admin · COMSATS Wah', sub: 'Block B entrance closed', last: 'The east entrance reopens on Monday — use the courtyard door until then.', when: '5h', unread: 1 },
      { who: 'Campus Admin · COMSATS Wah', sub: 'Missing room C-305', last: 'Added AI & Data Science Faculty Offices to Teachers\' Offices. Route coming soon.', when: '2d', unread: 1 },
      { who: 'Ask Navigator (escalated)', sub: 'Exam hall allocation', last: 'Your question was escalated — an admin will reply here.', when: '4d', unread: 0 }
    ];
    return '<div class="scroll pb-nav">' +
      '<div class="wave-header">' +
        '<div class="row gap8"><div class="grow"><div class="t-title-lg">' + tr('Messages', 'Paighamat') + '</div>' +
        '<div class="uni-name" style="margin-top:2px">' + tr('Ask about missing rooms, exam halls, or route updates.', 'Kamray, exam hall ya rastay ke baray mein poochein.') + '</div></div>' +
        headerCtl(USER) + '</div>' +
      '</div>' +
      '<div class="pad col gap12">' +
        '<button class="gpill ripple-host pressable" data-act="new-thread">' + icon('add_comment') + tr('Contact Admin', 'Admin se rabta karein') + '</button>' +
        threads.map(function (t, i) {
          return '<button class="thread-row ripple-host pressable" data-act="thread" data-i="' + i + '">' +
            '<span class="tile-icon sm" style="background:var(--lavender-veil);color:var(--space-indigo)">' + icon('support_agent') + '</span>' +
            '<span class="grow" style="min-width:0">' +
              '<span class="row gap8"><span class="t-title-md ell grow">' + esc(t.sub) + '</span>' +
              '<span class="t-label-sm">' + t.when + '</span></span>' +
              '<span class="t-body-sm ell" style="display:block;margin-top:2px">' + esc(t.who) + '</span>' +
              '<span class="t-body-md ell" style="display:block;margin-top:4px;color:var(--on-surface-muted)">' + esc(t.last) + '</span>' +
            '</span>' +
            (t.unread ? '<span style="width:9px;height:9px;border-radius:999px;background:var(--error);flex:none;margin-top:6px"></span>' : '') +
            '</button>';
        }).join('') +
      '</div></div>' + userNav(1);
  };

  /* ---- ProfileTab ---- */
  V.profile = function () {
    return '<div class="scroll pb-nav">' +
      '<div class="wave-header">' +
        '<div class="row gap8"><div class="grow"><div class="t-title-lg">' + tr('Profile', 'Profile') + '</div></div>' +
        '<button class="pill-btn ripple-host" data-act="ur">' + (S.ur ? 'UR' : 'EN') + '</button>' +
        '<button class="circle-btn ripple-host" data-act="mode">' + icon(S.mode === 'dark' ? 'light_mode' : 'dark_mode') + '</button></div>' +
        '<div class="row gap12 mt18">' +
          '<span class="avatar" style="width:62px;height:62px;font-size:20px">' + initials(USER.name) + '</span>' +
          '<span class="grow" style="min-width:0"><span class="t-title-lg ell" style="display:block">' + esc(USER.name) + '</span>' +
          '<span class="t-body-sm ell" style="display:block">' + esc(USER.email) + '</span>' +
          '<span class="badge-chip info" style="margin-top:6px">' + icon('person') + 'User</span></span>' +
        '</div>' +
      '</div>' +
      '<div class="pad col gap12">' +
        '<div class="card" style="padding:4px 16px">' +
          '<div class="meta-row" style="padding:14px 0">' + icon('account_balance') +
            '<div class="grow"><div class="val">' + tr('University Campus', 'University Campus') + '</div>' +
            '<div class="lbl">' + esc(UNIVERSITY) + '</div></div>' + icon('swap_horiz') + '</div>' +
          '<div class="hr" style="margin:0"></div>' +
          '<button class="meta-row" data-act="mode" style="padding:14px 0;width:100%;text-align:left">' + icon('dark_mode') +
            '<div class="grow"><div class="val">' + tr('Dark Mode', 'Dark Mode (Raat ka Rang)') + '</div></div>' +
            '<span style="width:44px;height:26px;border-radius:999px;background:' + (S.mode === 'dark' ? 'var(--amethyst)' : 'var(--outline)') + ';position:relative;flex:none">' +
            '<span style="position:absolute;top:3px;left:' + (S.mode === 'dark' ? '21px' : '3px') + ';width:20px;height:20px;border-radius:999px;background:#fff;transition:left .18s"></span></span></button>' +
          '<div class="hr" style="margin:0"></div>' +
          '<button class="meta-row" data-act="ur" style="padding:14px 0;width:100%;text-align:left">' + icon('translate') +
            '<div class="grow"><div class="val">' + tr('Roman Urdu', 'Roman Urdu (Zaban)') + '</div></div>' +
            '<span style="width:44px;height:26px;border-radius:999px;background:' + (S.ur ? 'var(--amethyst)' : 'var(--outline)') + ';position:relative;flex:none">' +
            '<span style="position:absolute;top:3px;left:' + (S.ur ? '21px' : '3px') + ';width:20px;height:20px;border-radius:999px;background:#fff;transition:left .18s"></span></span></button>' +
        '</div>' +
        '<button class="list-card ripple-host" data-act="ask">' + icon('auto_awesome') +
          '<span class="grow t-title-md">Ask Navigator</span>' + icon('chevron_right') + '</button>' +
        '<button class="list-card ripple-host" data-act="switch-admin">' + icon('admin_panel_settings') +
          '<span class="grow t-title-md">Open Admin experience</span>' + icon('chevron_right') + '</button>' +
        '<button class="list-card ripple-host" data-act="signout" style="color:var(--error)">' + icon('logout') +
          '<span class="grow t-title-md">' + tr('Sign out', 'Sign out karein') + '</span></button>' +
      '</div></div>' + userNav(3);
  };

  /* ---- AdminDashboardTab ---- */
  V['admin-dashboard'] = function () {
    var routes = LOCATIONS.filter(function (l) { return l.route; }).length;
    return '<div class="scroll pb-nav">' +
      '<div class="wave-header">' +
        '<div class="row gap8">' +
          '<div class="grow"><div class="row gap8"><div class="t-title-lg">' + tr('Campus Admin', 'Campus Intizamia') + '</div>' +
          '<span class="admin-badge">' + icon('shield') + 'Admin</span></div>' +
          '<div class="uni-name ell" style="margin-top:2px">' + esc(UNIVERSITY) + '</div></div>' +
          headerCtl(ADMIN) +
        '</div>' +
      '</div>' +
      '<div class="pad">' +
        '<div class="grid2">' +
          '<div class="stat"><span class="mi" style="font-size:20px;color:var(--amethyst)">grid_view</span><span class="v">' + SECTIONS.length + '</span><span class="l">' + tr('Sections', 'Hissay') + '</span></div>' +
          '<div class="stat"><span class="mi" style="font-size:20px;color:var(--camel)">place</span><span class="v">' + LOCATIONS.length + '</span><span class="l">' + tr('Locations', 'Maqamat') + '</span></div>' +
          '<div class="stat"><span class="mi" style="font-size:20px;color:var(--success)">route</span><span class="v">' + routes + '</span><span class="l">' + tr('Routes recorded', 'Rastay darj') + '</span></div>' +
          '<div class="stat"><span class="mi" style="font-size:20px;color:var(--error)">forum</span><span class="v">2</span><span class="l">' + tr('Open messages', 'Khulay paighamat') + '</span></div>' +
        '</div>' +

        '<div class="t-title-lg mt24">' + tr('Quick actions', 'Fauri Iqdamaat') + '</div>' +
        '<div class="grid2 mt12" style="grid-template-columns:repeat(4,1fr);gap:8px">' +
          '<button class="quick ripple-host pressable" data-act="capture">' + icon('my_location') + '<span>' + tr('Capture Location', 'Maqam Capture') + '</span></button>' +
          '<button class="quick ripple-host pressable" data-act="add-section">' + icon('add') + '<span>' + tr('Add Section', 'Section Shamil') + '</span></button>' +
          '<button class="quick ripple-host pressable" data-act="tab-locations">' + icon('add_location_alt') + '<span>' + tr('Add Location', 'Maqam Shamil') + '</span></button>' +
          '<button class="quick ripple-host pressable" data-act="ask">' + icon('auto_awesome') + '<span>Ask Navigator</span></button>' +
        '</div>' +

        '<div class="card mt24" style="border:1px solid var(--camel);background:rgba(173,138,100,.1)">' +
          '<div class="row gap10">' + icon('sync_problem') +
            '<span class="t-title-md grow">Pending sync (1)</span>' +
            '<button class="btn-text" data-act="retry-sync" style="min-height:36px;color:var(--amethyst)">' + icon('sync') + 'Retry All</button>' +
          '</div>' +
          '<div class="row gap10 mt12"><span class="tile-icon sm" style="background:rgba(173,138,100,.22);color:var(--camel)">' + icon('place') + '</span>' +
            '<span class="grow"><span class="t-title-sm" style="display:block">Sports Complex Reception</span>' +
            '<span class="t-body-sm">Captured offline · ±8 m · queued by session UUID</span></span></div>' +
        '</div>' +

        '<div class="t-title-lg mt24">' + tr('Recent locations', 'Haal ke maqamat') + '</div>' +
        '<div class="col gap12 mt12">' + LOCATIONS.slice(9, 12).map(function (l, i) {
          var st = secStyle(l.secName, i);
          return '<button class="list-card ripple-host pressable" data-act="loc" data-id="' + l.id + '">' +
            '<span class="tile-icon sm" style="background:' + st.bg + ';color:' + st.fg + '">' + icon(st.icon) + '</span>' +
            '<span class="grow" style="min-width:0"><span class="t-title-md ell" style="display:block">' + esc(l.name) + '</span>' +
            '<span class="t-body-sm ell" style="display:block">' + esc(l.room + ' · ' + l.building) + '</span></span>' +
            (l.source === 'capture' ? '<span class="badge-chip ok">' + icon('verified') + '</span>' : '') +
            '</button>';
        }).join('') + '</div>' +
      '</div></div>' + adminNav(0);
  };

  /* ---- AdminSectionsTab ---- */
  V['admin-sections'] = function () {
    return '<div class="scroll pb-nav">' +
      '<div class="wave-header">' +
        '<div class="row gap8"><div class="grow"><div class="t-title-lg">' + tr('Sections', 'Hissay') + '</div>' +
        '<div class="uni-name" style="margin-top:2px">' + SECTIONS.length + ' sections · ' + LOCATIONS.length + ' locations</div></div>' +
        headerCtl(ADMIN) + '</div>' +
      '</div>' +
      '<div class="pad col gap12">' +
        '<button class="gpill ripple-host pressable admin" data-act="add-section">' + icon('add') + tr('Add Section', 'Section Shamil Karein') + '</button>' +
        SECTIONS.map(function (s, i) {
          var st = secStyle(s.name, i);
          return '<div class="card"><div class="row gap12">' +
            '<span class="tile-icon" style="background:' + st.bg + ';color:' + st.fg + '">' + icon(st.icon) + '</span>' +
            '<span class="grow" style="min-width:0"><span class="t-title-md" style="display:block">' + esc(s.name) + '</span>' +
            '<span class="t-body-sm" style="display:block;margin-top:2px">' + inSection(s.id).length + ' locations</span></span>' +
            '<button class="circle-btn ripple-host" data-act="edit-section" data-id="' + s.id + '">' + icon('edit') + '</button>' +
            '<button class="circle-btn ripple-host" data-act="del-section" data-id="' + s.id + '" style="color:var(--error)">' + icon('delete') + '</button>' +
            '</div><p class="t-body-sm mt8">' + esc(s.desc) + '</p></div>';
        }).join('') +
      '</div></div>' + adminNav(1);
  };

  /* ---- AdminCaptureLocationScreen ---- */
  var CAP = { tab: 'gps', capturing: false, acc: null };

  V['admin-capture'] = function () {
    var tabBtn = function (id, ic, label) {
      return '<button class="q-chip ripple-host" data-act="cap-tab" data-id="' + id + '" style="' +
        (CAP.tab === id ? 'background:var(--amethyst);color:#fff' : '') + '">' + icon(ic) + ' ' + esc(label) + '</button>';
    };

    var body;
    if (CAP.tab === 'gps') {
      body = '<div class="card">' +
        '<div class="row gap12">' +
          '<span class="tile-icon" style="background:rgba(144,85,162,.14);color:var(--amethyst)">' + icon('my_location') + '</span>' +
          '<span class="grow"><span class="t-title-md" style="display:block">' + tr('My location', 'Meri jagah') + '</span>' +
          '<span class="t-body-sm">10-second inverse-variance average · 2.5 MAD outlier rejection</span></span>' +
        '</div>' +
        (CAP.capturing
          ? '<div class="row gap10 mt16"><span class="spin"></span><span class="t-body-md">Averaging GPS fixes… 10 s window</span></div>'
          : CAP.acc !== null
            ? '<div class="mt16">' +
              (CAP.acc <= 15
                ? '<span class="badge-chip ok">' + icon('verified') + 'On-site verified · ±' + CAP.acc + ' m</span>'
                : '<span class="badge-chip warn">' + icon('gps_not_fixed') + 'Low GPS accuracy (' + CAP.acc + ' m)</span>') +
              '<div class="card mt12" style="box-shadow:none;background:var(--surface-tint);padding:12px">' +
                '<div class="t-label-sm">Coordinates</div>' +
                '<div class="t-title-md" style="font-family:ui-monospace,Menlo,Consolas,monospace">33.68512, 73.04863</div>' +
              '</div></div>'
            : '<div class="mt16"><button class="gpill ripple-host pressable admin" data-act="do-capture">' +
              icon('gps_fixed') + 'Capture averaged fix</button></div>') +
        '</div>';
    } else if (CAP.tab === 'link') {
      body = '<div class="card">' +
        '<div class="t-title-md">' + tr('Paste link', 'Link paste') + '</div>' +
        '<p class="t-body-sm mt8">Google, Apple, OSM or Waze links · short links · decimal, DM, DMS · <code>geo:</code> URIs · Plus Codes</p>' +
        '<div class="mt12">' + field({ label: 'Map link or coordinates', hint: 'https://maps.app.goo.gl/…', icon: 'link', id: 'maplink' }) + '</div>' +
        '<div class="mt12"><button class="gpill ripple-host pressable admin" data-act="parse-link">' + icon('travel_explore') + 'Resolve link</button></div>' +
        '</div>';
    } else {
      body = '<div class="card" style="padding:8px">' +
        '<div style="border-radius:16px;overflow:hidden">' +
          miniMap({ style: 'height:240px', pin: [50, 50], labels: [[25, 24, 'Academic Block A'], [75, 74, 'IT Tower']],
            extra: '<button class="ripple-host" data-act="pick-map" style="position:absolute;inset:0;width:100%"></button>' }) +
        '</div>' +
        '<p class="t-body-sm" style="padding:10px 8px 4px">' + tr('Tap anywhere on the map to drop the pin', 'Pin rakhne ke liye naqshay par tap karein') + '</p>' +
        '</div>';
    }

    return '<div class="scroll pb-nav">' +
      '<div class="wave-header">' +
        '<div class="row gap8">' +
          '<button class="circle-btn ripple-host" data-act="back-admin">' + icon('arrow_back') + '</button>' +
          '<div class="grow"><div class="t-title-lg">' + tr('Capture Location', 'Maqam Capture Karein') + '</div></div>' +
          '<span class="admin-badge">' + icon('shield') + 'Admin</span>' +
        '</div>' +
        '<div class="row gap8 mt16">' +
          tabBtn('gps', 'my_location', tr('My location', 'Meri jagah')) +
          tabBtn('link', 'link', tr('Paste link', 'Link paste')) +
          tabBtn('map', 'map', tr('Pick on map', 'Naqshay par')) +
        '</div>' +
      '</div>' +
      '<div class="pad col gap16">' + body +
        '<div class="card">' +
          '<div class="t-title-md">Location details</div>' +
          '<div class="mt12">' + field({ label: 'Name', hint: 'e.g. Sports Complex Reception', icon: 'badge', id: 'capname' }) + '</div>' +
          '<div class="mt12">' + field({ label: 'Section', hint: 'Choose a section', icon: 'grid_view', id: 'capsec' }) + '</div>' +
          '<div class="mt12">' + field({ label: 'Building', hint: 'Academic Block A', icon: 'apartment', id: 'capbld' }) + '</div>' +
          '<div class="mt12">' + field({ label: 'Room number', hint: 'A-101', icon: 'meeting_room', id: 'caproom' }) + '</div>' +
        '</div>' +
        '<button class="gpill ripple-host pressable admin" data-act="save-capture">' + icon('save') + 'Save location</button>' +
        '<div style="height:8px"></div>' +
      '</div></div>' + adminNav(-1);
  };

  /* ---- AdminRouteEditorScreen ---- */
  var RT = { pts: 6, mode: 'tap' };

  V['admin-route'] = function () {
    return '<div class="col" style="height:100%">' +
      '<div class="row gap10" style="padding:12px 16px;flex:none">' +
        '<button class="circle-btn ripple-host" data-act="back-admin">' + icon('arrow_back') + '</button>' +
        '<div class="grow" style="min-width:0"><div class="t-title-md ell">Route editor</div>' +
        '<div class="t-body-sm ell">' + esc(loc(S.locId).name) + '</div></div>' +
        '<span class="admin-badge">' + icon('shield') + 'Admin</span>' +
      '</div>' +

      '<div class="row gap8" style="padding:0 16px 10px;flex:none">' +
        '<button class="q-chip ripple-host grow" data-act="rt-mode" data-id="tap" style="text-align:center;' + (RT.mode === 'tap' ? 'background:var(--amethyst);color:#fff' : '') + '">' + icon('add_location_alt') + ' Add waypoints (tap)</button>' +
        '<button class="q-chip ripple-host grow" data-act="rt-mode" data-id="gps" style="text-align:center;' + (RT.mode === 'gps' ? 'background:var(--amethyst);color:#fff' : '') + '">' + icon('near_me') + ' Record live GPS</button>' +
      '</div>' +

      '<div class="grow" style="position:relative;min-height:0">' +
        miniMap({
          style: 'position:absolute;inset:0', route: true, pin: [63, 28], me: [23, 83],
          labels: [[21, 25, 'Academic Block A'], [76, 28, 'IT Tower'], [28, 88, 'Main Gate']],
          extra: '<button class="ripple-host" data-act="rt-add" style="position:absolute;inset:0;width:100%"></button>' +
            '<div class="map-ctl" style="right:12px;top:12px">' +
              '<button data-act="zoom-in">' + icon('add') + '</button>' +
              '<button data-act="zoom-out">' + icon('remove') + '</button>' +
            '</div>' +
            '<span style="position:absolute;left:12px;top:12px;background:var(--card);border-radius:999px;padding:6px 12px;font:600 12px/1.3 var(--font);box-shadow:var(--card-shadow)">' +
            RT.pts + ' waypoints</span>'
        }) +
      '</div>' +

      '<div style="flex:none;background:var(--card);border-radius:28px 28px 0 0;box-shadow:0 -8px 28px rgba(46,41,78,.14);padding:14px 16px 16px">' +
        '<div class="grip" style="margin:0 auto 12px"></div>' +
        '<div class="row gap8">' +
          '<button class="google-btn ripple-host pressable grow" data-act="rt-undo" style="min-height:44px">' + icon('undo') + 'Undo point</button>' +
          '<button class="google-btn ripple-host pressable grow" data-act="rt-clear" style="min-height:44px;color:var(--error)">' + icon('delete_sweep') + 'Clear all</button>' +
        '</div>' +
        '<div class="row gap8 mt12">' +
          '<button class="google-btn ripple-host pressable grow" data-act="rt-preview" style="min-height:44px">' + icon('visibility') + 'Preview</button>' +
        '</div>' +
        '<div class="mt12"><button class="gpill ripple-host pressable admin" data-act="rt-save">' + icon('cloud_upload') + 'Save route</button></div>' +
      '</div></div>';
  };

  /* ===================================================================== */
  /* Render + events                                                       */
  /* ===================================================================== */

  function render() {
    applyMode();
    var fn = V[SCREEN] || V.home;
    root.innerHTML = fn();
  }

  /* ripple on every interactive surface */
  document.addEventListener('pointerdown', function (ev) {
    var el = ev.target.closest && ev.target.closest('.ripple-host, button');
    if (!el) return;
    var cs = getComputedStyle(el);
    if (cs.position === 'static') el.style.position = 'relative';
    if (cs.overflow === 'visible') el.style.overflow = 'hidden';
    var r = el.getBoundingClientRect();
    var size = Math.max(r.width, r.height);
    var d = document.createElement('span');
    d.className = 'ripple';
    d.style.width = d.style.height = size + 'px';
    d.style.left = (ev.clientX - r.left - size / 2) + 'px';
    d.style.top = (ev.clientY - r.top - size / 2) + 'px';
    el.appendChild(d);
    setTimeout(function () { d.remove(); }, 470);
  }, true);

  var ACT = {
    /* --- preferences --- */
    mode: function () {
      S.mode = S.mode === 'dark' ? 'light' : 'dark';
      save();
      render();
      if (EMBEDDED) {
        try { window.parent.postMessage({ type: 'cn-mode', mode: S.mode }, '*'); } catch (e) {}
      }
    },
    ur: function () { S.ur = !S.ur; save(); render(); },

    /* --- splash / welcome --- */
    skip: function () { go('welcome'); },
    signin: function () { go('login'); },
    signup: function () { go('signup'); },
    visitor: function () { snack(tr('Continuing as a visitor — browsing only', 'Mehmaan ke taur par — sirf browsing')); go('home', 600); },
    'register-uni': function () {
      dialog('Register your university',
        'Admins are never self-registered. Submit the request form and email the signed authorisation letter on university letterhead to raastasupport2026@gmail.com. Support provisions the account after verification.',
        [{ label: 'Close' }, { label: 'Copy email', on: function () { snack('raastasupport2026@gmail.com copied'); } }]);
    },

    /* --- auth --- */
    role: function (el) { S.role = el.dataset.role; render(); },
    eye: function (el) {
      var box = el.closest('.field-box'), inp = box.querySelector('input');
      var show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      el.querySelector('.mi').textContent = show ? 'visibility' : 'visibility_off';
    },
    remember: function (el) { el.querySelector('.check').classList.toggle('on'); },
    terms: function (el) { el.querySelector('.check').classList.toggle('on'); },
    forgot: function () { snack('Password reset link sent to your email.'); },
    google: function () { snack('Google OAuth → io.supabase.campusnav://login-callback/'); go('home', 1100); },
    'back-welcome': function () { go('welcome'); },
    'do-login': function () {
      var e = document.getElementById('in-email'), p = document.getElementById('in-pw');
      if (!e.value.trim() || !p.value.trim()) {
        (!e.value.trim() ? e : p).closest('.field-box').classList.add('bad');
        snack('Enter your email and password.', 'err');
        return;
      }
      if (S.role === 'admin') {
        snack('Signed in as Admin — password rotation satisfied.', 'ok');
        go('admin-dashboard', 900);
      } else {
        snack(tr('Signing you in…', 'Dakhil kiya ja raha hai…'));
        go('home', 900);
      }
    },
    'do-signup': function () {
      snack('Account created — role: user', 'ok');
      go('home', 1000);
    },

    /* --- navigation between shells --- */
    tab: function (el) { go(el.dataset.to); },
    'tab-locations': function () { go('admin-capture'); },
    'back-home': function () { go('home'); },
    'back-loc': function () { go('location'); },
    'back-admin': function () { go('admin-dashboard'); },
    'switch-admin': function () { snack('Opening the Admin experience'); go('admin-dashboard', 600); },

    section: function (el) {
      S.filter = el.dataset.id;
      snack('Opening ' + (SECTIONS.filter(function (s) { return s.id === el.dataset.id; })[0] || {}).name);
      go('browse', 450);
    },
    loc: function (el) { S.locId = el.dataset.id; save(); go('location'); },
    filter: function (el) { S.filter = el.dataset.id; render(); },

    notifications: function () { snack(tr('No new campus notices right now.', 'Abhi koi naya ailaan nahi hai.')); },
    voice: function () { snack(tr('Voice search needs microphone permission.', 'Awaazi talash ke liye mic ki ijazat darkar hai.')); },
    bookmark: function (el) {
      el.classList.toggle('on');
      var on = el.classList.contains('on');
      el.querySelector('.mi').textContent = on ? 'bookmark' : 'bookmark_border';
      snack(on ? tr('Saved to your shortcuts', 'Shortcuts mein mehfooz') : tr('Removed from shortcuts', 'Shortcuts se hata diya'));
    },
    'go-nav': function (el) {
      S.locId = el.dataset.id; save();
      snack(tr('Building route\u2026', 'Rasta banaya ja raha hai\u2026'));
      go('navigation', 700);
    },

    search: function () {
      var pill = document.querySelector('.search-pill');
      if (!pill) return;
      pill.innerHTML = icon('search') +
        '<input class="search-input" id="q" placeholder="' +
        tr('Search rooms, teachers, facilities', 'Kamray, asatiza talash karein') + '">' +
        '<button class="mic ripple-host" data-act="search-clear" title="Clear">' + icon('close') + '</button>';
      var q = document.getElementById('q');
      q.focus();
      q.addEventListener('input', function () {
        var v = q.value.trim().toLowerCase();
        var tiles = document.querySelectorAll('.sec-card, .rv-card, .list-card');
        tiles.forEach(function (t) {
          var hit = !v || t.textContent.toLowerCase().indexOf(v) >= 0;
          t.style.display = hit ? '' : 'none';
        });
      });
      q.addEventListener('keydown', function (ev) {
        if (ev.key !== 'Enter') return;
        var v = q.value.trim().toLowerCase();
        if (!v) return;
        var hit = LOCATIONS.filter(function (l) {
          return (l.name + ' ' + l.room + ' ' + l.building + ' ' + l.kw.join(' ')).toLowerCase().indexOf(v) >= 0;
        })[0];
        if (hit) { S.locId = hit.id; save(); snack('Opening ' + hit.name); go('location', 500); }
        else snack('No campus location matches “' + q.value.trim() + '”.');
      });
    },
    'search-clear': function () { render(); },

    /* --- Ask Navigator --- */
    ask: function () { openAsk(); },
    'ask-close': function () { closeAsk(); },
    'ask-clear': function () { S.chat = []; renderChat(); },
    'ask-q': function (el) { ask(el.textContent.trim()); },
    'ask-send': function () { var i = document.getElementById('ask-in'); ask(i && i.value); },
    'ask-escalate': function () {
      closeAsk();
      snack(tr('Support thread created! Check the Messages tab for Admin replies.',
               'Support thread ban gaya! Messages tab mein Admin ka jawab dekhein.'), 'ok', 3200);
    },

    /* --- location details --- */
    share: function () { snack('Location coordinates copied to clipboard!'); },
    navigate: function () { snack(tr('Building route…', 'Rasta banaya ja raha hai…')); go('navigation', 700); },

    /* --- navigation screen --- */
    'next-step': function () {
      if (NAV.stepIdx < NAV.steps.length - 1) { NAV.stepIdx++; render(); }
      else { snack(tr('You have arrived!', 'Aap manzil par pohanch gaye!'), 'ok'); }
    },
    sim: function () {
      NAV.sim = !NAV.sim;
      render();
      snack(NAV.sim ? tr('Simulation running at 10×', 'Simulation 10× par chal raha hai')
                    : tr('Simulation stopped', 'Simulation ruk gaya'));
    },
    recalc: function () {
      snack(tr('You are off-route. Recalculating path...', 'Aap rastay se hat gaye hain. Naya rasta ban raha hai...'));
      setTimeout(function () { snack(tr('Route updated', 'Rasta update ho gaya'), 'ok'); }, 1400);
    },
    recenter: function () { snack(tr('Recenter', 'Dobara markaz')); },
    'zoom-in': function () { snack('Zoom in'); },
    'zoom-out': function () { snack('Zoom out'); },
    finish: function () { snack(tr('You have arrived!', 'Aap manzil par pohanch gaye!'), 'ok'); go('home', 1100); },
    'start-point': function () {
      var opts = [
        { label: tr('My location (GPS)', 'Meri jagah (GPS)'), on: function () { NAV.start = 'My location (GPS)'; render(); } },
        { label: tr('Pick on map', 'Naqshay par chunein'), on: function () { NAV.start = 'Picked on map'; render(); snack(tr('Tap anywhere on the map to set your Starting point', 'Naqshay par tap karein')); } },
        { label: tr('Choose a location', 'Koi maqam chunein'), on: function () { NAV.start = 'Main Gate'; render(); } }
      ];
      dialog(tr('Choose Starting point', 'Shuru karne ki jagah'), tr('Plan your route', 'Apna rasta chunein'), opts);
    },

    /* --- messages --- */
    'new-thread': function () {
      dialog(tr('Contact Admin', 'Admin se rabta karein'),
        'Send a subject and your question. Campus admins reply in the same thread over Realtime.',
        [{ label: tr('Cancel', 'Rehne dein') }, { label: tr('Send Message', 'Paigham Bhejein'), on: function () { snack('Message sent to Campus Admin.', 'ok'); } }]);
    },
    thread: function () { snack('Thread opened — admin replies arrive over Realtime.'); },

    /* --- profile --- */
    signout: function () {
      dialog(tr('Sign out?', 'Sign out karein?'),
        'Are you sure you want to sign out of Campus Navigator?',
        [{ label: tr('Cancel', 'Rehne dein') },
         { label: tr('Sign out', 'Sign out karein'), danger: true, on: function () { go('welcome'); } }]);
    },

    /* --- admin --- */
    capture: function () { go('admin-capture'); },
    'add-section': function () {
      dialog('Add Section', 'Sections are tenant-scoped: the row is written with your university_id and the RLS policy is_university_admin() must pass.',
        [{ label: 'Cancel' }, { label: 'Create', on: function () { snack('Section created for ' + UNIVERSITY, 'ok'); } }]);
    },
    'edit-section': function () { snack('Editing section — writes are gated by is_university_admin().'); },
    'del-section': function (el) {
      var s = SECTIONS.filter(function (x) { return x.id === el.dataset.id; })[0];
      dialog('Delete "' + s.name + '"?', 'This also removes its locations and routes for your university only.',
        [{ label: tr('Cancel', 'Rehne dein') }, { label: tr('Delete', 'Delete Karein'), danger: true, on: function () { snack('Deleted ' + s.name, 'err'); } }]);
    },
    'retry-sync': function () {
      snack('Syncing pending captures…');
      setTimeout(function () { snack('1 capture synced idempotently by session UUID.', 'ok'); }, 1400);
    },
    'cap-tab': function (el) { CAP.tab = el.dataset.id; CAP.acc = null; render(); },
    'do-capture': function () {
      CAP.capturing = true; render();
      setTimeout(function () {
        CAP.capturing = false;
        CAP.acc = 9;
        render();
        snack('On-site verified · ±9 m (10 s inverse-variance average)', 'ok');
      }, 1800);
    },
    'parse-link': function () {
      var i = document.getElementById('in-maplink');
      if (i && !i.value.trim()) i.value = 'https://maps.app.goo.gl/x7Qk2fVnM3';
      snack('Resolved 5 HTTPS hops → 33.68512, 73.04863 (pin from !3d!4d)', 'ok', 3200);
      CAP.acc = 12; CAP.tab = 'gps'; render();
    },
    'pick-map': function () { snack('Pin dropped · 33.68504, 73.04871'); },
    'save-capture': function () {
      var n = document.getElementById('in-capname');
      if (n && !n.value.trim()) { n.closest('.field-box').classList.add('bad'); snack('Please enter a name.', 'err'); return; }
      dialog('Nearby location found', 'An existing location sits 11 m away (within the 15 m duplicate radius). Update it instead of creating a duplicate?',
        [{ label: 'Save as new anyway', on: function () { snack('Saved as a new location.', 'ok'); } },
         { label: 'Update existing', on: function () { snack('Existing location updated.', 'ok'); } }]);
    },
    'rt-mode': function (el) { RT.mode = el.dataset.id; render(); snack(RT.mode === 'tap' ? 'Tap the path to insert a waypoint' : 'Recording · a point every 5 m'); },
    'rt-add': function () { RT.pts++; render(); snack('Waypoint ' + RT.pts + ' added'); },
    'rt-undo': function () { if (RT.pts > 0) RT.pts--; render(); snack('Last waypoint removed · ' + RT.pts + ' remaining'); },
    'rt-clear': function () {
      dialog('Clear all waypoints?', 'This discards the unsaved route for this location.',
        [{ label: 'Cancel' }, { label: 'Clear all', danger: true, on: function () { RT.pts = 0; render(); snack('All waypoints cleared', 'err'); } }]);
    },
    'rt-preview': function () { snack('Opening the student-facing preview'); go('navigation', 700); },
    'rt-save': function () { snack('Route published · ' + RT.pts + ' waypoints · visible to ' + UNIVERSITY + ' only', 'ok', 3200); }
  };

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var fn = ACT[el.dataset.act];
    if (!fn) return;
    ev.preventDefault();
    ev.stopPropagation();
    fn(el, ev);
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    if (ev.target && ev.target.id === 'ask-in') { ev.preventDefault(); ask(ev.target.value); }
  });

  /* The preview shell owns the theme while we are framed. */
  window.addEventListener('message', function (ev) {
    var d = ev.data;
    if (!d || d.type !== 'cn-theme') return;
    if (d.mode !== 'light' && d.mode !== 'dark') return;
    if (d.mode === S.mode) return;
    S.mode = d.mode;
    save();
    render();
  });

  render();
  document.documentElement.setAttribute('data-cn-ready', SCREEN);
})();
