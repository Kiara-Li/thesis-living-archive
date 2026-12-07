/*
  Process map
  - weeks are stations on one straight line, like a subway line map;
    each opens like a spider web into its steps
  - the camera keeps one zoom between weeks and only glides as far as it
    must, down and to the right, the way the eye reads
  - the map keeps what has been opened, so it grows as you explore
  - only the current step and its path stay bright; everything else dims
    (dimmed nodes still open on click, they just don't preview on hover)
  - leaf steps slide out a panel; works open their own page
  - PLAY tab: games that only work while ticked. Connect: drag one node
    onto another to make your own (unsaved) connection. Themes: the whole
    map opens and goes dark, and only what each week was about stays lit
  - the WORKS tab drops a menu; ticking a work plays its process out on the
    map, one node per beat, like a music box running through a song
*/
(() => {
  const A = window.ARCHIVE;
  const SND = window.MusicBox;
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s) => document.querySelector(s);

  const svg = $('#map');
  const world = $('#world');
  const gSpine = $('#g-spine');
  const gEdges = $('#g-edges');
  const gLinks = $('#g-links');
  const gNodes = $('#g-nodes');
  const leader = $('#leader');
  const dragLine = $('#drag-line');
  const dragDot = $('#drag-dot');
  const noteEl = $('#note');
  const orbitEl = $('#orbit');
  const panel = $('#panel');
  const juxta = $('#juxta');
  const soundBtn = $('#sound');
  const menu = $('#works-menu');
  const check = $('#check-menu');
  const worksTab = $('#tab-works');
  const checkTab = $('#tab-check');
  const processTab = $('#tab-process');
  const playTab = $('#tab-play');
  const playMenu = $('#play-menu');
  const gThemes = $('#g-themes');
  const legendPlay = $('#legend-play');

  const IMG = 'assets/img/';
  const thumb = (p) => { const [dir, f] = p.split('/'); return `${IMG}${dir}/thumb/${f}.jpg`; };
  const full = (p) => { const [dir, f] = p.split('/'); return `${IMG}${dir}/full/${f}.jpg`; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  /* ── index the tree ─────────────────────────────── */

  const byId = new Map();
  const root = A.root;
  // `hidden: true` keeps a node in data.js but off the map (for later)
  (function prune(n) {
    n.children = (n.children || []).filter((c) => !c.hidden);
    n.children.forEach(prune);
  })(root);
  (function walk(n, parent, depth, index) {
    n.parent = parent;
    n.depth = depth;
    n.index = index;
    n.children = n.children || [];
    n.week = n.kind === 'week' || n.kind === 'future' ? n : parent ? parent.week : null;
    byId.set(n.id, n);
    n.children.forEach((c, j) => walk(c, n, depth + 1, j));
  })(root, null, 0, 0);
  const weeks = root.children;
  weeks.forEach((w, i) => { w.num = String(i + 1).padStart(2, '0'); });

  const ancestors = (n) => { const out = []; for (let p = n.parent; p; p = p.parent) out.push(p); return out; };
  const dateOf = (n) => (n.week ? n.week.date : '');
  const tagOf = (n) => (n.week && n.week.tag ? `W${n.week.num} · ${n.week.tag}` : n.week ? `W${n.week.num}` : '');

  function collectImages(n, max) {
    const all = [];
    (function w(x) {
      (x.images || []).forEach((p) => all.push(p));
      (x.entries || []).forEach((e) => (e.img || []).forEach((p) => all.push(p)));
      x.children.forEach(w);
    })(n);
    if (all.length <= max) return all;
    return Array.from({ length: max }, (_, i) => all[Math.floor((i * all.length) / max)]);
  }

  /* ── measuring ──────────────────────────────────── */

  const mctx = document.createElement('canvas').getContext('2d');
  const tw = (text, font) => { mctx.font = font; return mctx.measureText(text).width; };
  const F = {
    box: '400 13px "IBM Plex Mono"',
    root: '600 14px "IBM Plex Mono"',
    title: '600 15px Inter',
    sub: '400 10.5px "IBM Plex Mono"',
    pill: '400 10px "IBM Plex Mono"',
    more: '500 10.5px "IBM Plex Mono"',
  };

  function measure(n) {
    measureShape(n);
    n.g.moreW = 14 + tw(`+${n.children.length}`, F.more) + 18;
  }

  function measureShape(n) {
    if (n.kind === 'week' || n.kind === 'future') {
      const pillText = n.kind === 'future' ? `${n.date} · upcoming` : n.date;
      const pillW = tw(pillText, F.pill) + 16;
      const subW = n.tag ? tw(n.tag, F.sub) + 8 : 0;
      const w = 38 + Math.max(tw(n.label, F.title), pillW + subW);
      n.g = { type: 'circle', w, out: w + 10, pillText, pillW };
    } else {
      const isRoot = n.kind === 'root';
      const pad = isRoot ? 14 : 12;
      const label = n.label + (n.kind === 'work' ? '  ↗' : '');
      const w = pad + 16 + 9 + tw(label, isRoot ? F.root : F.box) + pad;
      n.g = { type: 'box', w, h: isRoot ? 38 : 30, pad, label, out: w };
    }
  }

  function ext(n) {
    const more = n.children.length && !S.expanded.has(n.id) && n.kind !== 'root' ? n.g.moreW : 0;
    return n.g.type === 'circle'
      ? { x0: -26, x1: n.g.w + more, y0: -27, y1: 27 }
      : { x0: 0, x1: n.g.w + more, y0: -n.g.h / 2, y1: n.g.h / 2 };
  }

  const center = (n) => (n.g.type === 'circle' ? { x: n.p.x, y: n.p.y } : { x: n.p.x + n.g.w / 2, y: n.p.y });

  /* ── state ──────────────────────────────────────── */

  const S = {
    expanded: new Set(['root']),
    focus: 'root',
    cam: { x: 0, y: 0, k: 1 },
    camT: null,
    links: [],
    panelNode: null,
    noteNo: 0,
    noteFor: null,
    play: { connect: false, themes: false, race: false },
  };
  let visible = [];

  // works ticked in the menu: id → { lit: Set of node ids lit by it, opened: Set it expanded, … }
  const tours = new Map();
  function litAll() {
    const s = new Set();
    for (const t of tours.values()) t.lit.forEach((id) => s.add(id));
    return s;
  }

  /* ── building SVG for a node ────────────────────── */

  const ICON = {
    root: 'M0.6 0.6h14.8v3.8H0.6z M1.8 4.4v7.8h12.4V4.4 M6 7.2h4',
    folder: 'M0.6 1.2h5.2l1.6 1.8h7.9v9.2H0.6z',
    doc: 'M0.6 0.6h8.6l5.2 5.2v6.6H0.6z M9.2 0.6v5.2h5.2',
    work: 'M0.6 0.6h14.8v11.8H0.6z M4.4 9.4l6.6-6.2 M6.4 3.2h4.6v4.6',
    video: 'M0.6 0.6h14.8v11.8H0.6z M6.2 3.6v5.8l4.8-2.9z',
    page: 'M0.6 0.6h14.8v11.8H0.6z M0.6 3.6h14.8 M2.4 2.1h0.6 M4.2 2.1h0.6',
    image: 'M0.6 0.6h14.8v11.8H0.6z M0.6 10.2l4.4-4.2 3.4 3.2 2.4-2 4.6 3.8 M11 3.8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
    list: 'M0.6 1.6h1.4 M4.4 1.6h11 M0.6 6.5h1.4 M4.4 6.5h11 M0.6 11.4h1.4 M4.4 11.4h11',
    links: 'M8 0.7a5.8 5.8 0 1 0 0.001 0z M2.2 6.5h11.6 M8 0.7c-2.4 2.8-2.4 8.8 0 11.6 M8 0.7c2.4 2.8 2.4 8.8 0 11.6',
    mail: 'M0.6 0.6h14.8v11.8H0.6z M0.6 0.6l7.4 6.2 7.4-6.2',
    chat: 'M0.6 0.6h14.8v8.6H6.4l-3.6 3.2v-3.2H0.6z',
  };

  // which icon a node gets: an explicit `icon`, else what it holds
  function iconFor(n) {
    if (n.kind === 'root') return ICON.root;
    if (n.kind === 'work') return ICON.work;
    if (n.icon && ICON[n.icon]) return ICON[n.icon];
    if (n.children.length) return ICON.folder;
    if (n.video) return ICON.video;
    if (n.embed) return ICON.page;
    if ((n.entries && n.entries.length) || (n.images && n.images.length)) return ICON.image;
    if (n.sections && n.sections.length) return ICON.list;
    if (n.links && n.links.length && !n.text) return ICON.links;
    return ICON.doc;
  }

  function build(n) {
    measure(n);
    const g = el('g', { class: `node ${n.kind}`, 'data-id': n.id }, gNodes);
    n.el = g;
    const e = ext(n);
    n.hit = el('rect', { class: 'hit', x: e.x0 - 4, y: e.y0 - 4, width: e.x1 - e.x0 + 8, height: e.y1 - e.y0 + 8 }, g);

    if (n.g.type === 'circle') {
      el('circle', { class: 'ring', r: 24 }, g);
      if (n.kind === 'week') el('circle', { class: 'disc', r: 18.5 }, g);
      el('text', { class: 'num', x: 0, y: 0.5 }, g).textContent = n.num;
      el('text', { class: 'title', x: 38, y: -8 }, g).textContent = n.label;
      el('rect', { class: 'pill-r', x: 38.5, y: 4.5, width: n.g.pillW, height: 17, rx: 8.5 }, g);
      el('text', { class: 'pill-t', x: 46.5, y: 13.5 }, g).textContent = n.g.pillText;
      if (n.tag) el('text', { class: 'sub', x: 38 + n.g.pillW + 8, y: 13.5 }, g).textContent = n.tag;
    } else {
      const { w, h, pad } = n.g;
      el('rect', { class: 'box', x: 0, y: -h / 2, width: w, height: h }, g);
      if (n.kind === 'work') el('rect', { class: 'box box-in', x: 3, y: -h / 2 + 3, width: w - 6, height: h - 6 }, g);
      el('path', { class: 'icon', d: iconFor(n), transform: `translate(${pad},-6.5)` }, g);
      el('text', { x: pad + 25, y: 0.5 }, g).textContent = n.g.label;
    }

    if (n.children.length && n.kind !== 'root') {
      const mg = el('g', { class: 'more-g' }, g);
      const mx = n.g.w + 14;
      el('line', { class: 'more-l', x1: n.g.w + 2, y1: 0, x2: mx, y2: 0 }, mg);
      el('rect', { class: 'more', x: mx, y: -9, width: n.g.moreW - 14, height: 18, rx: 9 }, mg);
      el('text', { class: 'more-t', x: mx + (n.g.moreW - 14) / 2, y: 0.5, 'text-anchor': 'middle' }, mg).textContent = `+${n.children.length}`;
      mg.addEventListener('click', (e) => { e.stopPropagation(); growAll(n); });
      n.moreEl = mg;
    }

    g.style.opacity = '0';
    requestAnimationFrame(() => { g.style.opacity = ''; });
    g.addEventListener('pointerenter', (e) => { if (!drag && e.pointerType !== 'touch') hoverStart(n); });
    g.addEventListener('pointerleave', () => hoverEnd(n));
  }

  function refreshHit(n) {
    const e = ext(n);
    n.hit.setAttribute('width', e.x1 - e.x0 + 8);
    if (n.moreEl) n.moreEl.style.display = S.expanded.has(n.id) ? 'none' : '';
  }

  /* ── layout ─────────────────────────────────────── */

  // every branch diagonal runs at this one angle (1 = 45°)
  const SLOPE = 1;

  // a branch: leave at 45° until level with the child, then run straight in
  function clade(x1, y1, x2, y2) {
    const dx = Math.abs(y2 - y1) * SLOPE;
    if (dx < 0.5 || x2 - x1 < dx) return `M${x1},${y1}L${x2},${y2}`;
    return `M${x1},${y1}L${x1 + dx},${y2}H${x2}`;
  }

  // every week sits on this one vertical line
  const LINE_X = 30;
  // track between one station's branch and the next station
  const TRACK = 52;

  // vertical room a branch needs (islands are placed on their own)
  function span(n) {
    const own = n.g.type === 'circle' ? 54 : n.g.h;
    if (!S.expanded.has(n.id)) return own;
    const kids = n.children.filter((c) => !c.island);
    const gap = n.depth <= 1 ? 16 : 10;
    const sum = kids.reduce((s, c) => s + span(c), 0) + gap * Math.max(0, kids.length - 1);
    return Math.max(own, sum);
  }

  // Each child gets its own vertical slot, so branches never overlap.
  // Siblings line up in one column, like the labels of a cladogram.
  function place(n, x, y, local, islands) {
    local.set(n.id, { x, y });
    if (!S.expanded.has(n.id)) return;
    const kids = n.children.filter((c) => !c.island);
    const gap = n.depth <= 1 ? 16 : 10;
    const total = kids.reduce((s, c) => s + span(c), 0) + gap * Math.max(0, kids.length - 1);
    const ox = x + n.g.out;
    let top = y - total / 2;
    const slots = kids.map((c) => { const h = span(c); const cy = top + h / 2; top += h + gap; return cy; });
    // the column sits far enough right for every 45° branch to reach its row
    const run = Math.max(0, ...slots.map((cy) => Math.abs(cy - y)));
    const col = ox + 36 + run * SLOPE;
    kids.forEach((c, i) => place(c, col, slots[i], local, islands));
    n.children.filter((c) => c.island).forEach((c) => islands.push({ c, from: n }));
  }

  // a week and everything opened under it, in local coordinates
  function layoutWeek(wk) {
    const local = new Map();
    const islands = [];
    place(wk, 0, 0, local, islands);
    // islands grow apart from the rest, joined by a long dotted line
    while (islands.length) {
      const { c, from } = islands.shift();
      let maxX = -Infinity;
      for (const [id, p] of local) maxX = Math.max(maxX, p.x + ext(byId.get(id)).x1);
      place(c, maxX + 140, local.get(from.id).y - 24, local, islands);
    }
    return local;
  }

  function layout() {
    visible = [];
    (function w(n) {
      if (!n.el) build(n);
      visible.push(n);
      if (S.expanded.has(n.id)) n.children.forEach(w);
    })(root);
    visible.forEach(refreshHit);

    root.t = { x: LINE_X - 16, y: 0 };
    let cursor = 58;
    weeks.forEach((wk) => {
      const local = layoutWeek(wk);
      let y0 = Infinity; let y1 = -Infinity;
      for (const [id, p] of local) { const e = ext(byId.get(id)); y0 = Math.min(y0, p.y + e.y0); y1 = Math.max(y1, p.y + e.y1); }
      const wx = LINE_X;
      const wy = cursor - y0;
      for (const [id, p] of local) byId.get(id).t = { x: p.x + wx, y: p.y + wy };
      cursor = wy + y1 + TRACK;
    });

    // branches folded away (a work unticked in the menu) fade out; if they
    // open again later they grow out of their parent like the first time
    const vis = new Set(visible);
    for (const n of byId.values()) {
      if (!n.el) continue;
      const gone = !vis.has(n);
      if (gone === n.el.classList.contains('gone')) continue;
      n.el.classList.toggle('gone', gone);
      const e = edgeEls.get(n.id);
      if (e) e.g.classList.toggle('gone', gone);
      if (!gone) n.p = null;
    }

    for (const n of visible) {
      if (!n.p) {
        const from = n.parent && n.parent.p ? { x: n.parent.p.x + n.parent.g.out, y: n.parent.p.y } : n.t;
        n.p = { ...from };
      }
    }
  }

  /* ── edges ──────────────────────────────────────── */

  const edgeEls = new Map();
  const spineEls = [];

  function edgeFor(n) {
    let e = edgeEls.get(n.id);
    if (!e) {
      const g = el('g', { class: `edge${n.island ? ' island' : ''}` }, gEdges);
      e = { g, path: el('path', {}, g), a: el('circle', { r: 2.4 }, g), b: el('circle', { r: 2.4 }, g) };
      edgeEls.set(n.id, e);
    }
    return e;
  }

  function spineAt(i) {
    if (!spineEls[i]) {
      const g = el('g', { class: 'spine' }, gSpine);
      spineEls[i] = { g, path: el('path', {}, g) };
    }
    return spineEls[i];
  }

  function drawEdges(active) {
    for (const n of visible) {
      if (!n.parent || n.parent === root) continue;
      const e = edgeFor(n);
      const x1 = n.parent.p.x + n.parent.g.out; const y1 = n.parent.p.y;
      const x2 = n.p.x; const y2 = n.p.y;
      e.path.setAttribute('d', clade(x1, y1, x2, y2));
      e.a.setAttribute('cx', x1); e.a.setAttribute('cy', y1);
      e.b.setAttribute('cx', x2); e.b.setAttribute('cy', y2);
      e.g.classList.toggle('dim', !(active.has(n.id) && active.has(n.parent.id)));
    }

    // the line: straight down through every station
    for (let i = 0; i < weeks.length - 1; i++) {
      const a = weeks[i]; const b = weeks[i + 1];
      const s = spineAt(i);
      s.path.setAttribute('d', `M${a.p.x},${a.p.y}V${b.p.y}`);
      s.g.classList.toggle('future', b.kind === 'future');
      s.g.classList.toggle('dim', !(active.has(a.id) && active.has(b.id)));
    }

    // past the last station the track trails off: the archive is still growing
    const last = weeks[weeks.length - 1];
    const tail = spineAt(weeks.length - 1);
    tail.g.classList.add('tail');
    tail.path.setAttribute('d', `M${last.p.x},${last.p.y + 34}V${last.p.y + 84}`);
    tail.g.classList.toggle('dim', !active.has(last.id));
  }

    /* ── user links ─────────────────────────────────── */

  function drawLinks() {
    for (const L of S.links) {
      if (!L.g) {
        L.g = el('g', { class: 'ulink' }, gLinks);
        L.path = el('path', {}, L.g);
        L.da = el('circle', { r: 3 }, L.g);
        L.db = el('circle', { r: 3 }, L.g);
        L.lab = el('g', { class: 'ul-label' }, L.g);
        el('rect', { x: -22, y: -9, width: 44, height: 18, rx: 9 }, L.lab);
        el('text', { x: 0, y: 0 }, L.lab).textContent = `↔ ${String(L.n).padStart(2, '0')}`;
        L.lab.addEventListener('click', (e) => { e.stopPropagation(); openJuxta(L); });
      }
      const a = center(L.a); const b = center(L.b);
      const mx = (a.x + b.x) / 2; const my = (a.y + b.y) / 2;
      const dx = b.x - a.x; const dy = b.y - a.y; const d = Math.hypot(dx, dy) || 1;
      const bend = Math.min(90, d * 0.22);
      const cx = mx - (dy / d) * bend; const cy = my + (dx / d) * bend;
      L.path.setAttribute('d', `M${a.x},${a.y}Q${cx},${cy} ${b.x},${b.y}`);
      L.da.setAttribute('cx', a.x); L.da.setAttribute('cy', a.y);
      L.db.setAttribute('cx', b.x); L.db.setAttribute('cy', b.y);
      L.lab.setAttribute('transform', `translate(${(mx + cx) / 2},${(my + cy) / 2})`);
    }
  }

  /* ── focus / dimming ────────────────────────────── */

  function activeSet() {
    if (S.play.themes) return new Set();
    const f = byId.get(S.focus);
    const lit = litAll();
    // at the root with works ticked: only their threads stay bright
    if (f === root && lit.size) return new Set(['root', ...lit]);
    const act = new Set([f.id, ...ancestors(f).map((a) => a.id)]);
    if (S.expanded.has(f.id)) f.children.forEach((c) => act.add(c.id));
    lit.forEach((id) => act.add(id));
    return act;
  }

  let active = new Set();
  function updateClasses() {
    active = activeSet();
    for (const n of visible) {
      n.el.classList.toggle('dim', !active.has(n.id));
      n.el.classList.toggle('focus', n.id === S.focus);
    }
  }

  /* ── camera ─────────────────────────────────────── */

  const toScreen = (x, y) => ({ x: S.cam.x + x * S.cam.k, y: S.cam.y + y * S.cam.k });
  const toWorld = (x, y) => ({ x: (x - S.cam.x) / S.cam.k, y: (y - S.cam.y) / S.cam.k });

  function viewport() {
    const W = innerWidth; const H = innerHeight; const mobile = W < 640; const narrow = W < 1000;
    const v = { l: mobile ? 16 : 56, t: mobile ? 84 : 96, r: W - (mobile ? 16 : 56), b: H - (mobile ? 130 : 64) };
    if (S.panelNode && panel.classList.contains('open')) {
      const pw = panel.getBoundingClientRect().width;
      if (pw >= W - 40) return v; // panel covers everything on phones
      if (panel.classList.contains('right')) v.r = W - pw - 32; else v.l = pw + 32;
    } else if (menu.classList.contains('open')) {
      const r = menu.getBoundingClientRect();
      if (mobile) v.t = r.bottom + 16; else v.r = r.left - 32;
    } else if (noteEl.classList.contains('show')) {
      if (narrow) v.b = H - noteEl.getBoundingClientRect().height - 80;
      else v.r = W - 250 - 70;
    }
    return v;
  }

  function fitTo(nodes, instant, minK = 0.32) {
    let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity;
    for (const n of nodes) {
      const e = ext(n);
      x0 = Math.min(x0, n.t.x + e.x0); x1 = Math.max(x1, n.t.x + e.x1);
      y0 = Math.min(y0, n.t.y + e.y0); y1 = Math.max(y1, n.t.y + e.y1);
    }
    const v = viewport();
    const k = clamp(Math.min((v.r - v.l) / (x1 - x0 || 1), (v.b - v.t) / (y1 - y0 || 1)), minK, 1.05);
    const cam = {
      k,
      x: (v.l + v.r) / 2 - ((x0 + x1) / 2) * k,
      // centred; if taller than the view, align to the top instead
      y: (v.t + v.b) / 2 - ((y0 + y1) / 2) * k + Math.max(0, ((y1 - y0) * k - (v.b - v.t)) / 2),
    };
    if (instant) { S.cam = cam; S.camT = null; } else S.camT = cam;
  }

  // Inside the archive the zoom stays put and the view moves as little as it
  // can: nothing if the step and its branch are already on screen, otherwise
  // just far enough. Only a branch too big for the screen zooms out.
  function glideTo(nodes, instant, k0, keep) {
    let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity;
    for (const n of nodes) {
      const e = ext(n);
      x0 = Math.min(x0, n.t.x + e.x0); x1 = Math.max(x1, n.t.x + e.x1);
      y0 = Math.min(y0, n.t.y + e.y0); y1 = Math.max(y1, n.t.y + e.y1);
    }
    const v = viewport();
    // on a phone a wide branch runs off to the right (drag to follow it)
    // rather than shrinking the text past reading
    const fitW = innerWidth < 640 ? Infinity : (v.r - v.l) / (x1 - x0 || 1);
    const k = Math.min(k0, fitW, (v.b - v.t) / (y1 - y0 || 1));
    const base = S.camT || S.cam;
    let { x, y } = base;
    if (Math.abs(base.k - k) > 0.005) {
      // coming in from the overview (or a big branch): keep the line where the eye is
      const line = base.x + LINE_X * base.k;
      x = clamp(line, v.l + 40, v.r) - LINE_X * k;
      y = (v.t + v.b) / 2 - ((y0 + y1) / 2) * k;
    }
    // sideways, nudge just enough; the left edge wins when both don't fit
    if (x + x1 * k > v.r) x -= x + x1 * k - v.r;
    if (x + x0 * k < v.l) x += v.l - (x + x0 * k);
    // a phone can't fit a wide branch: slide on to the right to show what
    // just grew, as far as the clicked node can go without leaving the screen
    if (keep && x + x1 * k > v.r) {
      const kx0 = keep.t.x + ext(keep).x0;
      x -= Math.max(0, Math.min(x + x1 * k - v.r, x + kx0 * k - v.l));
    }
    // vertically, when it has to move, it settles in the upper part of the
    // screen, leaving room below for the next week to open without moving again
    if (y + y1 * k > v.b || y + y0 * k < v.t) {
      const room = v.b - v.t - (y1 - y0) * k;
      y = v.t + clamp(room, 0, (v.b - v.t) * 0.18) - y0 * k;
    }
    const cam = { k, x, y };
    if (instant) { S.cam = cam; S.camT = null; } else S.camT = cam;
  }

  function frameFocus(instant) {
    if (S.play.themes && thItems.length) { themeCam(); return; }
    const f = byId.get(S.focus);
    const lit = litAll();
    if (f === root && lit.size) { fitTo([...lit].map((id) => byId.get(id)), instant, 0.32); return; }
    let set;
    if (f === root) set = [...weeks];
    else {
      set = [f];
      if (f.parent && f.parent !== root && !f.island) set.push(f.parent);
      if (S.expanded.has(f.id)) set.push(...f.children);
    }
    if (f === root) fitTo(set, instant, 0.32);
    else glideTo(set, instant, innerWidth < 640 ? 0.55 : 0.9, innerWidth < 640 ? f : null);
  }

  /* ── animation loop ─────────────────────────────── */

  let raf = null;
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  function frame() {
    raf = null;
    let moving = false;
    for (const n of visible) {
      const dx = n.t.x - n.p.x; const dy = n.t.y - n.p.y;
      if (Math.abs(dx) + Math.abs(dy) > 0.3) { n.p.x += dx * 0.17; n.p.y += dy * 0.17; moving = true; } else { n.p.x = n.t.x; n.p.y = n.t.y; }
      n.el.setAttribute('transform', `translate(${n.p.x.toFixed(2)},${n.p.y.toFixed(2)})`);
    }
    if (S.camT) {
      const c = S.cam; const t = S.camT;
      const d = Math.abs(t.x - c.x) + Math.abs(t.y - c.y) + Math.abs(t.k - c.k) * 400;
      if (d > 0.3) { c.x += (t.x - c.x) * 0.12; c.y += (t.y - c.y) * 0.12; c.k += (t.k - c.k) * 0.12; moving = true; } else { S.cam = { ...t }; S.camT = null; }
    }
    world.setAttribute('transform', `translate(${S.cam.x.toFixed(2)},${S.cam.y.toFixed(2)}) scale(${S.cam.k.toFixed(4)})`);
    drawEdges(active);
    drawLinks();
    drawThemes();
    drawLeader();
    placeOrbit();
    if (moving) kick();
  }

  /* ── click → grow / open ────────────────────────── */

  function setHash(n) {
    const url = n === root ? location.pathname + location.search : `#${n.id}`;
    try { history.replaceState(null, '', url); } catch (e) { /* file:// */ }
  }

  function focus(n, opts = {}) {
    S.focus = n.id;
    layout();
    updateClasses();
    if (n.children.length || n === root) showNote(n); else hideNote();
    frameFocus(opts.instant);
    setHash(n);
    kick();
  }

  function hasPanel(n) {
    return !!((n.images && n.images.length) || (n.entries && n.entries.length) || (n.sections && n.sections.length)
      || (n.blocks && n.blocks.length) || n.table || (n.links && n.links.length) || n.embed || n.video || n.todo);
  }

  function activate(n, opts = {}) {
    hoverEnd(n, true);
    finishTours();
    if (!opts.pill) dropBloom();
    if (n.kind === 'future') { SND.low(); return; }
    SND.node(n);
    // a work with children: the pill grows the branch, the box opens the work
    if (n.kind === 'work' && !(opts.pill && n.children.length)) {
      n.el.classList.add('focus');
      if (/^https?:/.test(n.href)) window.open(n.href, '_blank', 'noopener');
      else setTimeout(() => { location.href = n.href; }, 280);
      return;
    }
    if (n === root) { closePanel(false); focus(root); return; }
    // a branch grows; if it also holds its own material, its panel opens
    // at the same time, with the new branches beside it
    if (n.children.length) {
      const fresh = !S.expanded.has(n.id);
      S.expanded.add(n.id);
      closePanel(false);
      focus(n);
      // the +N pill is about what is behind the node, so it leaves the panel shut
      if (hasPanel(n) && !opts.bare) openPanel(n);
      if (fresh) SND.arpeggio(n.children);
    } else {
      focus(n);
      openPanel(n);
    }
  }

  // the +N pill: one click and everything behind it comes out, one node per beat,
  // and only that branch stays lit, the way a ticked work lights only its own thread
  let bloom = null;
  let bloomTour = null;

  function endBloom() {
    if (!bloom) return;
    clearTimeout(bloom.timer);
    while (bloom.i < bloom.q.length) S.expanded.add(bloom.q[bloom.i++].id);
    bloom = null;
    if (bloomTour) shownUnder(bloomTour.from).forEach((x) => bloomTour.lit.add(x.id));
    layout();
    updateClasses();
    kick();
  }

  // the visitor moves on: the branch stays open, the thread stops being the lit one
  function dropBloom() {
    endBloom();
    if (!bloomTour) return;
    tours.delete('bloom');
    bloomTour = null;
    updateClasses();
  }

  // everything open under n, for the camera to hold
  function shownUnder(n) {
    const out = [n];
    (function w(x) { if (!S.expanded.has(x.id)) return; x.children.forEach((c) => { out.push(c); w(c); }); })(n);
    return out;
  }

  function growAll(n) {
    dropBloom();
    activate(n, { pill: true, bare: true });
    const q = [];
    (function w(x) { x.children.forEach((c) => { if (c.children.length && !S.expanded.has(c.id)) q.push(c); w(c); }); })(n);
    bloomTour = { from: n, lit: new Set(), opened: new Set(), beats: [], i: 0, timer: null, closing: false };
    tours.set('bloom', bloomTour);
    shownUnder(n).forEach((x) => bloomTour.lit.add(x.id));
    updateClasses();
    if (!q.length) { kick(); return; }
    bloom = { q, i: 0, timer: null };
    (function beat() {
      if (!bloom) return;
      if (bloom.i >= bloom.q.length) { bloom = null; return; }
      const x = bloom.q[bloom.i++];
      S.expanded.add(x.id);
      SND.node(x, 0, 0.5);
      layout();
      shownUnder(n).forEach((y) => bloomTour.lit.add(y.id));
      updateClasses();
      // the camera walks with the growing tip instead of pulling back off everything
      const near = [x, ...x.children];
      if (x.parent) near.push(x.parent);
      glideTo(near, false, innerWidth < 640 ? 0.55 : 0.9, innerWidth < 640 ? x : null);
      kick();
      bloom.timer = setTimeout(beat, BEAT);
    })();
  }

  function stepUp() {
    if (S.panelNode) { closePanel(true); return; }
    const f = byId.get(S.focus);
    if (f.parent) { SND.low(); focus(f.parent); }
  }

  /* ── side note (footnote) ───────────────────────── */

  function showNote(n) {
    if (openSheetName() || S.play.themes) { hideNote(); return; }
    const text = n === root ? A.root.text : n.text;
    if (!text && !n.date) { hideNote(); return; }
    S.noteNo += 1;
    S.noteFor = n;
    const meta = n === root
      ? `<span class="pill">updated ${esc(A.meta.updated)}</span><span class="pill">${weeks.filter((w) => w.kind === 'week').length} weeks</span>`
      : `<span class="pill">${esc(dateOf(n))}</span><span class="pill">${esc(tagOf(n))}</span>`;
    noteEl.innerHTML = `
      <div class="n-meta">${meta}</div>
      ${text ? String(text).split(/\n\s*\n/).map((t, i) => `<p>${i === 0 ? `<sup>${S.noteNo}</sup>` : ''}${esc(t)}</p>`).join('') : ''}
      ${n === root ? '<p style="color:var(--mute)">Start with a week.</p>' : ''}`;
    noteEl.classList.add('show');
  }

  function hideNote() { noteEl.classList.remove('show'); S.noteFor = null; }

  function drawLeader() {
    const n = S.noteFor;
    if (!n || n === root || !noteEl.classList.contains('show') || innerWidth < 1000) { leader.setAttribute('d', ''); return; }
    const r = noteEl.getBoundingClientRect();
    const endX = n.g.type === 'circle' ? n.p.x + n.g.w + 6 : n.p.x + n.g.w;
    const p = toScreen(endX, n.p.y);
    const sx = r.left - 8; const sy = r.top + 10;
    leader.setAttribute('d', `M${sx},${sy}H${Math.max(p.x + 20, sx - 40)}L${p.x + 4},${p.y}`);
  }

  /* ── panel ──────────────────────────────────────── */

  function openPanel(n) {
    closeSheets(true);
    hideNote();
    const sp = toScreen(center(n).x, center(n).y);
    const side = sp.x > innerWidth * 0.55 ? 'left' : 'right';
    const crumbs = ancestors(n).reverse().filter((a) => a !== root);
    const imgs = n.images || [];

    let html = `
      <div class="p-top">
        <div class="p-crumb">${crumbs.map((c) => `<button type="button" data-go="${c.id}">${esc(c.week === c ? 'W' + c.num : c.label)}</button>`).join(' / ') || 'Living Archive'}</div>
        <button class="p-close" type="button">× CLOSE</button>
      </div>
      <h2>${esc(n.title || n.label)}</h2>
      <div class="p-meta">${dateOf(n) ? `<span class="pill">${esc(dateOf(n))}</span>` : ''}${tagOf(n) ? `<span class="pill">${esc(tagOf(n))}</span>` : ''}</div>
      ${n.text ? String(n.text).split(/\n\s*\n/).map((t) => `<p class="p-text">${esc(t)}</p>`).join('') : ''}
      ${n.todo ? `<div class="todo"><b>TO ADD</b>${esc(n.todo)}</div>` : ''}`;

    if (n.table && n.table.rows) {
      html += `<section class="tbl"><table>${n.table.head ? `<thead><tr>${n.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${n.table.rows
        .map((r) => `<tr>${r.map((c, k) => (k === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`)
        .join('')}</tbody></table></section>`;
    }
    if (n.blocks && n.blocks.length) {
      // a block can go without a title, and `quote: true` sets it in from the edge
      html += n.blocks.map((bl) => `<section class="block${bl.quote ? ' quote' : ''}">${bl.title ? `<h3>${esc(bl.title)}</h3>` : ''}${String(bl.text || '').split(/\n\s*\n/).map((t) => `<p class="p-text">${esc(t)}</p>`).join('')}</section>`).join('');
    }
    if (imgs.length) {
      html += `<section><h3>Material <span>${imgs.length}</span></h3><div class="grid">${imgs
        .map((p, i) => `<button type="button" data-img="${i}"><img loading="lazy" src="${thumb(p)}" alt=""></button>`)
        .join('')}</div></section>`;
    }
    if (n.sections && n.sections.length) {
      let k = 0;
      html += n.sections.map((sec) => `<section class="steps"><h3>${esc(sec.title)} <span>${sec.items.length}</span></h3><ol>${sec.items
        .map((t) => `<li><span class="s-no">${String(++k).padStart(2, '0')}</span><span>${esc(t)}</span></li>`)
        .join('')}</ol></section>`).join('');
    }
    // a live page inside the panel (e.g. the TRACE survey)
    if (n.embed) {
      html += `<section class="embed">${n.embedHint ? `<p class="embed-hint">↓ ${esc(n.embedHint)}</p>` : ''}<div class="embed-frame"><iframe src="${esc(n.embed)}" title="${esc(n.title || n.label)}" loading="lazy"${n.embedAllow ? ` allow="${esc(n.embedAllow)}"` : ''}></iframe></div>
        <a class="embed-open" href="${esc(n.embed)}" target="_blank" rel="noopener">Open in a new tab ↗</a></section>`;
    }
    // a video (YouTube id) shown in the panel
    if (n.video) {
      html += `<section class="video-sec"><div class="v-embed"><iframe src="https://www.youtube-nocookie.com/embed/${esc(n.video)}?rel=0&amp;playsinline=1&amp;modestbranding=1" title="${esc(n.title || n.label)}" loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></section>`;
    }
    const entryItems = [];
    if (n.entries && n.entries.length) {
      const paras = (t) => String(t).split(/\n\s*\n/).map((x) => `<p>${esc(x)}</p>`).join('');
      // story: text first, then its photos (a field-trip walk-through)
      if (n.story) {
        html += `<section class="entries story">${n.entries.map((e, k) => {
          const col = e.layout === 'column';
          const many = (e.img || []).length > 1 && !col;
          const btns = (e.img || []).map((p) => {
            entryItems.push({ src: full(p), caption: `${n.label} — ${String(k + 1).padStart(2, '0')}` });
            return `<button type="button" data-entry="${entryItems.length - 1}"><img loading="lazy" src="${many ? thumb(p) : full(p)}" alt=""></button>`;
          }).join('');
          return `<article class="entry">${e.text ? `<div class="e-text">${paras(e.text)}</div>` : ''}<div class="e-imgs e-n${(e.img || []).length}${col ? ' e-col' : ''}">${btns}</div></article>`;
        }).join('')}</section>`;
      } else
      html += `<section class="entries"><h3>Collection <span>${n.entries.length}</span></h3>${n.entries.map((e, k) => {
        const btns = (e.img || []).map((p) => {
          entryItems.push({ src: full(p), caption: e.source || String(k + 1).padStart(2, '0') });
          return `<button type="button" data-entry="${entryItems.length - 1}"><img loading="lazy" src="${full(p)}" alt=""></button>`;
        }).join('');
        const src = e.source ? (e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.source)} ↗</a>` : esc(e.source)) : '';
        const more = e.more ? `<details><summary>${esc(e.more.label || 'More')}</summary>${paras(e.more.text || '')}${e.more.notes && e.more.notes.length ? `<ol class="fn">${e.more.notes.map((f) => `<li>${esc(f.text)}${f.url ? ` <a href="${esc(f.url)}" target="_blank" rel="noopener">↗</a>` : ''}</li>`).join('')}</ol>` : ''}</details>` : '';
        return `<article class="entry">
          <div class="e-imgs e-n${(e.img || []).length}">${btns}</div>
          <div class="e-meta"><span class="e-no">${String(k + 1).padStart(2, '0')}</span>${src ? `<span class="e-src">${src}</span>` : ''}</div>
          ${e.about ? `<p class="e-about">${esc(e.about)}</p>` : ''}
          ${e.text ? `<p class="e-text">${esc(e.text)}</p>` : ''}
          ${more}
        </article>`;
      }).join('')}</section>`;
    }
    if (n.links && n.links.length) {
      html += `<section><h3>Links</h3><ul>${n.links
        .map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">↗ ${esc(l.label)}</a></li>`)
        .join('')}</ul></section>`;
    }
    if (n.children.length) {
      html += `<section class="kids"><h3>Contains <span>${n.children.length}</span></h3><ul>${n.children
        .map((c, i) => `<li><button type="button" data-kid="${c.id}"><span style="color:var(--mute)">${String(i + 1).padStart(2, '0')}</span>${esc(c.label)}${c.kind === 'work' ? ' ↗' : ''}</button></li>`)
        .join('')}</ul></section>`;
    }

    panel.innerHTML = html;
    panel.scrollTop = 0;
    panel.className = `panel ${side}${n.embed ? ' wide' : ''}`;
    void panel.offsetWidth;
    panel.classList.add('open');
    S.panelNode = n;

    panel.querySelector('.p-close').onclick = () => closePanel(true);
    panel.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => activate(byId.get(b.dataset.go)); });
    panel.querySelectorAll('[data-kid]').forEach((b) => { b.onclick = () => activate(byId.get(b.dataset.kid)); });
    const items = imgs.map((p, i) => ({ src: full(p), caption: `${n.label} — ${String(i + 1).padStart(2, '0')}` }));
    panel.querySelectorAll('[data-img]').forEach((b) => { b.onclick = () => window.Lightbox.open(items, +b.dataset.img); });
    panel.querySelectorAll('[data-entry]').forEach((b) => { b.onclick = () => window.Lightbox.open(entryItems, +b.dataset.entry); });

    frameFocus();
    kick();
  }

  function closePanel(refocus) {
    if (!S.panelNode) return;
    const n = S.panelNode;
    S.panelNode = null;
    panel.classList.remove('open');
    if (!refocus) return;
    if (n.children.length) { showNote(n); frameFocus(); kick(); } else if (n.parent) focus(n.parent);
  }

  /* ── hover orbit ────────────────────────────────── */

  let hoverTimer = null;
  let orbitNode = null;

  function hoverStart(n) {
    if (n.el.classList.contains('dim') || n.kind === 'future' || S.camT) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => showOrbit(n), 110);
  }

  function hoverEnd(n, force) {
    clearTimeout(hoverTimer);
    if (force || orbitNode === n) hideOrbit();
  }

  function showOrbit(n) {
    const found = collectImages(n, 10);
    if (!found.length) return; // nothing to turn, so nothing turns
    // one image on its own would just sit there: send the same one round six times
    const imgs = found.length === 1 ? Array.from({ length: 6 }, () => found[0]) : found;
    const count = imgs.length;
    const size = 64;
    const R = 104 + count * 4;
    const items = Array.from({ length: count }, (_, i) => `<div class="o-item" style="--a:${(360 * i) / count - 90}deg;--r:${R}px;--i:${i};--s:${size}px"><div class="o-inner"><img src="${thumb(imgs[i])}" alt=""></div></div>`).join('');
    const total = collectImages(n, 9999).length;
    const caption = `${total} image${total > 1 ? 's' : ''}`;
    orbitEl.innerHTML = `<div class="ring">${items}</div><div class="o-caption" style="top:${R + size / 2 + 14}px">${caption}</div>`;
    orbitNode = n;
    placeOrbit();
    requestAnimationFrame(() => requestAnimationFrame(() => orbitEl.classList.add('on')));
  }

  function hideOrbit() {
    orbitNode = null;
    orbitEl.classList.remove('on');
    const html = orbitEl.innerHTML;
    setTimeout(() => { if (!orbitNode && orbitEl.innerHTML === html) orbitEl.innerHTML = ''; }, 400);
  }

  function placeOrbit() {
    if (!orbitNode) return;
    const c = center(orbitNode);
    const p = toScreen(c.x, c.y);
    orbitEl.style.transform = `translate(${p.x}px,${p.y}px)`;
  }

  /* ── pointer: click, pan, connect ───────────────── */

  let drag = null;

  function hitTest(clientX, clientY, except) {
    const w = toWorld(clientX, clientY);
    for (let i = visible.length - 1; i >= 0; i--) {
      const n = visible[i];
      if (n === except || n.kind === 'future') continue;
      const e = ext(n);
      if (w.x >= n.p.x + e.x0 - 6 && w.x <= n.p.x + e.x1 + 6 && w.y >= n.p.y + e.y0 - 6 && w.y <= n.p.y + e.y1 + 6) return n;
    }
    return null;
  }

  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('.ul-label') || e.target.closest('.more-g')) return;
    const nodeEl = e.target.closest('.node');
    const node = nodeEl ? byId.get(nodeEl.dataset.id) : null;
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, node, moved: false, cam0: { ...S.cam }, target: null };
    svg.setPointerCapture(e.pointerId);
  });

  svg.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x0; const dy = e.clientY - drag.y0;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.moved) { drag.moved = true; hideOrbit(); }

    if (drag.node && drag.node.kind !== 'future' && S.play.connect) {
      const c = center(drag.node); const p = toScreen(c.x, c.y);
      dragLine.setAttribute('d', `M${p.x},${p.y}L${e.clientX},${e.clientY}`);
      dragDot.style.display = '';
      dragDot.setAttribute('cx', e.clientX); dragDot.setAttribute('cy', e.clientY);
      const t = hitTest(e.clientX, e.clientY, drag.node);
      if (t !== drag.target) {
        if (drag.target) drag.target.el.classList.remove('target');
        if (t) { t.el.classList.add('target'); SND.node(t, 0, 0.25); }
        drag.target = t;
      }
    } else {
      S.camT = null;
      S.cam.x = drag.cam0.x + dx; S.cam.y = drag.cam0.y + dy;
      svg.classList.add('panning');
      kick();
    }
  });

  function endDrag(e, cancelled) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    svg.classList.remove('panning');
    dragLine.setAttribute('d', '');
    dragDot.style.display = 'none';
    if (d.target) d.target.el.classList.remove('target');
    if (cancelled) return;
    if (d.node) {
      if (!d.moved) activate(d.node);
      else if (d.target) addLink(d.node, d.target);
    } else if (!d.moved) stepUp();
  }
  svg.addEventListener('pointerup', (e) => endDrag(e, false));
  svg.addEventListener('pointercancel', (e) => endDrag(e, true));

  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    hideOrbit();
    S.camT = null;
    const unit = e.deltaMode === 1 ? 16 : 1;
    if (e.ctrlKey || e.metaKey) zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * unit * 0.01));
    else { S.cam.x -= e.deltaX * unit; S.cam.y -= e.deltaY * unit; }
    kick();
  }, { passive: false });

  function zoomAt(sx, sy, f) {
    const k = clamp(S.cam.k * f, 0.25, 2.2);
    const w = toWorld(sx, sy);
    S.cam.k = k; S.cam.x = sx - w.x * k; S.cam.y = sy - w.y * k;
  }

  $('#zoom-in').onclick = () => { S.camT = null; zoomAt(innerWidth / 2, innerHeight / 2, 1.2); kick(); };
  $('#zoom-out').onclick = () => { S.camT = null; zoomAt(innerWidth / 2, innerHeight / 2, 1 / 1.2); kick(); };
  $('#zoom-fit').onclick = () => { fitTo(visible); kick(); };

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || (window.Lightbox && window.Lightbox.isOpen())) return;
    if (juxta.classList.contains('open')) closeJuxta();
    else if (openSheetName()) closeSheets();
    else stepUp();
  });

  addEventListener('resize', () => { frameFocus(); kick(); });

  /* ── visitor-made connections (not saved) ───────── */

  function addLink(a, b) {
    const dup = S.links.find((L) => (L.a === a && L.b === b) || (L.a === b && L.b === a));
    if (dup) { openJuxta(dup); return; }
    const L = { a, b, n: S.links.length + 1 };
    S.links.push(L);
    SND.chord(a, b);
    kick();
    setTimeout(() => openJuxta(L), 380);
  }

  function juxtaNode(n) {
    const meta = [dateOf(n), n.week ? `W${n.week.num}` : ''].filter(Boolean).join(' · ') || 'Living Archive';
    return `<div class="j-node"><div class="m">${esc(meta)}</div><div class="t">${esc(n.label)}</div></div>`;
  }

  function openJuxta(L) {
    const ia = collectImages(L.a, 12); const ib = collectImages(L.b, 12);
    const mix = [];
    for (let i = 0; i < Math.max(ia.length, ib.length); i++) {
      if (ia[i]) mix.push({ p: ia[i], s: 'A' });
      if (ib[i]) mix.push({ p: ib[i], s: 'B' });
    }
    juxta.innerHTML = `
      <button class="j-close" type="button">× CLOSE</button>
      <div class="j-kicker">CONNECTION ${String(L.n).padStart(2, '0')}</div>
      <div class="j-pair">${juxtaNode(L.a)}<div class="j-line"><span>A ↔ B</span></div>${juxtaNode(L.b)}</div>
      ${mix.length
        ? `<div class="j-mosaic">${mix.map((m, i) => `<figure><button type="button" data-i="${i}"><img loading="lazy" src="${thumb(m.p)}" alt=""></button><figcaption>${m.s}</figcaption></figure>`).join('')}</div>`
        : ''}
      <textarea aria-label="Notes"></textarea>`;
    juxta.classList.add('open');
    juxta.scrollTop = 0;
    juxta.querySelector('.j-close').onclick = closeJuxta;
    const items = mix.map((m) => ({ src: full(m.p), caption: `${m.s} — ${(m.s === 'A' ? L.a : L.b).label}` }));
    juxta.querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => window.Lightbox.open(items, +b.dataset.i); });
  }

  function closeJuxta() { juxta.classList.remove('open'); SND.low(); }

  /* ── works menu: tick a work, its process plays out ─ */

  const BEAT = 260; // ms — one node per beat, one beat of rest between weeks
  const pad2 = (n) => String(n).padStart(2, '0');
  const trailIds = (w) => w.trail || [w.process];
  const trailOf = (ids) => ids.map((id) => byId.get(id)).filter(Boolean);
  let playing = null;
  const queue = [];


  // the song: every node on the way down to each trail node, in order; null = a rest
  function beatsFor(ids) {
    const out = []; const seen = new Set(); let wk = null;
    trailOf(ids).forEach((n) => {
      [...ancestors(n).reverse().filter((a) => a !== root), n].forEach((p) => {
        if (seen.has(p.id)) return;
        seen.add(p.id);
        if (wk && p.week !== wk) out.push(null);
        wk = p.week;
        out.push(p);
      });
    });
    return out;
  }

  function renderMenu() {
    const works = A.works || [];
    menu.innerHTML = `
      <div class="wm-head"><button type="button" class="wm-close" aria-label="Close">×</button></div>
      <ol class="wm-list">
        ${works.map((w, i) => `
          <li class="wm-row wk-row" data-tour="work:${esc(w.id)}" data-w="${esc(w.id)}">
            <button type="button" class="wm-tick wk-tick" aria-pressed="false" aria-label="Play the process of ${esc(w.title)}">
              <span class="wm-box">[ ]</span><span class="wm-no">${pad2(i + 1)}</span>
            </button>
            <a class="wm-t wm-link" href="works/${esc(w.href)}">${esc(w.title)}${w.final ? ' <em class="wm-final">(Final)</em>' : ''}<i class="go">↗</i></a>
            ${w.cover ? `<a class="wm-peek" href="works/${esc(w.href)}" tabindex="-1" aria-hidden="true"><img src="${full(w.cover)}" alt="" loading="lazy"></a>` : ''}
          </li>${(A.summaries || []).filter((s) => s.after === w.id).map((s) => `
          <li class="wm-row wk-row wm-sum">
            <a class="wm-link wm-sum-link" href="works/${esc(s.href)}">${s.note ? `<span class="wm-sum-no">${esc(s.note)}</span>` : ''}${esc(s.title)}<i class="go">↗</i></a>
            ${s.cover ? `<a class="wm-peek" href="works/${esc(s.href)}" tabindex="-1" aria-hidden="true"><img src="${full(s.cover)}" alt="" loading="lazy"></a>` : ''}
          </li>`).join('')}`).join('')}
        <li class="wm-row wk-row ghost">
          <span class="wm-tick wk-tick"><span class="wm-box">[ ]</span><span class="wm-no">${pad2(works.length + 1)}</span></span>
          <span class="wm-t">…</span>
        </li>
      </ol>
      <div class="wm-foot"><span>[●] play its process</span><span>↗ open the page</span></div>`;
    menu.querySelector('.wm-close').onclick = () => closeSheets();
    menu.querySelectorAll('.wm-row[data-w]').forEach((row, i) => {
      const w = works[i];
      row.querySelector('.wm-tick').onclick = () => {
        const key = `work:${w.id}`;
        const t = tours.get(key);
        if (t && !t.closing) untick(key); else if (!t) tick(key, trailIds(w));
      };
      row.querySelectorAll('.wm-link').forEach((go) => {
        go.onclick = (e) => {
          if (e.metaKey || e.ctrlKey || !SND.on) return;
          e.preventDefault();
          SND.node({ depth: 1, index: i });
          setTimeout(() => { location.href = go.href; }, 220);
        };
      });
    });
  }

  // the class overview, line by line: ticking one plays the nodes it asks for
  function renderCheck() {
    const groups = A.checklist || [];
    const total = groups.reduce((n, g) => n + g.items.length, 0);
    check.innerHTML = `
      <div class="wm-head"><button type="button" class="wm-close" aria-label="Close">×</button></div>
      <ol class="wm-list">
        ${groups.map((g, gi) => `
          <li class="ck-group"><span>${esc(g.week)}</span><span>${esc(g.title)}</span></li>
          ${g.items.map((it, ii) => `
          <li class="wm-row ck-row" data-tour="ck:${gi}.${ii}" data-g="${gi}" data-i="${ii}">
            <button type="button" class="wm-tick" aria-pressed="false">
              <span class="wm-box">[ ]</span>
              <span class="wm-t ck-t">${esc(it.text)}</span>
            </button>
          </li>`).join('')}`).join('')}
      </ol>
      <div class="wm-foot"><span>[●] open it on the map</span></div>`;
    check.querySelector('.wm-close').onclick = () => closeSheets();
    check.querySelectorAll('.ck-row').forEach((row) => {
      const it = groups[+row.dataset.g].items[+row.dataset.i];
      const key = row.dataset.tour;
      row.querySelector('.wm-tick').onclick = () => {
        const t = tours.get(key);
        if (t && !t.closing) untick(key); else if (!t) tick(key, it.trail);
      };
    });
  }

  function paintRows() {
    document.querySelectorAll('.wm-row[data-tour]').forEach((row) => {
      const t = tours.get(row.dataset.tour);
      const on = !!t && !t.closing;
      row.classList.toggle('on', on);
      row.classList.toggle('playing', !!t && t === playing);
      row.querySelector('.wm-tick').setAttribute('aria-pressed', String(on));
      row.querySelector('.wm-box').textContent = on ? '[●]' : '[ ]';
      const wk = row.querySelector('.wm-wk');
      if (wk) {
        wk.textContent = t && t === playing
          ? `${pad2(t.lit.size)}/${pad2(t.beats.filter(Boolean).length)}`
          : wk.dataset.wk;
      }
    });
  }

  function refreshTour(t) {
    layout();
    updateClasses();
    if (t) fitTo([...t.lit].map((id) => byId.get(id)), false, 0.32); else frameFocus();
    kick();
  }

  // light one node; open its parent first so it grows out of it
  function light(t, n) {
    const p = n.parent;
    if (p && !S.expanded.has(p.id)) { S.expanded.add(p.id); t.opened.add(p.id); }
    t.lit.add(n.id);
  }

  function tick(key, ids) {
    dropBloom();
    const t = { key, beats: beatsFor(ids), i: 0, lit: new Set(), opened: new Set(), timer: null, closing: false };
    tours.set(key, t);
    queue.push(t);
    paintRows();
    if (!playing) playNext();
  }

  function playNext() {
    playing = queue.shift() || null;
    if (!playing) return;
    closePanel(false);
    hideNote();
    S.focus = 'root';
    setHash(root);
    beat();
  }

  function beat() {
    const t = playing;
    if (t.i >= t.beats.length) { playing = null; paintRows(); playNext(); return; }
    const n = t.beats[t.i++];
    if (n) {
      light(t, n);
      SND.node(n, 0, n.kind === 'week' ? 0.9 : 0.6);
      refreshTour(t);
    } else SND.rail(); // the rest between weeks: wheels over a rail joint
    paintRows();
    t.timer = setTimeout(beat, BEAT);
  }

  // the visitor takes over mid-song: whatever is left opens at once, silently
  function finishTours() {
    if (!playing) return;
    for (const t of [playing, ...queue]) {
      clearTimeout(t.timer);
      while (t.i < t.beats.length) { const n = t.beats[t.i++]; if (n) light(t, n); }
    }
    playing = null;
    queue.length = 0;
    layout();
    updateClasses();
    paintRows();
  }

  // unticked: the thread goes dark back to front, then the branches it opened fold away
  function untick(key) {
    const t = tours.get(key);
    clearTimeout(t.timer);
    if (playing === t) playing = null;
    const qi = queue.indexOf(t);
    if (qi >= 0) queue.splice(qi, 1);
    t.closing = true;
    paintRows();
    const order = [...t.lit].reverse();
    let k = 0;
    (function fade() {
      if (k < order.length) {
        const n = byId.get(order[k++]);
        t.lit.delete(n.id);
        SND.node(n, 0, 0.28);
        updateClasses();
        kick();
        t.timer = setTimeout(fade, BEAT / 3);
        return;
      }
      tours.delete(key);
      const keep = new Set();
      for (const o of tours.values()) o.lit.forEach((id) => ancestors(byId.get(id)).forEach((a) => keep.add(a.id)));
      t.opened.forEach((id) => { if (!keep.has(id)) S.expanded.delete(id); });
      if (ancestors(byId.get(S.focus)).some((a) => !S.expanded.has(a.id))) { closePanel(false); S.focus = 'root'; setHash(root); }
      refreshTour(playing);
      paintRows();
      if (!playing) playNext();
    })();
  }

  /* ── play: games that only work while ticked ───── */

  const GAMES = [
    { key: 'connect', title: 'Connect',
      text: 'Drag any box onto another box to draw a line between them. Click the ↔ tag on the line to see the two side by side, with room for your notes. The lines are not saved.' },
    { key: 'themes', title: 'Themes',
      text: 'The whole map opens at once and goes dark. What stays lit is what each week was about, so you can follow how the thesis moved through the semester. A line joins a theme to the next week it came back, and a dotted line to what it led to.' },
    { key: 'race', title: 'Theme Race',
      text: 'The themes race each other week by week. Drag the week bar: a theme moves up to the week it was last worked on and waits there until it comes back. The ones from that week light up.' },
  ];

  function renderPlay() {
    playMenu.innerHTML = `
      <div class="wm-head"><button type="button" class="wm-close" aria-label="Close">×</button></div>
      <ol class="wm-list">
        ${GAMES.map((g) => `
          <li class="wm-row ck-row pl-row" data-game="${g.key}">
            <button type="button" class="wm-tick" aria-pressed="false">
              <span class="wm-box">[ ]</span>
              <span class="pl-body"><span class="wm-t pl-t">${esc(g.title)}</span><span class="ck-t pl-d">${esc(g.text)}</span></span>
            </button>
          </li>`).join('')}
      </ol>
      <div class="wm-foot"><span>[●] on</span><span>[ ] off</span></div>`;
    playMenu.querySelector('.wm-close').onclick = () => closeSheets();
    playMenu.querySelectorAll('.pl-row').forEach((row) => {
      row.querySelector('.wm-tick').onclick = () => setGame(row.dataset.game, !S.play[row.dataset.game]);
    });
  }

  function paintPlay() {
    playMenu.querySelectorAll('.pl-row').forEach((row) => {
      const on = S.play[row.dataset.game];
      row.classList.toggle('on', on);
      row.querySelector('.wm-tick').setAttribute('aria-pressed', String(on));
      row.querySelector('.wm-box').textContent = on ? '[●]' : '[ ]';
    });
    const hints = [];
    if (S.play.connect) hints.push('drag one box onto another to connect');
    if (S.play.themes) hints.push('hover a theme to follow it');
    if (S.play.race) hints.push('drag the week bar');
    legendPlay.textContent = hints.length ? ` · ${hints.join(' · ')}` : '';
    playTab.classList.toggle('playing', S.play.connect || S.play.themes || S.play.race);
  }

  function setGame(key, on) {
    S.play[key] = on;
    if (key === 'connect') { if (on) SND.chord({ depth: 1, index: 0 }, { depth: 2, index: 3 }); else SND.low(); }
    if (key === 'themes') { if (on) themesOn(); else themesOff(); }
    if (key === 'race') { if (on) raceOn(); else raceOff(); }
    paintPlay();
  }

  // Themes: everything opens in one go, the lights go down, and only the
  // words for what each week was about stay lit, threaded week to week
  const TH = A.themes || { weeks: {}, related: [] };
  const TH_FONT = '500 12px "IBM Plex Mono"';
  const TH_COL = -92;   // right edge of the theme column, left of the line
  const TH_GAP = 30;    // between the themes of one week
  let thItems = [];     // { wk, label, i, n, w, g }
  let thArcs = [];      // { a, b, rel, path }
  let thBefore = null;  // what was open before

  function buildThemes() {
    gThemes.innerHTML = '';
    thItems = []; thArcs = [];
    const arcsG = el('g', { class: 'th-arcs' }, gThemes);
    const branchG = el('g', { class: 'th-branches' }, gThemes);
    const pillG = el('g', { class: 'th-pills' }, gThemes);
    weeks.forEach((wk, wi) => {
      const list = TH.weeks[wk.id] || [];
      list.forEach((label, i) => {
        const w = tw(label, TH_FONT) + 22;
        const g = el('g', { class: 'th', 'data-t': label }, pillG);
        el('rect', { x: -w, y: -11, width: w, height: 22, rx: 11 }, g);
        el('text', { x: -w / 2, y: 0.5, 'text-anchor': 'middle' }, g).textContent = label;
        const br = el('path', { class: 'th-br', 'data-t': label }, branchG);
        const it = { wk, wi, label, i, n: list.length, w, g, br };
        g.addEventListener('pointerenter', () => hiTheme(label));
        g.addEventListener('pointerleave', () => hiTheme(null));
        thItems.push(it);
      });
    });
    // the same word in a later week: one thread
    const byLabel = new Map();
    thItems.forEach((it) => { if (!byLabel.has(it.label)) byLabel.set(it.label, []); byLabel.get(it.label).push(it); });
    for (const list of byLabel.values()) {
      for (let k = 1; k < list.length; k++) thArcs.push({ a: list[k - 1], b: list[k], rel: false });
    }
    // one theme leading to another: from its latest showing up to where the other begins
    (TH.related || []).forEach(([from, to]) => {
      const b = (byLabel.get(to) || [])[0];
      if (!b) return;
      const a = (byLabel.get(from) || []).filter((x) => x.wi <= b.wi).pop();
      if (a && a !== b) thArcs.push({ a, b, rel: true });
    });
    thArcs.forEach((r) => {
      r.path = el('path', { class: r.rel ? 'th-arc rel' : 'th-arc', 'data-t': r.a.label, 'data-u': r.b.label }, arcsG);
    });
  }

  const thPos = (it, useT) => {
    const p = useT ? it.wk.t : it.wk.p;
    return { x: TH_COL, y: p.y + (it.i - (it.n - 1) / 2) * TH_GAP };
  };
  const thBulge = (ya, yb) => 26 + Math.min(300, Math.abs(yb - ya) * 0.09);

  function drawThemes() {
    if (!S.play.themes || !thItems.length) return;
    for (const it of thItems) {
      const q = thPos(it);
      it.g.setAttribute('transform', `translate(${q.x},${q.y})`);
      // from the station, out to the left at 45°, then straight into the word
      const sx = it.wk.p.x - 26; const sy = it.wk.p.y;
      const dy = Math.abs(q.y - sy);
      it.br.setAttribute('d', dy < 0.5 ? `M${sx},${sy}H${q.x}` : `M${sx},${sy}L${sx - dy},${q.y}H${q.x}`);
    }
    for (const r of thArcs) {
      const a = thPos(r.a); const b = thPos(r.b);
      const xa = a.x - r.a.w; const xb = b.x - r.b.w;
      const c = Math.min(xa, xb) - thBulge(a.y, b.y) * (r.rel ? 1.5 : 1);
      r.path.setAttribute('d', `M${xa},${a.y}C${c},${a.y} ${c},${b.y} ${xb},${b.y}`);
    }
  }

  function hiTheme(label) {
    gThemes.classList.toggle('hover', !!label);
    gThemes.querySelectorAll('[data-t]').forEach((e) => {
      e.classList.toggle('hl', !!label && (e.dataset.t === label || e.dataset.u === label));
    });
    if (label) {
      const it = thItems.find((x) => x.label === label);
      if (it) SND.node({ depth: 1, index: thItems.indexOf(it) % 7 }, 0, 0.35);
    }
  }

  function themeCam() {
    let minX = Infinity;
    for (const it of thItems) minX = Math.min(minX, TH_COL - it.w);
    for (const r of thArcs) {
      const a = thPos(r.a, true); const b = thPos(r.b, true);
      const c = Math.min(TH_COL - r.a.w, TH_COL - r.b.w) - thBulge(a.y, b.y) * (r.rel ? 1.5 : 1);
      minX = Math.min(minX, Math.min(TH_COL - r.a.w, TH_COL - r.b.w) + (c - Math.min(TH_COL - r.a.w, TH_COL - r.b.w)) * 0.75);
    }
    const v = viewport();
    const k = innerWidth < 640 ? 0.55 : 0.85;
    S.camT = { k, x: v.l + 16 - minX * k, y: v.t + 40 - (weeks[0].t.y - 30) * k };
  }

  function themesOn() {
    finishTours();
    dropBloom();
    closePanel(false);
    hideNote();
    thBefore = { expanded: new Set(S.expanded), focus: S.focus };
    SND.dark();
    document.body.classList.add('themes-dark');
    // a beat of dark, then everything opens at once
    setTimeout(() => {
      if (!S.play.themes) return;
      for (const n of byId.values()) if (n.children.length && n.kind !== 'future') S.expanded.add(n.id);
      S.focus = 'root';
      setHash(root);
      layout();
      updateClasses();
      SND.sweep();
      buildThemes();
      themeCam();
      drawThemes();
      requestAnimationFrame(() => gThemes.classList.add('on'));
      kick();
    }, 260);
  }

  function themesOff() {
    gThemes.classList.remove('on', 'hover');
    document.body.classList.remove('themes-dark');
    SND.low();
    setTimeout(() => { if (!S.play.themes) { gThemes.innerHTML = ''; thItems = []; thArcs = []; } }, 400);
    if (thBefore) {
      S.expanded = thBefore.expanded;
      S.focus = byId.has(thBefore.focus) ? thBefore.focus : 'root';
      thBefore = null;
    }
    layout();
    updateClasses();
    frameFocus();
    kick();
  }


  /* ── theme race: a small window, a week bar, the themes overtaking ── */

  const racePanel = $('#race');
  const RACE_TOP = 15;
  const RACE_ROW = 24;
  const raceWeeks = weeks.filter((w) => (TH.weeks[w.id] || []).length);
  let raceAt = -1;
  let raceTimer = null;

  // where every theme stands after week i: the last week it was worked on
  function raceStand(i) {
    const m = new Map();
    for (let k = 0; k <= i; k++) {
      (TH.weeks[raceWeeks[k].id] || []).forEach((t) => {
        const r = m.get(t) || { t, first: k, n: 0 };
        r.last = k; r.n += 1; m.set(t, r);
      });
    }
    return [...m.values()].sort((a, b) => b.last - a.last || b.n - a.n || a.first - b.first);
  }

  function renderRace() {
    const n = raceWeeks.length;
    racePanel.innerHTML = `
      <div class="rc-head"><span class="rc-title">Theme Race</span><button type="button" class="wm-close" aria-label="Close">×</button></div>
      <div class="rc-axis">${raceWeeks.map((w, i) => `<span data-i="${i}">W${w.num}</span>`).join('')}</div>
      <div class="rc-track" style="height:${RACE_TOP * RACE_ROW}px"><div class="rc-big"></div></div>
      <div class="rc-bar">
        <input type="range" class="rc-range" min="0" max="${n - 1}" step="1" value="0" aria-label="Week">
        <button type="button" class="rc-play" aria-label="Play">▶</button>
      </div>
      <div class="rc-ticks">${raceWeeks.map((w, i) => `<button type="button" data-i="${i}">${w.num}</button>`).join('')}</div>`;
    racePanel.querySelector('.wm-close').onclick = () => setGame('race', false);
    const range = racePanel.querySelector('.rc-range');
    range.oninput = () => { stopRace(); raceTo(+range.value); };
    racePanel.querySelectorAll('.rc-ticks button').forEach((b) => { b.onclick = () => { stopRace(); raceTo(+b.dataset.i); }; });
    racePanel.querySelector('.rc-play').onclick = () => (raceTimer ? stopRace() : playRace());
  }

  // one x scale for the axis, the pills and the week bar; the right edge
  // is left free so the last week's pills have room
  const RACE_FREE = 150;
  const raceX = (track, f) => 7 + f * Math.max(40, track.clientWidth - RACE_FREE - 14);

  function racePlace() {
    const n = raceWeeks.length;
    const track = racePanel.querySelector('.rc-track');
    const f = (i) => (n > 1 ? i / (n - 1) : 0);
    racePanel.querySelector('.rc-range').style.width = `${Math.max(40, track.clientWidth - RACE_FREE)}px`;
    racePanel.querySelectorAll('.rc-axis span, .rc-ticks button').forEach((el) => { el.style.left = `${raceX(track, f(+el.dataset.i))}px`; });
    track.querySelectorAll('.rc-row').forEach((el) => {
      const x = raceX(track, f(+el.dataset.last));
      el.querySelector('.rc-trail').style.width = `${x}px`;
      el.querySelector('.rc-pill').style.left = `${x}px`;
    });
  }

  function raceTo(i) {
    if (i === raceAt) return;
    raceAt = i;
    const wk = raceWeeks[i];
    const now = new Set(TH.weeks[wk.id] || []);
    const track = racePanel.querySelector('.rc-track');
    racePanel.querySelector('.rc-range').value = i;
    racePanel.querySelectorAll('.rc-ticks button').forEach((b) => b.classList.toggle('on', +b.dataset.i === i));
    racePanel.querySelector('.rc-big').textContent = `W${wk.num}`;
    const stand = raceStand(i).slice(0, RACE_TOP);
    const keep = new Set(stand.map((r) => r.t));
    track.querySelectorAll('.rc-row').forEach((el) => {
      if (!keep.has(el.dataset.t)) { el.classList.add('out'); setTimeout(() => { if (el.classList.contains('out')) el.remove(); }, 450); }
    });
    stand.forEach((r, rank) => {
      let el = [...track.querySelectorAll('.rc-row')].find((x) => x.dataset.t === r.t);
      if (!el) {
        el = document.createElement('div');
        el.className = 'rc-row out';
        el.dataset.t = r.t;
        el.innerHTML = `<span class="rc-trail"></span><span class="rc-pill"><b></b><i></i></span>`;
        el.style.transform = `translateY(${RACE_TOP * RACE_ROW}px)`;
        track.appendChild(el);
        void el.offsetWidth;
      }
      el.classList.remove('out');
      el.classList.toggle('now', now.has(r.t));
      el.dataset.last = r.last;
      el.style.transform = `translateY(${rank * RACE_ROW}px)`;
      el.querySelector('b').textContent = r.t;
      el.querySelector('i').textContent = r.n > 1 ? `×${r.n}` : '';
    });
    racePlace();
    SND.node(wk, 0, 0.6);
  }

  function playRace() {
    racePanel.querySelector('.rc-play').textContent = '❚❚';
    if (raceAt >= raceWeeks.length - 1) raceTo(0);
    raceTimer = setInterval(() => {
      if (raceAt >= raceWeeks.length - 1) { stopRace(); return; }
      raceTo(raceAt + 1);
    }, 1100);
  }
  function stopRace() {
    clearInterval(raceTimer); raceTimer = null;
    const b = racePanel.querySelector('.rc-play');
    if (b) b.textContent = '▶';
  }

  function raceOn() {
    if (!raceWeeks.length) return;
    if (innerWidth < 640) closeSheets(true);
    renderRace();
    raceAt = -1;
    racePanel.classList.add('open');
    if (!racePlace.bound) { racePlace.bound = true; addEventListener('resize', () => { if (S.play.race) racePlace(); }); }
    SND.sweep();
    raceTo(0);
    setTimeout(() => { if (S.play.race && raceAt === 0) playRace(); }, 700);
  }
  function raceOff() {
    stopRace();
    racePanel.classList.remove('open');
    SND.low();
  }

  const sheets = { works: menu, checklist: check, play: playMenu };
  const TABS = { works: worksTab, checklist: checkTab, play: playTab };
  const openSheetName = () => Object.keys(sheets).find((k) => sheets[k].classList.contains('open')) || null;

  function paintTabs(which) {
    for (const k in TABS) {
      if (k === which) TABS[k].setAttribute('aria-current', 'page');
      else TABS[k].removeAttribute('aria-current');
    }
  }

  function openSheet(which) {
    if (openSheetName() === which) return;
    for (const k in sheets) sheets[k].classList.remove('open');
    closePanel(false);
    hideNote();
    sheets[which].classList.add('open');
    paintTabs(which);
    const rows = which === 'works' ? (A.works || []).length
      : which === 'play' ? 2
        : (A.checklist || []).reduce((n, g) => n + g.items.length, 0);
    SND.arpeggio(Array.from({ length: Math.min(rows, 8) }, (_, i) => ({ depth: 1, index: i })));
    frameFocus();
    kick();
  }

  function closeSheets(quiet) {
    if (!openSheetName()) return;
    for (const k in sheets) sheets[k].classList.remove('open');
    paintTabs('process');
    if (quiet) return;
    SND.low();
    const f = byId.get(S.focus);
    if (!S.panelNode && (f.children.length || f === root)) showNote(f);
    frameFocus();
    kick();
  }

  renderMenu();
  renderCheck();
  renderPlay();
  [['works', worksTab], ['checklist', checkTab], ['play', playTab]].forEach(([which, tabEl]) => {
    tabEl.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      if (openSheetName() === which) closeSheets(); else openSheet(which);
    });
  });
  if (processTab) processTab.addEventListener('click', (e) => {
    if (!openSheetName()) return;
    e.preventDefault();
    closeSheets();
  });

  /* ── sound toggle ───────────────────────────────── */

  const paintSound = () => { soundBtn.textContent = `Sound ${SND.on ? 'on' : 'off'}`; };
  soundBtn.onclick = () => { SND.toggle(); paintSound(); };
  paintSound();

  /* ── start ──────────────────────────────────────── */

  function openFromHash() {
    const n = byId.get(decodeURIComponent(location.hash.slice(1)));
    if (!n || n === root) return false;
    ancestors(n).forEach((a) => S.expanded.add(a.id));
    if (n.children.length) { S.expanded.add(n.id); focus(n, { instant: true }); if (hasPanel(n)) openPanel(n); } else if (n.kind === 'work' || n.kind === 'future') focus(n.parent, { instant: true });
    else { focus(n, { instant: true }); openPanel(n); }
    return true;
  }

  addEventListener('hashchange', () => {
    if (location.hash === '#works') { openSheet('works'); return; }
    if (location.hash === '#checklist') { openSheet('checklist'); return; }
    if (location.hash === '#play') { openSheet('play'); return; }
    const n = byId.get(decodeURIComponent(location.hash.slice(1))) || root;
    if (n.id === S.focus && !S.panelNode) return;
    closePanel(false);
    ancestors(n).forEach((a) => S.expanded.add(a.id));
    if (n.kind === 'work' || n.kind === 'future') focus(n.parent);
    else activate(n);
  });

  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([ready, new Promise((r) => setTimeout(r, 1500))]).then(() => {
    const wantSheet = { '#works': 'works', '#checklist': 'checklist', '#play': 'play' }[location.hash] || null;
    if (!openFromHash()) focus(root, { instant: true });
    if (wantSheet) openSheet(wantSheet);
    for (const n of visible) n.p = { ...n.t };
    kick();
  });
})();
