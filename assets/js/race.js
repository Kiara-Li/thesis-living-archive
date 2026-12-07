/*
  Theme Race — the week themes from data.js (themes.weeks) racing week by week.
  A theme sits at the last week it was worked on (up to the chosen week);
  ties go to the one that came up in more weeks. Only the top rows show.
  Used by the PLAY window on the map and by race/ (the full page).

    Race.mount(el, { rows: 15, rowH: 24, free: 150, onStep(i) {} })
*/
window.Race = (() => {
  // the plain CSS colour names, for the themes that keep coming back
  const COLORS = ['fuchsia', 'aqua', 'yellow', 'lime', 'red', 'orange', 'dodgerblue', 'violet'];
  const KEEP = 3; // weeks a theme needs to get its own colour

  function setup() {
    const A = window.ARCHIVE;
    const TH = A.themes || { weeks: {} };
    // same numbering as the map: position on the line
    const weeks = A.root.children
      .map((w, i) => ({ id: w.id, num: String(i + 1).padStart(2, '0'), list: TH.weeks[w.id] || [] }))
      .filter((w) => w.list.length);
    const total = new Map();
    weeks.forEach((w) => w.list.forEach((t) => total.set(t, (total.get(t) || 0) + 1)));
    const color = new Map();
    [...total].filter(([, n]) => n >= KEEP)
      .sort((a, b) => b[1] - a[1])
      .forEach(([t], k) => color.set(t, COLORS[k % COLORS.length]));
    return { weeks, color };
  }

  function stand(weeks, i) {
    const m = new Map();
    for (let k = 0; k <= i; k++) {
      weeks[k].list.forEach((t) => {
        const r = m.get(t) || { t, first: k, n: 0 };
        r.last = k; r.n += 1; m.set(t, r);
      });
    }
    return [...m.values()].sort((a, b) => b.last - a.last || b.n - a.n || a.first - b.first);
  }

  function mount(el, opts = {}) {
    const ROWS = opts.rows || 15;
    const ROW = opts.rowH || 24;
    const FREE = opts.free || 150;
    const { weeks, color } = setup();
    const n = weeks.length;
    let at = -1;
    let timer = null;

    el.classList.add('rc');
    el.innerHTML = `
      <div class="rc-track" style="height:${ROWS * ROW}px"><div class="rc-big"></div></div>
      <div class="rc-bar">
        <input type="range" class="rc-range" min="0" max="${n - 1}" step="1" value="0" aria-label="Week">
        <button type="button" class="rc-play" aria-label="Play"></button>
      </div>
      <div class="rc-ticks">${weeks.map((w, i) => `<button type="button" data-i="${i}">W${w.num}</button>`).join('')}</div>`;
    const track = el.querySelector('.rc-track');
    const range = el.querySelector('.rc-range');
    const playBtn = el.querySelector('.rc-play');
    const f = (i) => (n > 1 ? i / (n - 1) : 0);
    const span = () => Math.max(40, track.clientWidth - FREE - 14);
    const x = (fr) => 7 + fr * span();

    function place() {
      range.style.width = `${span() + 14}px`;
      el.querySelectorAll('.rc-ticks button').forEach((b) => { b.style.left = `${x(f(+b.dataset.i))}px`; });
      track.querySelectorAll('.rc-row').forEach((r) => {
        const px = x(f(+r.dataset.last));
        r.querySelector('.rc-trail').style.width = `${px}px`;
        r.querySelector('.rc-pill').style.left = `${px}px`;
      });
    }

    function to(i) {
      if (i === at) return;
      at = i;
      const wk = weeks[i];
      const now = new Set(wk.list);
      range.value = i;
      el.querySelectorAll('.rc-ticks button').forEach((b) => b.classList.toggle('on', +b.dataset.i === i));
      el.querySelector('.rc-big').textContent = `W${wk.num}`;
      const top = stand(weeks, i).slice(0, ROWS);
      const keep = new Set(top.map((r) => r.t));
      track.querySelectorAll('.rc-row').forEach((r) => {
        if (!keep.has(r.dataset.t)) { r.classList.add('out'); setTimeout(() => { if (r.classList.contains('out')) r.remove(); }, 450); }
      });
      top.forEach((r, rank) => {
        let row = [...track.querySelectorAll('.rc-row')].find((x) => x.dataset.t === r.t);
        if (!row) {
          row = document.createElement('div');
          row.className = 'rc-row out';
          row.dataset.t = r.t;
          row.innerHTML = '<span class="rc-trail"></span><span class="rc-pill"></span>';
          row.querySelector('.rc-pill').textContent = r.t;
          if (color.has(r.t)) { row.classList.add('hue'); row.style.setProperty('--hue', color.get(r.t)); }
          row.style.transform = `translateY(${ROWS * ROW}px)`;
          track.appendChild(row);
          void row.offsetWidth;
        }
        row.classList.remove('out');
        row.classList.toggle('now', now.has(r.t));
        row.dataset.last = r.last;
        row.style.height = `${ROW}px`;
        row.style.transform = `translateY(${rank * ROW}px)`;
      });
      place();
      if (opts.onStep) opts.onStep(i);
    }

    function paintPlay() { playBtn.classList.toggle('on', !!timer); playBtn.setAttribute('aria-label', timer ? 'Pause' : 'Play'); }
    function stop() { clearInterval(timer); timer = null; paintPlay(); }
    function play() {
      if (timer) return;
      if (at >= n - 1) to(0);
      timer = setInterval(() => { if (at >= n - 1) stop(); else to(at + 1); }, 1100);
      paintPlay();
    }

    range.oninput = () => { stop(); to(+range.value); };
    el.querySelectorAll('.rc-ticks button').forEach((b) => { b.onclick = () => { stop(); to(+b.dataset.i); }; });
    playBtn.onclick = () => (timer ? stop() : play());
    const onResize = () => place();
    addEventListener('resize', onResize);
    paintPlay();
    to(0);

    return { to, play, stop, place, destroy() { stop(); removeEventListener('resize', onResize); el.innerHTML = ''; } };
  }

  return { mount };
})();
