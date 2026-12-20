/* ==========================================================================
   Esther & Joseph | #EJ27 wedding invitation
   ALL text and settings live in the CONFIG object below.
   The app code underneath it should never need editing.
   ========================================================================== */
const CONFIG = {
  // Your live web address (used in share messages, calendar and link previews)
  siteUrl: "https://gocportfolio.github.io/ej2027/",

  couple: { altNames: "Esther and Joseph" },
  bride:  { title: "Miss", given: "Esther", surname: "Ifekoya", hero: "Esther", parents: "Daughter of Pst Stephen Ifekoya and Dr Kelechi Ifekoya" },
  groom:  { title: "Mr",   given: "Joseph", surname: "Omoruyi", hero: "Joseph", parents: "Son of Mr Reuben Omoruyi and Mrs Mercy Omoruyi" },
  card: {
    request: "joyfully invite you to celebrate the white wedding of their beloved children",
    closing: "As they begin a lifetime of love, laughter and togetherness"
  },
  seal:   { letters: "EJ" },
  hashtag: "#EJ27",
  tagline: "Love lives here",

  date: {
    iso: "2027-04-17T10:00:00+01:00",                  // exact start, Lagos time (WAT, UTC+1)
    durationHours: 6,                                  // PLACEHOLDER: length of the day, used for the calendar entry
    long: "Saturday, 17th April 2027",
    short: "17 \u00B7 04 \u00B7 2027",
    time: "10:00 AM",
    tz: "WAT",
    city: "Lagos, Nigeria",
    calendarTitle: "Wedding of Esther & Joseph",
    icsFile: "esther-and-joseph-wedding.ics"
  },

  // Colours of the day (dress code)
  colours: [
    { name: "Blush Pink", hex: "#EFB6C8" },
    { name: "Baby Blue",  hex: "#A2D2DF" },
    { name: "Lavender",   hex: "#A888B5" },
    { name: "Yellow",     hex: "#F1EF99" }
  ],
  dressCode: "We would love to see you in the colours of the day.",

  // Both events are in the same centre, in different halls
  centre: {
    name: "Caritas Event Centre",
    address: "Ibeshe Tuntun Road, Ebute Ikorudu, Lagos, Nigeria",
    mapQuery: "Caritas Event Centre, Ibeshe Tuntun Road, Ebute Ikorudu, Lagos, Nigeria",
    mapsUrl: ""                                         // optional: paste a Google Maps share link here to use it for the buttons
  },
  venues: [
    { role: "Vow Ceremony", hall: "Ciyona Lakeview", time: "10:00 AM", icon: "rings" },
    { role: "Reception",    hall: "Omega Hall",      time: "12:00 PM", icon: "glasses" }
  ],

  father: { name: "", role: "" },                      // PLACEHOLDER: fill to show the "Father of the Day" section

  party: [
    // { title: "Groomsmen", names: ["Name one", "Name two"] }
  ],

  story: {                                              // PLACEHOLDER: fill to show the "Our Story" section
    intro: "",
    moments: [
      // { label: "Where it began", title: "", text: "" }
    ],
    closing: ""
  },

  toast: [                                              // PLACEHOLDER: add lines to show "A Wedding Toast"
    // "To a love that grows stronger,",
  ],

  rsvp: {
    // Google Apps Script Web App URL (see README). Leave "" to disable online RSVP.
    endpoint: "https://script.google.com/macros/s/AKfycby-I6ZCYoh5gIKihaEaEHqWbivMRnypuYvRdQoFUDFQYvnxr5vR02xYYTExhCxm06g-/exec",
    lead: "Kindly let us know if you can join us. After you accept, you will receive a personal QR pass to show at the entrance.",
    maxGuests: 10,
    passPrefix: "EJ",
    qrMode: "url",                       // "url" = scanning with any phone camera opens the check-in page; "code" = QR holds only the code
    whatsapp: "2349028058861",           // international format, no +
    call: "+2349028058861",
    contactName: "Edith Ighodaro"
  },

  gifts: {                                // PLACEHOLDER: fill in to show the "Gifts" section
    message: "Your presence is the greatest gift. Should you wish to bless us further, you may use the details below. Thank you for your love.",
    bank: "",
    accountName: "",
    accountNumber: ""
  },

  faq: [
    { q: "What is the dress code?", a: ["We would love to see you in the colours of the day:"], swatches: true },
    { q: "Where exactly is the venue?", a: ["The vow ceremony (Ciyona Lakeview, 10:00 AM) and the reception (Omega Hall, 12:00 PM) are both at Caritas Event Centre, Ibeshe Tuntun Road, Ebute Ikorudu, Lagos, in different halls of the same centre."] },
    { q: "Where can I park?", a: ["Parking details will be shared closer to the day. Please contact the person below if you need help on arrival."] },
    { q: "Where can I stay?", a: ["For hotel suggestions near the venue, please contact the person below and we will gladly help."] },
    { q: "Who can I contact?", a: [{ text: "{contactName}: " }, { phone: true }] },
    { q: "How does my QR pass work?", a: ["When you RSVP and accept, you receive a personal QR pass. Save or screenshot it, and show it at the entrance on the wedding day so our team can confirm your invitation quickly."] },
    { q: "Who created this beautiful wedding website?", a: [
        "This website was proudly designed by G.O.C | Brand Strategist \u00D7 AI, where we create beautiful, personalized digital wedding experiences.",
        "Planning your wedding? Let's create yours too!",
        { link: { label: "Chat with us on WhatsApp (+2348027134537)", href: "https://wa.me/2348027134537" } }
    ] }
  ],

  vendors: [
    // { role: "MC", name: "Name" }
  ],

  footer: {
    thanks: "Thank you for being part of our story. Your love, prayers and presence mean the world to us.",
    shareMessage: "You are invited to celebrate the wedding of Esther & Joseph on Saturday, 17th April 2027. #EJ27"
  },

  music: { volume: 0.6, fadeMs: 2500 }
};

