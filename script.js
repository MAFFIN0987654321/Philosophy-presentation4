/* Двигун презентації: масштаб 1920×1080, біти (кроки) всередині слайдів,
   чисте скидання сцен, FPS-панель. Сцени лежать у scenes/sNN.js */
(() => {
  'use strict';
  const TITLES = [
    'Ми справді вільні?',
    'Що таке свобода волі?',
    'Спіноза: ми не такі вільні, як думаємо',
    'Чи може мозок вирішувати раніше за нас?',
    'Сартр: людина приречена бути вільною',
    'Можливо, істина посередині?',
    'То хто насправді керує нашим життям?'
  ];
  const defs = [];
  window.Deck = {
    scene(n, def) { defs[n - 1] = def; },
    rng: a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; },
    a: (b, d = 0) => ` data-b="${b}" data-d="${d}"`,                       // з'явиться на кроці b із затримкою d с
    p: (d, c = '', b = 0, dl = 0) => `<path class="r ${c}" pathLength="1" d="${d}" data-b="${b}" data-d="${dl}"/>`,
    fig: (x, y, s = 1, c = '#ffa62b') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-236" r="20" fill="#07080a" stroke="${c}" stroke-opacity=".65" stroke-width="1.5"/><path d="M-36 -200Q0 -220 36 -200L44 -112L30 -106L26 0H4L0 -90L-4 0H-26L-30 -106L-44 -112Z" fill="#07080a" stroke="${c}" stroke-opacity=".65" stroke-width="1.5" stroke-linejoin="round"/></g>`
  };

  addEventListener('DOMContentLoaded', () => {
    const $ = id => document.getElementById(id);
    const stage = $('stage'), count = $('count'), bar = $('bar'), dbg = $('dbg');
    const N = TITLES.length, pad = n => String(n).padStart(2, '0');
    let cur = -1, scale = 1;

    const slides = TITLES.map((title, i) => {
      const el = document.createElement('section');
      el.className = 'slide'; el.id = 's' + (i + 1);
      stage.appendChild(el);
      const def = defs[i] || null;
      return { el, i, title, def, beats: def ? def.beats : 1, beat: 0, built: false, hideT: 0, timers: new Set() };
    });

    function build(s) {
      s.built = true;
      s.ctx = { el: s.el, after(fn, ms) { const t = setTimeout(() => { s.timers.delete(t); fn(); }, ms); s.timers.add(t); return t; } };
      if (!s.def) { s.el.insertAdjacentHTML('beforeend', `<div class="ph"><h2>${s.title}</h2></div>`); return; }
      if (s.def.cap !== false) s.el.insertAdjacentHTML('beforeend', `<div class="cap"><i>${pad(s.i + 1)}</i>${s.title}</div>`);
      s.def.mount(s.el, s.ctx);
    }

    function setBeat(s, n) {
      s.beat = n;
      for (let k = 0; k < s.beats; k++) s.el.classList.toggle('b' + k, k <= n);
      s.el.querySelectorAll('[data-b]').forEach(e => { const on = +e.dataset.b <= n; e.classList.toggle('v', on); e.style.transitionDelay = on ? (e.dataset.d || 0) + 's' : '0s'; });
      if (s.def && s.def.onBeat) s.def.onBeat(n, s.ctx);
      updateUI();
    }

    function enter(i, beat) {
      const s = slides[i];
      clearTimeout(s.hideT);
      if (!s.built) build(s);
      s.el.classList.add('on');
      s.el.classList.remove('vis');
      for (let k = 0; k < s.beats; k++) s.el.classList.remove('b' + k);
      s.el.querySelectorAll('.v').forEach(e => e.classList.remove('v'));
      void s.el.offsetWidth;                       // фіксуємо початковий стан
      s.el.classList.add('vis');
      cur = i;
      requestAnimationFrame(() => { if (cur === i) setBeat(s, beat); });
    }

    function leave(i) {
      const s = slides[i];
      s.el.classList.remove('vis');
      s.timers.forEach(clearTimeout); s.timers.clear();
      if (s.def && s.def.onLeave) s.def.onLeave(s.ctx);
      s.hideT = setTimeout(() => s.el.classList.remove('on'), 950);   // сцена зникає з рендеру
    }

    function go(i, beat) {
      if (i < 0 || i >= N || i === cur) return;
      if (cur >= 0) leave(cur);
      enter(i, beat === 'last' ? slides[i].beats - 1 : (beat || 0));
    }
    const next = () => { const s = slides[cur]; s.beat < s.beats - 1 ? setBeat(s, s.beat + 1) : go(cur + 1); };
    const prev = () => { const s = slides[cur]; s.beat > 0 ? setBeat(s, s.beat - 1) : go(cur - 1, 'last'); };

    function updateUI() {
      const s = slides[cur];
      count.innerHTML = `<b>${pad(cur + 1)}</b> / ${pad(N)}`;
      bar.style.width = ((cur + (s.beat + 1) / s.beats) / N * 100) + '%';
      try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) {}
    }

    function fit() {
      scale = Math.min(innerWidth / 1920, innerHeight / 1080);
      stage.style.transform = `translate(-50%,-50%) scale(${scale})`;
    }

    /* FPS / debug */
    let raf = 0, frames = 0, t0 = 0, tPrev = 0, worst = 0, slow = 0;
    function loop(t) {
      const dt = t - tPrev; tPrev = t; frames++;
      if (dt > worst) worst = dt;
      if (dt > 25) slow++;
      if (t - t0 >= 500) {
        const s = slides[cur], mem = performance.memory ? ` · ${(performance.memory.usedJSHeapSize / 1048576).toFixed(0)} MB` : '';
        dbg.textContent =
          `FPS ${(frames * 1000 / (t - t0)).toFixed(0)} · макс. кадр ${worst.toFixed(0)} мс · повільних ${slow}\n` +
          `слайд ${cur + 1}/${N} · крок ${s.beat + 1}/${s.beats}\n` +
          `DOM-вузлів ${document.getElementsByTagName('*').length}${mem}\n` +
          `масштаб ${scale.toFixed(2)} · вікно ${innerWidth}×${innerHeight}`;
        frames = 0; t0 = t; worst = 0;
      }
      raf = requestAnimationFrame(loop);
    }
    function toggleDebug() {
      dbg.hidden = !dbg.hidden;
      if (dbg.hidden) { cancelAnimationFrame(raf); return; }
      frames = 0; worst = 0; slow = 0; t0 = tPrev = performance.now();
      raf = requestAnimationFrame(loop);
    }

    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      switch (e.code) {                              // e.code працює й в українській розкладці
        case 'ArrowRight': case 'Space': case 'PageDown': e.preventDefault(); if (!e.repeat) next(); break;
        case 'ArrowLeft': case 'PageUp': e.preventDefault(); if (!e.repeat) prev(); break;
        case 'Home': go(0); break;
        case 'End': go(N - 1); break;
        case 'KeyF': document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); break;
        case 'KeyS': document.body.classList.toggle('ui-off'); break;
        case 'KeyD': toggleDebug(); break;
      }
    });
    addEventListener('resize', fit);
    fit();
    const h = parseInt(location.hash.slice(1), 10);
    go(h >= 1 && h <= N ? h - 1 : 0);
  });
})();