/* ===== Tiny QR Code encoder (byte mode, error correction M, versions 1-10) ===== */
const QR = (function () {
  const EC = { // version: [ec codewords per block, [[blocks, data codewords per block], ...]]
    1: [10, [[1, 16]]], 2: [16, [[1, 28]]], 3: [26, [[1, 44]]], 4: [18, [[2, 32]]], 5: [24, [[2, 43]]],
    6: [16, [[4, 27]]], 7: [18, [[4, 31]]], 8: [22, [[2, 38], [2, 39]]], 9: [22, [[3, 36], [2, 37]]], 10: [26, [[4, 43], [1, 44]]]
  };
  const ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50] };
  const EXP = new Array(512), LOG = new Array(256);
  (function () { let x = 1; for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
  const mul = (a, b) => (a && b) ? EXP[LOG[a] + LOG[b]] : 0;
  function generator(n) {
    let g = [1];
    for (let i = 0; i < n; i++) { const next = new Array(g.length + 1).fill(0); for (let j = 0; j < g.length; j++) { next[j] ^= g[j]; next[j + 1] ^= mul(g[j], EXP[i]); } g = next; }
    return g;
  }
  function remainder(data, gen) {
    const n = gen.length - 1, res = new Array(n).fill(0);
    for (const b of data) { const f = b ^ res.shift(); res.push(0); if (f) for (let i = 0; i < n; i++) res[i] ^= mul(gen[i + 1], f); }
    return res;
  }
  const bit = (v, i) => ((v >>> i) & 1) !== 0;
  function utf8(str) { return Array.from(new TextEncoder().encode(str)); }

  function encode(text) {
    const bytes = utf8(text);
    let ver = 0;
    for (let v = 1; v <= 10; v++) {
      const cap = EC[v][1].reduce((s, b) => s + b[0] * b[1], 0);
      const ccBits = v < 10 ? 8 : 16;
      if (4 + ccBits + bytes.length * 8 <= cap * 8) { ver = v; break; }
    }
    if (!ver) throw new Error('QR: text too long');
    const [ecLen, groups] = EC[ver];
    const dataCap = groups.reduce((s, b) => s + b[0] * b[1], 0);
    // --- bit stream
    const bits = [];
    const put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    put(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) { let v = 0; for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j]; data.push(v); }
    for (let pad = 0xEC; data.length < dataCap; pad ^= 0xEC ^ 0x11) data.push(pad);
    // --- split into blocks + error correction
    const gen = generator(ecLen), blocks = [];
    let off = 0;
    groups.forEach(([count, len]) => { for (let i = 0; i < count; i++) { const d = data.slice(off, off + len); off += len; blocks.push({ d, e: remainder(d, gen) }); } });
    const maxLen = Math.max(...blocks.map(b => b.d.length));
    const all = [];
    for (let i = 0; i < maxLen; i++) blocks.forEach(b => { if (i < b.d.length) all.push(b.d[i]); });
    for (let i = 0; i < ecLen; i++) blocks.forEach(b => all.push(b.e[i]));
    // --- matrix
    const size = 17 + 4 * ver;
    const mod = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn = Array.from({ length: size }, () => new Array(size).fill(false));
    const setF = (x, y, d) => { mod[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    const finder = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const dist = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < size && y >= 0 && y < size) setF(x, y, dist !== 2 && dist !== 4); } };
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    const al = ALIGN[ver], n = al.length;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === n - 1) || (i === n - 1 && j === 0)) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) setF(al[i] + dx, al[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    function drawFormat(mask) {
      const d = (0 << 3) | mask; // ECC level M = 00
      let rem = d; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const b = ((d << 10) | rem) ^ 0x5412;
      for (let i = 0; i <= 5; i++) setF(8, i, bit(b, i));
      setF(8, 7, bit(b, 6)); setF(8, 8, bit(b, 7)); setF(7, 8, bit(b, 8));
      for (let i = 9; i < 15; i++) setF(14 - i, 8, bit(b, i));
      for (let i = 0; i < 8; i++) setF(size - 1 - i, 8, bit(b, i));
      for (let i = 8; i < 15; i++) setF(8, size - 15 + i, bit(b, i));
      setF(8, size - 8, true);
    }
    drawFormat(0);
    if (ver >= 7) {
      let rem = ver; for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
      const b = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) { const c = bit(b, i), a = size - 11 + (i % 3), q = Math.floor(i / 3); setF(a, q, c); setF(q, a, c); }
    }
    // codewords
    let k = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, upward = ((right + 1) & 2) === 0, y = upward ? size - 1 - vert : vert;
        if (!fn[y][x] && k < all.length * 8) { mod[y][x] = bit(all[k >>> 3], 7 - (k & 7)); k++; }
      }
    }
    const MASKS = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
      (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0,
      (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const applyMask = m => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && MASKS[m](x, y)) mod[y][x] = !mod[y][x]; };
    function penalty() {
      let p = 0;
      const lines = [];
      for (let y = 0; y < size; y++) lines.push(mod[y].map(v => v ? 1 : 0));
      for (let x = 0; x < size; x++) lines.push(mod.map(r => r[x] ? 1 : 0));
      lines.forEach(l => {
        let run = 1;
        for (let i = 1; i <= l.length; i++) { if (i < l.length && l[i] === l[i - 1]) run++; else { if (run >= 5) p += 3 + (run - 5); run = 1; } }
        const s = l.join('');
        const re = /(?=(00001011101|10111010000))/g; let m; while ((m = re.exec(s))) { p += 40; re.lastIndex = m.index + 1; }
      });
      for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = mod[y][x]; if (c === mod[y][x + 1] && c === mod[y + 1][x] && c === mod[y + 1][x + 1]) p += 3; }
      let dark = 0; mod.forEach(r => r.forEach(v => { if (v) dark++; }));
      const total = size * size; p += (Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1) * 10;
      return p;
    }
    let best = 0, bestP = Infinity;
    for (let m = 0; m < 8; m++) { applyMask(m); drawFormat(m); const p = penalty(); if (p < bestP) { bestP = p; best = m; } applyMask(m); }
    applyMask(best); drawFormat(best);
    return { size, modules: mod, version: ver };
  }
  return { encode };
})();

/* ==========================================================================
   APP CODE (no need to edit below)
   ========================================================================== */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const enc = encodeURIComponent;
  const C = CONFIG;
  const start = new Date(C.date.iso);
  const end = new Date(start.getTime() + C.date.durationHours * 3600e3);
  const query = new URLSearchParams(location.search);
  const guest = (query.get('guest') || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 60);
  const ICON = n => '<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#' + n + '"/></svg>';

  /* ---------- fill text from CONFIG ---------- */
  $$('[data-cfg]').forEach(n => {
    const v = get(C, n.dataset.cfg);
    if (v == null || v === '') { if (n.hasAttribute('data-hide-empty')) n.hidden = true; return; }
    n.textContent = v;
  });
  $$('[data-cfg-attr]').forEach(n => n.dataset.cfgAttr.split(';').forEach(pair => {
    const [attr, path] = pair.split(':'); const v = get(C, path); if (v) n.setAttribute(attr, v);
  }));
  // hero names: split into letters for the entrance animation
  const h1 = $('.hero-names'); h1.setAttribute('aria-label', C.bride.hero + ' and ' + C.groom.hero);
  $$('[data-split]').forEach(n => {
    const t = n.textContent; n.textContent = ''; n.setAttribute('aria-hidden', 'true');
    Array.from(t).forEach((ch, i) => { const s = el('span', 'ch', ch); s.style.setProperty('--i', i + (n.id === 'n2' ? 6 : 0)); n.append(s); });
  });
  // starry backgrounds
  $$('.stars').forEach(box => {
    const n = box.parentElement.id === 'countdown' ? 46 : 30;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      s.style.cssText = 'left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 100).toFixed(1) + '%;--t:' + (2.5 + Math.random() * 4).toFixed(1) + 's;--dl:-' + (Math.random() * 5).toFixed(1) + 's;';
      if (Math.random() < .2) { s.style.width = s.style.height = '5px'; }
      box.append(s);
    }
  });

  /* ---------- colours ---------- */
  const sw = $('#swatches');
  C.colours.forEach(c => {
    const li = el('li'); const dot = el('span', 'sw'); dot.style.background = c.hex;
    li.append(dot, el('span', null, c.name)); sw.append(li);
  });
  $('#dressLead').textContent = C.dressCode;
  const arches = $('#arches');
  C.colours.forEach(c => {
    const a = el('div', 'arch'); a.style.setProperty('--c', c.hex); a.tabIndex = 0; a.setAttribute('role', 'button'); a.setAttribute('aria-label', c.name);
    a.append(el('b', null, c.name), el('small', null, c.hex.toUpperCase()));
    const tog = () => { $$('.arch', arches).forEach(x => { if (x !== a) x.classList.remove('is-hot'); }); a.classList.toggle('is-hot'); if (a.classList.contains('is-hot')) petals.burst(a.getBoundingClientRect().left + a.offsetWidth / 2, a.getBoundingClientRect().top + 30, 9, c.hex); };
    a.addEventListener('click', tog); a.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
    arches.append(a);
  });

  /* ---------- guest greeting ---------- */
  if (guest) {
    $('#introGuest').textContent = 'Dear ' + guest; $('#introGuest').hidden = false;
    $('#cardGuest').textContent = 'Dear ' + guest; $('#cardGuest').hidden = false;
    $('#rName').value = guest;
  }

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600); }

  /* ==========================================================
     FALLING PETALS (canvas)
     ========================================================== */
  const petals = (function () {
    const cv = $('#petals'), ctx = cv.getContext && cv.getContext('2d');
    if (!ctx || reduceMotion) return { frame() {}, burst() {}, setVel() {} };
    const COLS = ['#EFB6C8', '#F7CCD9', '#F9DDE6', '#A888B5', '#C9B1D6', '#A2D2DF', '#CFE8EF', '#FFFFFF', '#F1EF99'];
    let W = 0, H = 0, dpr = 1, list = [], bursts = [], vel = 0, mx = -999, my = -999;
    const make = (anyY) => ({
      x: Math.random() * W, y: anyY ? Math.random() * H : -20 - Math.random() * 60,
      s: 5 + Math.random() * 7, c: COLS[(Math.random() * COLS.length) | 0], r: Math.random() * 6.28, vr: (Math.random() - .5) * .04,
      ph: Math.random() * 6.28, sw: .3 + Math.random() * .7, vy: .35 + Math.random() * .75, fl: Math.random() * 6.28, a: .5 + Math.random() * .4
    });
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = W < 700 ? 20 : 38; while (list.length < n) list.push(make(true)); list.length = n;
    }
    function shape(s) {
      ctx.beginPath(); ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * .95, -s * .55, s * .8, s * .6, 0, s);
      ctx.bezierCurveTo(-s * .8, s * .6, -s * .95, -s * .55, 0, -s); ctx.closePath();
    }
    function draw(p, alpha) {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(Math.cos(p.fl) * .8 + .2 * Math.sign(Math.cos(p.fl) || 1), 1);
      ctx.globalAlpha = alpha; ctx.fillStyle = p.c; shape(p.s); ctx.fill();
      ctx.globalAlpha = alpha * .5; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(0, -p.s * .8); ctx.lineTo(0, p.s * .7); ctx.stroke();
      ctx.restore();
    }
    addEventListener('resize', size); size();
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    addEventListener('pointerleave', () => { mx = my = -999; });
    return {
      setVel(v) { vel = v; },
      burst(x, y, n, col) {
        for (let i = 0; i < n; i++) {
          const a = Math.random() * 6.28, sp = 2 + Math.random() * 5;
          bursts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, s: 5 + Math.random() * 6, c: col || COLS[(Math.random() * COLS.length) | 0], r: Math.random() * 6.28, vr: (Math.random() - .5) * .2, fl: Math.random() * 6.28, life: 1, ph: 0 });
        }
      },
      frame(dt) {
        if (document.body.classList.contains('intro-lock')) return;
        ctx.clearRect(0, 0, W, H);
        const wind = clamp(vel * .06, -3, 3);
        for (const p of list) {
          p.ph += .02 * dt; p.fl += .03 * dt; p.r += p.vr * dt;
          p.x += (Math.sin(p.ph) * p.sw + wind) * dt; p.y += p.vy * dt + Math.abs(wind) * .35 * dt;
          const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
          if (d2 < 9000) { const d = Math.sqrt(d2) || 1, f = (1 - d / 95) * 3; p.x += dx / d * f * dt; p.y += dy / d * f * dt; p.vr += dx / d * .002; }
          if (p.y > H + 24 || p.x < -40 || p.x > W + 40) { Object.assign(p, make(false)); if (p.x < 0 || p.x > W) p.x = Math.random() * W; }
          draw(p, p.a);
        }
        for (let i = bursts.length - 1; i >= 0; i--) {
          const b = bursts[i]; b.vy += .12 * dt; b.vx *= .985; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt; b.fl += .08 * dt; b.life -= .007 * dt;
          if (b.life <= 0) { bursts.splice(i, 1); continue; }
          draw(b, Math.min(1, b.life * 1.4));
        }
      }
    };
  })();

  /* ==========================================================
     MUSIC
     ========================================================== */
  const audio = $('#music'), soundBtn = $('#soundBtn');
  let fadeT;
  function syncSound() {
    const on = !audio.paused;
    soundBtn.classList.toggle('is-on', on); soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.setAttribute('aria-label', on ? 'Mute music' : 'Play music');
  }
  function fadeTo(v, ms, done) {
    clearInterval(fadeT); const from = audio.volume, steps = Math.max(1, Math.round(ms / 80)); let i = 0;
    fadeT = setInterval(() => { i++; try { audio.volume = Math.min(1, Math.max(0, from + (v - from) * i / steps)); } catch (e) {} if (i >= steps) { clearInterval(fadeT); if (done) done(); } }, 80);
  }
  function playMusic() {
    try { audio.volume = 0; } catch (e) {}
    const p = audio.play();
    if (p && p.then) p.then(() => { syncSound(); fadeTo(C.music.volume, C.music.fadeMs); }).catch(() => syncSound());
  }
  function startMusic() { if (store.get('ej_muted') === '1') { syncSound(); return; } playMusic(); }
  soundBtn.addEventListener('click', () => {
    if (audio.paused) { store.set('ej_muted', '0'); playMusic(); }
    else { store.set('ej_muted', '1'); fadeTo(0, 400, () => { audio.pause(); syncSound(); }); audio.pause(); syncSound(); }
  });
  audio.addEventListener('play', syncSound); audio.addEventListener('pause', syncSound);
  syncSound();

  /* ==========================================================
     ENVELOPE INTRO
     ========================================================== */
  const intro = $('#intro'), page = $('#page'), seal = $('#seal');
  let introDone = false, opening = false;
  function finishIntro() {
    if (introDone) return; introDone = true;
    intro.remove(); document.body.classList.remove('intro-lock'); document.body.classList.add('intro-done');
    page.removeAttribute('inert'); window.scrollTo(0, 0);
    setTimeout(() => petals.burst(innerWidth / 2, innerHeight * .42, 26), 500);
    const m = $('#main'); try { m.focus({ preventScroll: true }); } catch (e) {}
    setTimeout(() => measure(), 60);
  }
  function sparkBurst() {
    const box = $('#sparks'); const n = 20;
    for (let i = 0; i < n; i++) {
      const s = el('span', 'spark'); box.append(s);
      const a = (Math.PI * 2 * i) / n + Math.random() * .4, d = 50 + Math.random() * 90;
      const sc = .6 + Math.random() * 1.2;
      s.animate([{ transform: 'translate(0,0) scale(.2)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) scale(' + sc + ') rotate(' + (Math.random() * 180) + 'deg)', opacity: 0 }],
        { duration: 750 + Math.random() * 350, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
    }
  }
  async function openEnvelope() {
    if (opening || introDone) return; opening = true;
    startMusic();
    intro.classList.add('is-opening');
    if (reduceMotion || !intro.animate) {
      if (intro.animate) await intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' }).finished.catch(() => {});
      return finishIntro();
    }
    const A = (n, kf, o) => n.animate(kf, Object.assign({ fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' }, o));
    const L = $('.seal-l'), R = $('.seal-r'), flap = $('#envFlap'), card = $('#envCard'), envWrap = $('.env-wrap');
    // 1. seal presses in, then cracks in two with a sparkle burst
    A(seal, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(.88)' }], { duration: 180 });
    await wait(180);
    sparkBurst();
    A(L, [{ transform: 'none', opacity: 1 }, { transform: 'translate(-55%,22%) rotate(-26deg)', opacity: 0 }], { duration: 650 });
    A(R, [{ transform: 'none', opacity: 1 }, { transform: 'translate(55%,22%) rotate(26deg)', opacity: 0 }], { duration: 650 });
    await wait(300);
    // 2. flap opens in 3D
    A(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-180deg)' }], { duration: 800, easing: 'ease-in-out' });
    setTimeout(() => { flap.style.zIndex = 0; }, 400);
    await wait(650);
    // 3. card slides out of the envelope
    const up = card.offsetHeight * 0.8;
    A(card, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + (-up) + 'px)' }], { duration: 850, easing: 'cubic-bezier(.3,.7,.3,1)' });
    await wait(950);
    // 4. card scales up towards the screen, envelope drops away
    const r = card.getBoundingClientRect();
    card.getAnimations().forEach(a => a.cancel());
    card.style.cssText = 'position:fixed;margin:0;z-index:10;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;--cw:' + r.width + 'px;';
    card.classList.add('intro-card-fly'); intro.append(card);
    const w = r.width, h = r.height;
    const s = Math.min(innerWidth * 0.94 / w, innerHeight * 0.8 / h, 1.7);
    const dx = innerWidth / 2 - (r.left + w / 2), dy = innerHeight / 2 - (r.top + h / 2);
    A(card, [{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }], { duration: 900, easing: 'cubic-bezier(.5,0,.2,1)' });
    A(envWrap, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(55vh)', opacity: 0 }], { duration: 700, easing: 'ease-in' });
    await wait(900);
    // 5. bloom and cross-fade into the page
    await intro.animate([{ opacity: 1, filter: 'brightness(1)' }, { opacity: 0, filter: 'brightness(1.6)' }], { duration: 700, fill: 'forwards' }).finished.catch(() => {});
    finishIntro();
  }
  seal.addEventListener('click', openEnvelope);
  $('#skipIntro').addEventListener('click', async () => {
    if (introDone) return; opening = true; startMusic();
    if (intro.animate) await intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }).finished.catch(() => {});
    finishIntro();
  });
  if (query.has('nointro')) finishIntro();
  else { try { seal.focus({ preventScroll: true }); } catch (e) {} }

  /* ==========================================================
     REVEAL ON SCROLL
     ========================================================== */
  (function () {
    const stag = new Map();
    const extra = $$('.tl-item, .arch, .hall, .faq-item, .moment, .vendors li, .party-grp');
    extra.forEach(t => t.classList.add('reveal'));
    const targets = Array.from(new Set($$('[data-anim], .reveal')));
    targets.forEach(t => {
      const p = t.parentElement; const i = stag.get(p) || 0; stag.set(p, i + 1);
      t.style.setProperty('--dl', Math.min(i * 0.09, 0.5).toFixed(2) + 's');
    });
    if (reduceMotion || !('IntersectionObserver' in window)) { targets.forEach(t => t.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px', threshold: 0.06 });
    targets.forEach(t => io.observe(t));
  })();

  /* ==========================================================
     MARQUEE RIBBON
     ========================================================== */
  const mqTrack = $('#mqTrack'); let mqX = 0, mqW = 1;
  (function () {
    const parts = [C.hashtag, C.tagline, C.date.short, C.bride.hero + ' & ' + C.groom.hero];
    const mk = () => { const s = el('div', 'mq-item'); parts.forEach(p => { s.append(el('span', null, p)); const i = document.createElement('i'); i.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#sparkle"/></svg>'; i.style.display = 'inline-flex'; s.append(i); }); return s; };
    mqTrack.append(mk()); mqW = mqTrack.firstChild.getBoundingClientRect().width || 800;
    const need = Math.ceil((innerWidth * 2.2) / mqW) + 1; for (let i = 0; i < need; i++) mqTrack.append(mk());
    addEventListener('load', () => { mqW = mqTrack.firstChild.getBoundingClientRect().width || mqW; });
  })();

  /* ==========================================================
     COUNTDOWN
     ========================================================== */
  const cdN = { d: $('#cdD'), h: $('#cdH2'), m: $('#cdM'), s: $('#cdS') };
  const pad = n => String(n).padStart(2, '0');
  function setN(n, v) { if (n.textContent !== v) { n.textContent = v; if (!reduceMotion) { n.classList.remove('flip'); void n.offsetWidth; n.classList.add('flip'); } } }
  function tick() {
    const diff = start.getTime() - Date.now();
    if (diff <= 0) { $('#cdGrid').hidden = true; $('#cdDone').hidden = false; $('#cdDone').textContent = 'We are married!'; return false; }
    const d = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5), m = Math.floor(diff % 36e5 / 6e4), s = Math.floor(diff % 6e4 / 1e3);
    setN(cdN.d, pad(d)); setN(cdN.h, pad(h)); setN(cdN.m, pad(m)); setN(cdN.s, pad(s)); return true;
  }
  if (tick()) { const iv = setInterval(() => { if (!tick()) clearInterval(iv); }, 1000); }

  /* ==========================================================
     CALENDAR (save the date)
     ========================================================== */
  (function () {
    const cal = $('#cal'); const y = start.getFullYear(), m = start.getMonth(), day = start.getDate();
    const month = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'Africa/Lagos' }).format(start);
    const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    cal.append(el('p', 'cal-h', month), el('p', 'cal-y', String(y)));
    const g = el('div', 'cal-g'); ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(d => g.append(el('span', 'dow', d)));
    for (let i = 0; i < first; i++) g.append(el('span'));
    for (let d = 1; d <= days; d++) {
      const s = el('span');
      if (d === day) {
        s.className = 'big';
        s.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="hf" d="M20 31.500S8 24.200 8 15.800C8 12.200 10.700 10 13.700 10c2.400 0 4.600 1.300 6.300 3.600C21.700 11.300 23.900 10 26.300 10 29.300 10 32 12.200 32 15.800 32 24.200 20 31.500 20 31.500z"/><path class="hp" d="M20 31.500S8 24.200 8 15.800C8 12.200 10.700 10 13.700 10c2.400 0 4.600 1.300 6.300 3.600C21.700 11.300 23.900 10 26.300 10 29.300 10 32 12.200 32 15.800 32 24.200 20 31.500 20 31.500z" transform="translate(20 20) scale(1.35) translate(-20 -20)"/></svg>';
        s.append(el('b', null, String(d)));
      } else s.textContent = String(d);
      g.append(s);
    }
    cal.append(g, el('p', 'cal-sub', C.date.long), el('p', 'cal-sub2', C.date.time + ' \u00B7 ' + C.date.city));
  })();

  /* ==========================================================
     CALENDAR FILE / LINKS
     ========================================================== */
  const utc = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const V = C.venues, CE = C.centre;
  const locText = CE.name + ', ' + CE.address;
  const descText = V.map(v => v.role + ': ' + v.hall + ' at ' + v.time).join('\n') + '\nVenue: ' + locText + '\nRSVP and details: ' + C.siteUrl;
  $('#gcalBtn').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + enc(C.date.calendarTitle) + '&dates=' + utc(start) + '/' + utc(end) +
    '&details=' + enc(descText) + '&location=' + enc(locText) + '&ctz=Africa%2FLagos';
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(line) { const out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = ' ' + line.slice(74); } out.push(line); return out.join('\r\n'); }
  function buildICS() {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + C.date.calendarTitle + '//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT', 'UID:' + utc(start) + '-wedding@' + (new URL(C.siteUrl).hostname), 'DTSTAMP:' + utc(new Date()), 'DTSTART:' + utc(start), 'DTEND:' + utc(end),
      'SUMMARY:' + icsEsc(C.date.calendarTitle), 'LOCATION:' + icsEsc(locText), 'DESCRIPTION:' + icsEsc(descText), 'URL:' + C.siteUrl,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding tomorrow', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'];
    return lines.map(fold).join('\r\n') + '\r\n';
  }
  $('#icsBtn').addEventListener('click', () => {
    const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = C.date.icsFile; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('Calendar file downloaded');
  });

  /* ==========================================================
     TIMELINE + VENUE
     ========================================================== */
  const tl = $('#tl');
  V.forEach(v => {
    const li = el('li', 'tl-item'); const dot = el('div', 'tl-dot'); dot.innerHTML = ICON(v.icon || 'rings');
    const card = el('div', 'tl-card'); card.append(el('p', 'tl-time', v.time + ' ' + C.date.tz), el('h3', 'tl-title', v.role), el('p', 'tl-where', v.hall + ', ' + CE.name));
    li.append(dot, card); tl.append(li);
  });
  $('#tlNote').textContent = 'Both events take place at ' + CE.name + ', in different halls of the same centre.';

  $('#vmName').textContent = CE.name; $('#vmAddr').textContent = CE.address;
  const vl = $('#venueList');
  V.forEach(v => {
    const h = el('div', 'hall'); h.append(el('p', 'h-role', v.role), el('p', 'h-name', v.hall), el('p', 'h-time', v.time + ' ' + C.date.tz));
    vl.append(h);
  });
  const mapQ = enc(CE.mapQuery);
  const mapBox = $('#mapBox');
  mapBox.append(el('div', 'map-ph', 'Loading map\u2026'));
  (function () {
    const load = () => { const f = document.createElement('iframe'); f.title = 'Map of ' + CE.name; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true; f.src = 'https://www.google.com/maps?q=' + mapQ + '&output=embed'; mapBox.append(f); };
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: '300px' }); io.observe(mapBox); } else load();
  })();
  const vb = $('#venueBtns');
  const open = el('a', 'btn btn--gold', 'Open in Google Maps'); open.href = CE.mapsUrl || ('https://www.google.com/maps/search/?api=1&query=' + mapQ);
  const dir = el('a', 'btn btn--ghost-dark', 'Get directions'); dir.href = 'https://www.google.com/maps/dir/?api=1&destination=' + mapQ;
  [open, dir].forEach(a => { a.target = '_blank'; a.rel = 'noopener'; vb.append(a); });

  const cv = $('#cardVenues');
  const c0 = el('div', 'cv'); c0.append(el('p', 'cv-name', CE.name.toUpperCase()), el('p', 'cv-addr', CE.address)); cv.append(c0);
  V.forEach(v => { const d = el('div', 'cv'); d.append(el('p', 'cv-lead', v.role + ' \u00B7 ' + v.time), el('p', 'cv-name', v.hall.toUpperCase())); cv.append(d); });

  /* ---------- optional sections ---------- */
  if (C.father.name) { $('#father').hidden = false; $('#fatherName').textContent = C.father.name; if (C.father.role) $('#fatherRole').textContent = C.father.role; else $('#fatherRole').hidden = true; }
  if (C.story.moments.length || C.story.intro || C.story.closing) {
    $('#story').hidden = false; $('#storyIntro').textContent = C.story.intro; $('#storyIntro').hidden = !C.story.intro; $('#storyClose').textContent = C.story.closing; $('#storyClose').hidden = !C.story.closing;
    C.story.moments.forEach(m => { const li = el('li', 'moment'); li.append(el('p', 'm-label', m.label), el('h3', null, m.title), el('p', null, m.text)); $('#timeline').append(li); });
  }
  if (C.party && C.party.length) {
    $('#party').hidden = false;
    C.party.forEach(g => { const b = el('div', 'party-grp'); b.append(el('h3', 'caps', g.title)); const ul = el('ul', 'party-names'); g.names.forEach(n => ul.append(el('li', null, n))); b.append(ul); $('#partyList').append(b); });
  }
  if (C.gifts.accountNumber) {
    $('#gifts').hidden = false; $('#giftMsg').textContent = C.gifts.message; $('#bankName').textContent = C.gifts.bank; $('#bankNum').textContent = C.gifts.accountNumber; $('#bankAcc').textContent = C.gifts.accountName;
    $('#copyBtn').addEventListener('click', async () => {
      const num = C.gifts.accountNumber; let ok = false;
      try { await navigator.clipboard.writeText(num); ok = true; } catch (e) {
        const t = el('textarea'); t.value = num; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.append(t); t.select();
        try { ok = document.execCommand('copy'); } catch (e2) {} t.remove();
      }
      toast(ok ? 'Account number copied' : 'Please copy the number manually');
    });
  }
  if (C.vendors.length) {
    $('#vendors').hidden = false;
    C.vendors.forEach(v => { const li = el('li'); li.append(el('span', 'v-role', v.role), el('span', 'v-who', v.name)); $('#vendorList').append(li); });
  }
  if (C.toast && C.toast.length) { $('#toast-sec').hidden = false; const tlx = $('#toastLines'); C.toast.forEach(t => tlx.append(el('span', null, t))); }

  /* ---------- footer, rsvp lead ---------- */
  $('#rsvpLead').textContent = C.rsvp.lead;
  $('#thanksMsg').textContent = C.footer.thanks;
  $('#shareWa').href = 'https://wa.me/?text=' + enc(C.footer.shareMessage + ' ' + C.siteUrl);

  /* ==========================================================
     FAQ
     ========================================================== */
  const phoneDisp = C.rsvp.call.replace(/^\+234/, '0').replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3');
  const fq = $('#faqList');
  C.faq.forEach((f, i) => {
    const item = el('div', 'faq-item'); const h = el('h3'); const b = el('button', 'faq-q'); b.type = 'button'; b.id = 'fq' + i; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'fa' + i); b.textContent = f.q; h.append(b);
    const pnl = el('div', 'faq-a'); pnl.id = 'fa' + i; pnl.setAttribute('role', 'region'); pnl.setAttribute('aria-labelledby', b.id);
    const wrap = el('div'); const inn = el('div', 'in');
    let p = el('p');
    f.a.forEach(part => {
      if (typeof part === 'string') { if (p.childNodes.length) { inn.append(p); p = el('p'); } p.textContent = part; inn.append(p); p = el('p'); }
      else if (part.text) { p.append(document.createTextNode(part.text.replace('{contactName}', C.rsvp.contactName))); }
      else if (part.phone) {
        const a = el('a', null, phoneDisp); a.href = 'tel:' + C.rsvp.call; p.append(a);
        if (C.rsvp.whatsapp && ('+' + C.rsvp.whatsapp) !== C.rsvp.call) { p.append(document.createTextNode(' (WhatsApp: ')); const w = el('a', null, '+' + C.rsvp.whatsapp); w.href = 'https://wa.me/' + C.rsvp.whatsapp; p.append(w, document.createTextNode(')')); }
        else { p.append(document.createTextNode(' (call or WhatsApp)')); }
        inn.append(p); p = el('p');
      } else if (part.link) { const a = el('a', null, part.link.label); a.href = part.link.href; a.target = '_blank'; a.rel = 'noopener'; p.append(a); inn.append(p); p = el('p'); }
    });
    if (f.swatches) { const row = el('div', 'faq-sw'); C.colours.forEach(c => { const s = el('span'); const d = el('i'); d.style.background = c.hex; s.append(d, document.createTextNode(c.name)); row.append(s); }); inn.append(row); }
    wrap.append(inn); pnl.append(wrap); item.append(h, pnl); fq.append(item);
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') === 'true';
      $$('.faq-q', fq).forEach(x => { x.setAttribute('aria-expanded', 'false'); x.parentElement.nextElementSibling.classList.remove('open'); });
      if (!open) { b.setAttribute('aria-expanded', 'true'); pnl.classList.add('open'); }
    });
  });

  /* ==========================================================
     RSVP + QR PASS
     ========================================================== */
  const form = $('#rsvpForm'), done = $('#rsvpDone'), note = $('#rNote'), gsel = $('#rGuests');
  for (let i = 1; i <= C.rsvp.maxGuests; i++) { const o = el('option', null, i === 1 ? '1 (just me)' : String(i)); o.value = i; gsel.append(o); }
  $$('input[name=attending]').forEach(r => r.addEventListener('change', () => { $('#guestsField').hidden = r.value.startsWith('Regret') && r.checked; }));
  const waMsg = () => 'Hello! This is ' + ($('#rName').value.trim() || '[my name]') + '. ' + (form.attending.value ? 'I ' + (form.attending.value.startsWith('Joy') ? 'joyfully accept' : 'regretfully decline') + ' the invitation' : 'I would like to RSVP') +
    ' to the wedding of ' + C.bride.hero + ' & ' + C.groom.hero + ' on ' + C.date.long + (form.attending.value.startsWith('Joy') ? ' (' + gsel.value + ' guest' + (gsel.value > 1 ? 's' : '') + ').' : '.');
  const waLink = $('#waRsvp'), callLink = $('#callRsvp');
  const upWa = () => { waLink.href = 'https://wa.me/' + C.rsvp.whatsapp + '?text=' + enc(waMsg()); };
  form.addEventListener('input', upWa); form.addEventListener('change', upWa); upWa();
  callLink.href = 'tel:' + C.rsvp.call;

  function fieldErr(id, msg) { const inp = document.getElementById(id), err = document.getElementById(id + 'Err'); err.textContent = msg || ''; const f = inp.closest('.field'); f.classList.toggle('invalid', !!msg); if (inp.setAttribute) inp.setAttribute('aria-invalid', msg ? 'true' : 'false'); }
  function validate() {
    let ok = true, first = null;
    const name = $('#rName').value.trim(), phone = $('#rPhone').value.replace(/[\s\-().]/g, '');
    if (name.length < 2) { fieldErr('rName', 'Please enter your full name.'); ok = false; first = first || $('#rName'); } else fieldErr('rName');
    if (!/^\+?\d{7,15}$/.test(phone)) { fieldErr('rPhone', 'Please enter a valid phone number, e.g. 0803 000 0000.'); ok = false; first = first || $('#rPhone'); } else fieldErr('rPhone');
    if (!form.attending.value) { $('#rAttErr').textContent = 'Please choose one option.'; ok = false; first = first || $('input[name=attending]'); } else $('#rAttErr').textContent = '';
    if (first) first.focus(); return ok;
  }
  function genCode() {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const b = new Uint8Array(8);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(b); else for (let i = 0; i < 8; i++) b[i] = Math.floor(Math.random() * 256);
    return C.rsvp.passPrefix + '-' + Array.from(b, x => abc[x & 31]).join('');
  }
  const passUrl = code => C.rsvp.qrMode === 'code' ? code : C.rsvp.endpoint + (C.rsvp.endpoint.includes('?') ? '&' : '?') + 'v=' + enc(code);

  async function drawPass(cv, p) {
    const logo = new Image(); logo.src = 'assets/logo.webp';
    try { await Promise.race([Promise.all([document.fonts.load('56px "Pinyon Script"'), document.fonts.load('22px "Cinzel"'), logo.decode()]), wait(2000)]); } catch (e) {}
    const W = 720, H = 1040, x = cv.getContext('2d'); cv.width = W; cv.height = H;
    const bg = x.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#FFFBFD'); bg.addColorStop(.55, '#F8EEF6'); bg.addColorStop(1, '#E8F3F8');
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#C79A4B'; x.lineWidth = 3; x.strokeRect(18, 18, W - 36, H - 36); x.strokeStyle = '#8461AA'; x.lineWidth = 1; x.strokeRect(30, 30, W - 60, H - 60);
    if (logo.complete && logo.naturalWidth) { const lw = 190; x.drawImage(logo, (W - lw) / 2, 48, lw, lw * logo.naturalHeight / logo.naturalWidth); }
    x.textAlign = 'center'; x.fillStyle = '#5B3F7C';
    x.font = '500 20px Cinzel, "Times New Roman", serif'; if ('letterSpacing' in x) x.letterSpacing = '6px'; x.fillText('WEDDING ENTRY PASS', W / 2, 266);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillStyle = '#2A2358'; x.font = '58px "Pinyon Script", "Brush Script MT", cursive'; x.fillText(C.bride.hero + ' & ' + C.groom.hero, W / 2, 330);
    x.fillStyle = '#5E5877'; x.font = '500 17px Cinzel, serif'; if ('letterSpacing' in x) x.letterSpacing = '3px'; x.fillText(C.date.long.toUpperCase(), W / 2, 366); if ('letterSpacing' in x) x.letterSpacing = '0px';
    const q = QR.encode(passUrl(p.code)), cell = Math.floor(380 / (q.size + 8)), qs = cell * (q.size + 8), qx = (W - qs) / 2, qy = 392;
    x.fillStyle = '#fff'; x.fillRect(qx - 12, qy - 12, qs + 24, qs + 24); x.strokeStyle = '#C79A4B'; x.lineWidth = 2; x.strokeRect(qx - 12, qy - 12, qs + 24, qs + 24);
    x.fillStyle = '#1B1840'; for (let r = 0; r < q.size; r++) for (let c = 0; c < q.size; c++) if (q.modules[r][c]) x.fillRect(qx + (c + 4) * cell, qy + (r + 4) * cell, cell, cell);
    const y0 = qy + qs + 54;
    x.fillStyle = '#1F2447'; x.font = '600 34px "Cormorant Garamond", Georgia, serif'; x.fillText(p.name.length > 30 ? p.name.slice(0, 29) + '\u2026' : p.name, W / 2, y0);
    x.fillStyle = '#5B3F7C'; x.font = '500 25px Cinzel, serif'; if ('letterSpacing' in x) x.letterSpacing = '4px'; x.fillText(p.code, W / 2, y0 + 46); if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillStyle = '#5E5877'; x.font = '500 24px "Cormorant Garamond", Georgia, serif'; x.fillText('Admits ' + p.guests + (p.guests > 1 ? ' guests' : ' guest'), W / 2, y0 + 84);
    x.font = '400 20px "Cormorant Garamond", Georgia, serif'; x.fillText(C.date.time + ' ' + C.date.tz + '  |  ' + C.centre.name, W / 2, y0 + 118);
  }
  function showDone(p, accepted) {
    form.hidden = true; $('#viewPass').hidden = true; done.hidden = false;
    $('#doneTitle').textContent = accepted ? 'Thank you, ' + p.name.split(' ')[0] + '!' : 'Thank you for letting us know';
    $('#doneText').textContent = accepted ? 'Your RSVP has been received. We can\u2019t wait to celebrate with you.' : 'We\u2019re sorry you can\u2019t make it, and we will be thinking of you on the day.';
    const box = $('#passBox'); box.hidden = !accepted;
    if (accepted) { drawPass($('#passCanvas'), p); petals.burst(innerWidth / 2, innerHeight / 2, 24); }
    done.focus();
  }
  form.addEventListener('submit', async e => {
    e.preventDefault(); note.textContent = ''; note.classList.remove('bad');
    if (!validate()) return;
    if (form.website.value) { form.hidden = true; done.hidden = false; return; }   // honeypot: bots
    if (!C.rsvp.endpoint) { note.textContent = 'Online RSVP is not switched on yet. Please use the WhatsApp or Call buttons below.'; note.classList.add('bad'); return; }
    const accepted = form.attending.value.startsWith('Joy');
    const payload = { name: $('#rName').value.trim(), phone: $('#rPhone').value.trim(), attending: form.attending.value, guests: accepted ? Number(gsel.value) : 0, message: $('#rMsg').value.trim(), code: accepted ? genCode() : '', submittedAt: new Date().toISOString() };
    const btn = $('#rSubmit'); btn.disabled = true; btn.textContent = 'Sending\u2026';
    try {
      await fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      if (accepted) store.set('ej_pass', JSON.stringify({ name: payload.name, guests: payload.guests, code: payload.code }));
      showDone(payload, accepted);
    } catch (err) {
      note.textContent = 'We could not send your RSVP. Please check your connection and try again, or use the WhatsApp button below.'; note.classList.add('bad');
    } finally { btn.disabled = false; btn.textContent = 'Send RSVP'; }
  });
  $('#rAgain').addEventListener('click', () => { done.hidden = true; form.hidden = false; form.reset(); $('#guestsField').hidden = false; if (guest) $('#rName').value = guest; upWa(); refreshViewPass(); $('#rName').focus(); });
  function savedPass() { try { const p = JSON.parse(store.get('ej_pass') || 'null'); return p && p.code ? p : null; } catch (e) { return null; } }
  function refreshViewPass() { $('#viewPass').hidden = !(savedPass() && C.rsvp.endpoint); }
  $('#viewPass').addEventListener('click', () => { const p = savedPass(); if (p) showDone(p, true); });
  refreshViewPass();
  function passBlob() { return new Promise(r => $('#passCanvas').toBlob(r, 'image/png')); }
  $('#passDl').addEventListener('click', async () => {
    const p = savedPass(); const b = await passBlob(); const url = URL.createObjectURL(b); const a = document.createElement('a');
    a.href = url; a.download = 'EJ27-entry-pass' + (p ? '-' + p.code : '') + '.png'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); toast('Pass downloaded');
  });
  $('#passShare').addEventListener('click', async () => {
    const b = await passBlob(); const f = new File([b], 'wedding-entry-pass.png', { type: 'image/png' });
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'My wedding entry pass' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    $('#passDl').click();
  });

  /* ==========================================================
     INTERACTION: card tilt, cursor sparkle
     ========================================================== */
  if (finePointer && !reduceMotion) {
    $$('.tilt').forEach(t => {
      t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; t.style.transform = 'perspective(1100px) rotateY(' + (px * 5).toFixed(2) + 'deg) rotateX(' + (-py * 4).toFixed(2) + 'deg)'; });
      t.addEventListener('pointerleave', () => { t.style.transform = ''; });
    });
    let lastSp = 0;
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || document.body.classList.contains('intro-lock')) return;
      const n = performance.now(); if (n - lastSp < 55) return; lastSp = n;
      const s = el('span', 'sprk'); s.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><use href="#sparkle"/></svg>';
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; document.body.append(s);
      const dx = (Math.random() - .5) * 26, dy = 10 + Math.random() * 26;
      s.animate([{ transform: 'translate(0,0) scale(1) rotate(0)', opacity: .95 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.2) rotate(120deg)', opacity: 0 }], { duration: 750, easing: 'ease-out' }).onfinish = () => s.remove();
    }, { passive: true });
  }

  /* ==========================================================
     SCROLL ENGINE (parallax, progress, scenes, marquee, petals)
     ========================================================== */
  const par = $$('[data-par]').map(n => ({ n, sp: parseFloat(n.dataset.par), top: 0, h: 0, cur: 0, hero: !!n.closest('#hero') }));
  const bar = $('#progress span'), heroInner = $('#heroInner'), heroEl = $('#hero');
  const union = $('#unionTrack'), stick = $('#unionStick'), ringL = $('#ringL'), ringR = $('#ringR'), spark = $('#uSpark'), tlEl = $('#tl');
  let vh = innerHeight, docH = 1, unionTop = 0, unionH = 1, tlTop = 0, tlH = 1, burstDone = false;
  function measure() {
    vh = innerHeight; docH = document.documentElement.scrollHeight;
    par.forEach(o => { const t = o.n.style.transform; o.n.style.transform = ''; const r = o.n.getBoundingClientRect(); o.top = r.top + scrollY; o.h = r.height; o.n.style.transform = t; });
    const ur = union.getBoundingClientRect(); unionTop = ur.top + scrollY; unionH = ur.height;
    const tr = tlEl.getBoundingClientRect(); tlTop = tr.top + scrollY; tlH = tr.height;
  }
  addEventListener('resize', measure); addEventListener('load', measure); setTimeout(measure, 600); setTimeout(measure, 2500);
  let mouseX = 0, mouseY = 0, tmx = 0, tmy = 0;
  if (finePointer) addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; }, { passive: true });
  let lastY = scrollY, vel = 0, lastT = performance.now();
  function setRings(b) {
    const k = ease(b); ringL.setAttribute('cx', lerp(30, 82, k).toFixed(1)); ringR.setAttribute('cx', lerp(190, 138, k).toFixed(1));
    spark.style.opacity = clamp((b - .85) / .15, 0, 1); spark.setAttribute('transform', 'rotate(' + (b * 180) + ' 110 19)');
  }
  function frame(now) {
    const dt = Math.min(2.5, (now - lastT) / 16.667); lastT = now;
    const y = scrollY; vel += ((y - lastY) - vel) * .15; lastY = y;
    // progress bar
    bar.style.transform = 'scaleX(' + clamp(y / Math.max(1, docH - vh), 0, 1).toFixed(4) + ')';
    if (!reduceMotion) {
      // hero content drifts up and fades as you scroll
      if (y < vh * 1.2) { heroInner.style.transform = 'translate3d(0,' + (y * .22).toFixed(1) + 'px,0)'; heroInner.style.opacity = clamp(1 - y / (vh * .85), 0, 1).toFixed(3); }
      mouseX += (tmx - mouseX) * .06; mouseY += (tmy - mouseY) * .06;
      // parallax
      par.forEach(o => {
        const vis = o.top - y < vh + 200 && o.top + o.h - y > -200; if (!vis) return;
        const target = (y + vh / 2 - (o.top + o.h / 2)) * o.sp;
        o.cur += (target - o.cur) * .12;
        const mxo = o.hero ? mouseX * o.sp * -160 : 0, myo = o.hero ? mouseY * o.sp * -110 : 0;
        o.n.style.transform = 'translate3d(' + mxo.toFixed(1) + 'px,' + (o.cur + myo).toFixed(1) + 'px,0)';
      });
      // two become one (scroll scrubbed)
      const p = clamp((y - unionTop) / Math.max(1, unionH - vh), 0, 1);
      if (y > unionTop - vh && y < unionTop + unionH + vh) {
        const a = ease(clamp(p / .45, 0, 1)), b = clamp((p - .4) / .32, 0, 1), c = ease(clamp((p - .68) / .25, 0, 1));
        stick.style.setProperty('--a', a.toFixed(3)); stick.style.setProperty('--b', b.toFixed(3)); stick.style.setProperty('--c', c.toFixed(3)); stick.style.setProperty('--p', p.toFixed(3));
        setRings(b);
        if (b >= .98 && !burstDone) { burstDone = true; const r = stick.getBoundingClientRect(); petals.burst(innerWidth / 2, r.top + r.height * .6, 30); }
        if (b < .5) burstDone = false;
      }
      // timeline line fill
      tlEl.style.setProperty('--tp', clamp((y + vh * .62 - tlTop) / Math.max(1, tlH), 0, 1).toFixed(3));
      // ribbon speed follows scroll
      mqX -= (.7 + Math.abs(vel) * .45) * dt; if (mqX <= -mqW) mqX += mqW; mqTrack.style.transform = 'translate3d(' + mqX.toFixed(1) + 'px,0,0)';
      petals.setVel(vel); petals.frame(dt);
    }
    requestAnimationFrame(frame);
  }
  if (reduceMotion) {
    stick.style.setProperty('--a', 1); stick.style.setProperty('--b', 1); stick.style.setProperty('--c', 1); setRings(1); tlEl.style.setProperty('--tp', 1);
    addEventListener('scroll', () => { bar.style.transform = 'scaleX(' + clamp(scrollY / Math.max(1, docH - vh), 0, 1) + ')'; }, { passive: true });
  }
  setRings(0);
  measure();
  requestAnimationFrame(frame);
})();
