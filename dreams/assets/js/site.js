/* SOREN EN — Dreams of Darkness, Dreams of Light: album page behaviour.
   Plain JavaScript, no dependencies. */
(() => {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const LINKS = window.SOREN_LINKS || {};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Outbound links (placeholders until release) ---------- */
const notice = $('#notice');
for (const link of $$('[data-link]')) {
  const url = (LINKS[link.dataset.link] || '').trim();
  if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    delete link.dataset.preview;
    continue;
  }
  link.addEventListener('click', event => {
    event.preventDefault();
    $('#serviceName').textContent = link.textContent.trim();
    $('#noticeMessage').textContent = link.dataset.preview === 'profile'
      ? 'The artist profile link will be added when it is confirmed.'
      : 'The direct album URL for this service is pending release.';
    notice.showModal();
  });
}

/* ---------- Pendants: hero and seam ----------
   Idle rotation 16°/s; scrolling takes over from the current angle and adds
   up to 180°; idle resumes 180 ms after scrolling stops. Settled when
   prefers-reduced-motion is on. */
const hero = $('#album');
const signature = hero && $('.signature', hero);
const seam = $('#seam');
const clamp = v => Math.min(1, Math.max(0, v));
const spinners = [
  {
    el: $('#pendant-turn'), area: hero,
    // Measured over the opening screen itself (not the whole page, which is
    // long here), so scrolling away from the hero turns it a clear half-turn.
    progress: () => {
      const r = (hero.parentElement || hero).getBoundingClientRect();
      return r.height > 0 ? clamp(-r.top / r.height) : 0;
    },
    isReady: () => hero.getClientRects().length > 0 &&
      !(signature && signature.getAnimations().some(a => a.playState === 'running' || a.playState === 'pending'))
  },
  {
    el: $('#seam-turn'), area: seam,
    progress: () => {
      const r = seam.getBoundingClientRect();
      return clamp((innerHeight - r.top) / (innerHeight + r.height));
    },
    isReady: () => true
  }
].filter(s => s.el && s.area).map(s => Object.assign(s, { ready: false, origin: 0, idle: 0, prev: 0, visible: true }));

let frame = 0, scrollTime = -Infinity, lastY = scrollY;
function paint(time) {
  frame = 0;
  let again = false;
  for (const s of spinners) {
    if (reduceMotion.matches) { s.ready = false; s.idle = 0; s.prev = 0; s.el.style.transform = 'none'; continue; }
    if (!s.visible || document.hidden) { s.prev = 0; continue; }
    const p = s.progress();
    if (!s.ready) {
      if (!s.isReady()) { again = true; continue; }
      s.ready = true; s.origin = p; s.prev = 0;
    }
    if (s.prev && time - scrollTime > 180) s.idle += Math.min(64, time - s.prev) * 0.016;
    s.el.style.transform = 'rotate(' + (s.idle + 180 * (p - s.origin)) + 'deg)';
    s.prev = time;
    again = true;
  }
  if (again) frame = requestAnimationFrame(paint);
}
function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
const spinObserver = new IntersectionObserver(entries => {
  for (const e of entries) {
    const s = spinners.find(x => x.area === e.target);
    if (s) { s.visible = e.isIntersecting; s.prev = 0; }
  }
  schedule();
});
spinners.forEach(s => spinObserver.observe(s.area));
document.addEventListener('visibilitychange', () => { spinners.forEach(s => s.prev = 0); schedule(); });
reduceMotion.addEventListener('change', () => { spinners.forEach(s => s.prev = 0); schedule(); });

/* ---------- Sticky bar ---------- */
const bar = $('#bar');
const opening = $('.opening');
const historyHalf = $("#history");
const chapters = $$('.chapter');
const menuBtn = $('#chapters-btn');
const menu = $('#chapter-menu');
const current = $('#bar-current');
const menuLinks = $$('a', menu);
let barShown = false, currentId = '';

function setBarShown(show) {
  if (show === barShown) return;
  barShown = show;
  bar.classList.toggle('is-shown', show);
  if (!show) { closeMenu(false); closeMore(false); }
}
new IntersectionObserver(([e]) => {
  setBarShown(!e.isIntersecting && e.boundingClientRect.bottom <= 0);
}).observe(opening);

function updateBar() {
  const line = bar.offsetHeight + 1;
  const h = historyHalf.getBoundingClientRect();
  bar.dataset.theme = (h.top <= line && h.bottom > line) ? 'ink' : 'paper';
  let id = '';
  for (const ch of chapters) {
    // A chapter becomes current once its top passes the upper third of the screen
    if (ch.getBoundingClientRect().top <= Math.max(line + 48, innerHeight * 0.33)) id = ch.id; else break;
  }
  if (id !== currentId) {
    currentId = id;
    const link = menuLinks.find(a => a.hash === '#' + id);
    menuLinks.forEach(a => a === link ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    current.textContent = link ? link.querySelector('.n').textContent + ' · ' + link.lastElementChild.textContent : '';
  }
}
let barFrame = 0;
addEventListener('scroll', () => {
  if (scrollY !== lastY) { scrollTime = performance.now(); lastY = scrollY; }
  schedule();
  if (!barFrame) barFrame = requestAnimationFrame(() => { barFrame = 0; updateBar(); });
}, { passive: true });
addEventListener('resize', updateBar);
updateBar();

/* Chapter menu */
function openMenu() {
  closeMore(false);
  menu.hidden = false;
  menuBtn.setAttribute('aria-expanded', 'true');
  (menuLinks.find(a => a.hasAttribute('aria-current')) || menuLinks[0]).focus();
}
function closeMenu(returnFocus) {
  if (menu.hidden) return;
  menu.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
  if (returnFocus) menuBtn.focus();
}
menuBtn.addEventListener('click', () => menu.hidden ? openMenu() : closeMenu(true));
menu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(false); });
menu.addEventListener('keydown', e => {
  const i = menuLinks.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); menuLinks[Math.min(menuLinks.length - 1, i + 1)].focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); menuLinks[Math.max(0, i - 1)].focus(); }
  if (e.key === 'Home') { e.preventDefault(); menuLinks[0].focus(); }
  if (e.key === 'End') { e.preventDefault(); menuLinks[menuLinks.length - 1].focus(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) closeMenu(true); });
document.addEventListener('pointerdown', e => { if (!menu.hidden && !e.target.closest('.chapters')) closeMenu(false); });
menu.addEventListener('focusout', e => { if (!menu.hidden && e.relatedTarget && !e.relatedTarget.closest('.chapters')) closeMenu(false); });

/* "More" menu: narrow screens only (the hamburger after Chapters), holding
   Sessions, Listen and Follow. Same patterns as the chapter menu; only one of
   the two is open at a time. The breakpoint matches site.css. */
const moreBtn = $('#more-btn');
const moreMenu = $('#more-menu');
const moreItems = $$('a', moreMenu);
const narrowBar = matchMedia('(max-width: 1000px)');
function openMore() {
  closeMenu(false);
  moreMenu.hidden = false;
  moreBtn.setAttribute('aria-expanded', 'true');
  moreItems[0].focus();
}
function closeMore(returnFocus) {
  if (moreMenu.hidden) return;
  moreMenu.hidden = true;
  moreBtn.setAttribute('aria-expanded', 'false');
  if (returnFocus) moreBtn.focus();
}
moreBtn.addEventListener('click', () => moreMenu.hidden ? openMore() : closeMore(true));
moreMenu.addEventListener('click', e => { if (e.target.closest('a')) closeMore(false); });
moreMenu.addEventListener('keydown', e => {
  const i = moreItems.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); moreItems[Math.min(moreItems.length - 1, i + 1)].focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); moreItems[Math.max(0, i - 1)].focus(); }
  if (e.key === 'Home') { e.preventDefault(); moreItems[0].focus(); }
  if (e.key === 'End') { e.preventDefault(); moreItems[moreItems.length - 1].focus(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !moreMenu.hidden) closeMore(true); });
document.addEventListener('pointerdown', e => { if (!moreMenu.hidden && !e.target.closest('.more')) closeMore(false); });
moreMenu.addEventListener('focusout', e => { if (!moreMenu.hidden && e.relatedTarget && !e.relatedTarget.closest('.more')) closeMore(false); });
// Widening past the breakpoint hides the hamburger: close its menu with it
addEventListener('resize', () => { if (!narrowBar.matches) closeMore(false); });

/* ---------- Clip players ----------
   Markup: .player[data-player] with a .player-title, radio inputs (one per
   version: value = MP3 path, data-label, data-duration) and an empty
   <div class="player-transport"></div>. Every player gets the same transport
   row, built here: Back to start → Play/Pause → progress bar → elapsed / total.
     Play            begins or resumes      Pause         keeps the position
     Back to start   0:00; keeps playing, or stays paused
     Change version  that version from 0:00; keeps playing, or stays paused
     Clip ends       back to 0:00, showing Play
   With data-autoplay on the player (the song window's track list), picking a
   track plays it at once from 0:00; picking the current, paused track resumes it.
   Audio loads only on first play. Only one clip plays on the page at a time. */
const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const players = new Set();
const stopOthers = except => { for (const p of players) if (p !== except) p.pause(); };
const transportMarkup = (title, total) =>
  `<button class="player-restart" type="button" title="Back to start"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2.4v12H6zM18 6.2v11.6L9.2 12z"/></svg></button>` +
  `<button class="player-play" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5.5v13l10.5-6.5z"/><path class="i-pause" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg></button>` +
  `<div class="player-progress"><input class="player-seek" type="range" min="0" max="1000" step="1" value="0" aria-label="Seek within ${esc(title)}">` +
  `<span class="player-time" aria-hidden="true"><span class="t-now">0:00</span> / <span class="t-total">${fmt(total)}</span></span></div>`;

function initPlayer(root) {
  if (root._player) return root._player;
  const title = $('.player-title', root).textContent.trim();
  const radios = $$('input[type=radio]', root);
  let selected = radios.find(r => r.checked) || radios[0];
  const transport = $('.player-transport', root);
  transport.innerHTML = transportMarkup(title, parseFloat(selected.dataset.duration));
  const restart = $('.player-restart', transport);
  const btn = $('.player-play', transport);
  const seek = $('.player-seek', transport);
  const now = $('.t-now', transport);
  const total = $('.t-total', transport);
  const live = document.createElement('span');
  live.className = 'vh';
  live.setAttribute('aria-live', 'polite');
  root.append(live);

  const audio = new Audio();
  audio.preload = 'none';
  let loaded = false, dragging = false, pendingStart = 0, raf = 0;

  // Until the selected file's metadata is in, pendingStart holds its position.
  const ready = () => loaded && audio.readyState >= 1;
  const duration = () => (ready() && isFinite(audio.duration) && audio.duration > 0)
    ? audio.duration : parseFloat(selected.dataset.duration) || 0;
  const position = () => ready() ? audio.currentTime : pendingStart;

  function render() {
    const d = duration(), t = position();
    if (!dragging) seek.value = d ? Math.round(Math.min(1, t / d) * 1000) : 0;
    seek.style.setProperty('--p', seek.value / 10 + '%');
    now.textContent = fmt(t);
    total.textContent = fmt(d);
    seek.setAttribute('aria-valuetext', fmt(t) + ' of ' + fmt(d));
  }
  function updateState() {
    const playing = !audio.paused && !audio.ended;
    root.classList.toggle('is-playing', playing);
    btn.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + title + ', ' + selected.dataset.label);
    restart.setAttribute('aria-label', 'Back to start, ' + title + ', ' + selected.dataset.label);
  }
  function tick() { render(); raf = audio.paused ? 0 : requestAnimationFrame(tick); }

  function setSource(startAt, resume) {
    const err = $('.player-error', root);
    if (err) err.remove();
    pendingStart = startAt;
    audio.src = selected.value;
    loaded = true;
    render();
    if (resume) play();
  }
  function play() {
    if (!loaded) setSource(pendingStart, false);
    stopOthers(api);
    audio.play().catch(e => { if (e.name !== 'AbortError') showError(); });
  }
  function pause() { if (!audio.paused) audio.pause(); }
  function seekTo(t) {
    const d = duration();
    t = Math.max(0, Math.min(d, t));
    if (loaded && audio.readyState >= 1) audio.currentTime = t; else pendingStart = t;
    render();
  }
  function showError() {
    if ($('.player-error', root)) return;
    const p = document.createElement('p');
    p.className = 'player-error';
    p.setAttribute('role', 'status');
    p.textContent = 'This clip couldn’t be loaded. Please try again.';
    root.append(p);
    updateState();
  }

  btn.addEventListener('click', () => audio.paused ? play() : pause());
  restart.addEventListener('click', () => seekTo(0));
  const autoplay = root.hasAttribute('data-autoplay');
  for (const r of radios) {
    r.addEventListener('change', () => {
      if (!r.checked || r === selected) return;
      selected = r;
      if (loaded) setSource(0, autoplay || !audio.paused);
      else { pendingStart = 0; render(); if (autoplay) play(); }
      updateState();
      live.textContent = selected.dataset.label;
    });
    // Clicking the track that's already selected fires no change: resume it if paused
    r.addEventListener('click', () => { if (autoplay && r === selected && audio.paused) play(); });
  }
  seek.addEventListener('input', () => {
    dragging = true;
    seekTo(seek.value / 1000 * duration());
  });
  seek.addEventListener('change', () => { dragging = false; render(); });
  seek.addEventListener('keydown', e => {
    const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -10, PageUp: 10 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    seekTo(position() + step);
  });
  audio.addEventListener('play', () => { updateState(); if (!raf) tick(); });
  audio.addEventListener('pause', updateState);
  audio.addEventListener('loadedmetadata', () => {
    if (pendingStart > 0) audio.currentTime = Math.min(pendingStart, Math.max(0, audio.duration - 0.25));
    pendingStart = 0;
    render();
  });
  audio.addEventListener('ended', () => { audio.currentTime = 0; updateState(); render(); });
  audio.addEventListener('timeupdate', () => { if (!raf) render(); });
  audio.addEventListener('durationchange', render);
  audio.addEventListener('error', () => { if (audio.getAttribute('src')) showError(); });

  function dispose() {
    pause();
    cancelAnimationFrame(raf);
    audio.removeAttribute('src');
    audio.load();
    players.delete(api);
    delete root._player;
  }
  const api = { root, play, pause, dispose, get playing() { return !audio.paused; } };
  root._player = api;
  players.add(api);
  render();
  updateState();
  return api;
}
$$('[data-player]').forEach(initPlayer);
// Any native <audio>/<video> added later also respects one-at-a-time.
document.addEventListener('play', e => {
  stopOthers(null);
  for (const m of $$('audio,video')) if (m !== e.target) m.pause();
}, true);
window.SorenPlayer = { init: initPlayer, stopAll: () => stopOthers(null) };

/* ---------- Song gallery + modal ----------
   Cards are built from window.SOREN_SONGS (assets/js/songs.js).
   Each song has a shareable link: /dreams/#<slug> opens its modal. */
const SONGS = window.SOREN_SONGS || [];
let closeSongModal = then => then(), afterClose = null;
const grid = $('#song-grid');
const modal = $('#song-modal');
const pad = n => String(n).padStart(2, '0');
const clipCount = s => s.clips.length ? s.clips.length + ' clips' : 'Session only';

if (grid && modal && SONGS.length) {
  grid.innerHTML = SONGS.map((s, i) => `
    <li><a class="song-card" id="card-${s.slug}" href="#${s.slug}" aria-haspopup="dialog">
      <span class="thumb"><img src="assets/logic/thumbs/${s.image}-720w.webp" width="720" height="${Math.round(720 * s.h / s.w)}" alt="" loading="lazy" decoding="async"></span>
      <span class="meta"><span class="n">${pad(i + 1)}</span><span class="t">${esc(s.title)}</span><span class="c">${clipCount(s)}</span></span>
    </a></li>`).join('');

  const titleEl = $('#sm-title'), kickerEl = $('#sm-kicker'), countEl = $('#sm-count');
  const clipsEl = $('#sm-clips'), notesEl = $('#sm-notes');
  let current = -1, returnFocus = null, modalPlayer = null;

  /* Zoomable, pannable screenshot viewer */
  const viewer = (() => {
    const stage = $('#zoom-stage'), canvas = $('#zoom-canvas'), img = $('#zoom-img');
    const levelEl = $('#zoom-level'), status = $('#zoom-status'), hint = $('#zoom-hint');
    const btnIn = $('#zoom-in'), btnOut = $('#zoom-out'), btnFit = $('#zoom-fit'), full = $('#zoom-full');
    const coarse = matchMedia('(pointer: coarse)').matches;
    let song = null, z = 1, fitW = 0, fitH = 0, imgX = 0, imgY = 0, fullState = 'none';
    const PREVIEW_W = 2400;
    const maxZ = () => song ? Math.max(1, Math.min(8, song.w / fitW)) : 1;

    function measure() {
      const W = stage.clientWidth, H = stage.clientHeight, a = song.w / song.h;
      fitW = Math.min(W, H * a); fitH = fitW / a;
      return { W, H };
    }
    function layout() {
      const { W, H } = measure();
      const w = fitW * z, h = fitH * z;
      const cw = Math.max(w, W), ch = Math.max(h, H);
      imgX = (cw - w) / 2; imgY = (ch - h) / 2;
      canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
      Object.assign(img.style, { width: w + 'px', height: h + 'px', left: imgX + 'px', top: imgY + 'px' });
      stage.classList.toggle('is-zoomed', z > 1.01);
      btnOut.disabled = z <= 1.001; btnFit.disabled = z <= 1.001;
      btnIn.disabled = z >= maxZ() - 0.001;
      const label = Math.round(z * 100) + '%';
      levelEl.textContent = label;
      if (w * (devicePixelRatio || 1) > PREVIEW_W * 1.1) loadFull();
      return label;
    }
    function zoomTo(nz, px, py) {
      if (!song) return;
      const r = stage.getBoundingClientRect();
      if (px === undefined) { px = r.width / 2; py = r.height / 2; }
      const w0 = fitW * z, h0 = fitH * z;
      const u = (stage.scrollLeft + px - imgX) / w0, v = (stage.scrollTop + py - imgY) / h0;
      z = Math.max(1, Math.min(maxZ(), nz));
      const label = layout();
      stage.scrollLeft = imgX + u * fitW * z - px;
      stage.scrollTop = imgY + v * fitH * z - py;
      status.textContent = z <= 1.001 ? 'Zoom: fit to width' : 'Zoom: ' + label;
    }
    function loadFull() {
      if (fullState !== 'none' || !song) return;
      fullState = 'loading';
      const s = song, pic = new Image();
      pic.src = `assets/logic/${s.image}.webp`;
      (pic.decode ? pic.decode() : Promise.resolve()).then(() => {
        if (song === s) { img.src = pic.src; fullState = 'done'; }
      }).catch(() => { if (song === s) fullState = 'none'; });
    }
    function load(s) {
      song = s; z = 1; fullState = 'none';
      img.classList.add('is-loading');
      img.onload = () => img.classList.remove('is-loading');
      $('#sm-viewer').style.setProperty('--ar', s.w + ' / ' + s.h);
      img.src = `assets/logic/preview/${s.image}-2400w.webp`;
      img.alt = `Logic Pro session for ${s.title}: the full arrangement of tracks and regions`;
      full.href = `assets/logic/${s.image}.webp`;
      hint.textContent = coarse ? 'Tap or pinch to zoom · swipe to change song' : 'Click or pinch to zoom · drag or scroll to move';
      stage.scrollTo(0, 0);
      layout();
    }

    btnIn.addEventListener('click', () => zoomTo(z * 1.6));
    btnOut.addEventListener('click', () => zoomTo(z / 1.6));
    btnFit.addEventListener('click', () => zoomTo(1));
    stage.addEventListener('keydown', e => {
      if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomTo(z * 1.6); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomTo(z / 1.6); }
      else if (e.key === '0') { e.preventDefault(); zoomTo(1); }
    });

    // Click / tap: zoom in at the point; when zoomed, back to fit
    let drag = null, suppressClick = false;
    stage.addEventListener('click', e => {
      if (suppressClick) { suppressClick = false; return; }
      const r = stage.getBoundingClientRect();
      zoomTo(z > 1.01 ? 1 : Math.min(3, maxZ()), e.clientX - r.left, e.clientY - r.top);
    });
    // Mouse drag to pan.
    // The press is cancelled so the browser never starts a text selection: otherwise, once
    // the pointer leaves the frame, the browser auto-scrolls to extend that selection and
    // fights the drag every frame, which makes the image shake. Scroll updates are applied
    // once per frame, and the pointer stays captured, so dragging outside the frame (or
    // releasing there) behaves exactly like dragging inside it.
    let panRaf = 0;
    stage.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || z <= 1.01) return;
      e.preventDefault();
      stage.focus({ preventScroll: true });
      drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop, nl: stage.scrollLeft, nt: stage.scrollTop, moved: false };
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('mousedown', e => { if (drag) e.preventDefault(); });
    stage.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 4) { drag.moved = true; stage.classList.add('is-dragging'); }
      if (!drag.moved) return;
      drag.nl = drag.l - dx; drag.nt = drag.t - dy;
      if (!panRaf) panRaf = requestAnimationFrame(() => {
        panRaf = 0;
        if (drag) { stage.scrollLeft = drag.nl; stage.scrollTop = drag.nt; }
      });
    });
    const endDrag = () => {
      if (!drag) return;
      if (drag.moved) { stage.scrollLeft = drag.nl; stage.scrollTop = drag.nt; }   // land exactly where the pointer let go
      suppressClick = drag.moved; drag = null; stage.classList.remove('is-dragging');
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('lostpointercapture', endDrag);
    // Trackpad pinch (and Ctrl + wheel) zooms
    stage.addEventListener('wheel', e => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      const r = stage.getBoundingClientRect();
      zoomTo(z * Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    // Two-finger pinch on touch screens
    let pinch = null;
    const mid = (t, r) => [(t[0].clientX + t[1].clientX) / 2 - r.left, (t[0].clientY + t[1].clientY) / 2 - r.top];
    const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    stage.addEventListener('touchstart', e => {
      if (e.touches.length === 2) { pinch = { d: dist(e.touches), z }; suppressClick = true; }
    }, { passive: true });
    stage.addEventListener('touchmove', e => {
      if (!pinch || e.touches.length !== 2) return;
      e.preventDefault();
      const [px, py] = mid(e.touches, stage.getBoundingClientRect());
      zoomTo(pinch.z * dist(e.touches) / pinch.d, px, py);
    }, { passive: false });
    stage.addEventListener('touchend', e => { if (e.touches.length < 2) pinch = null; });
    // One-finger swipe at fit size: left → Next song, right → Previous song
    // (when zoomed in, dragging pans the image instead)
    let swipe = null;
    stage.addEventListener('touchstart', e => {
      swipe = e.touches.length === 1 && z <= 1.01 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() } : null;
    }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (!swipe || e.touches.length) return;
      const t = e.changedTouches[0], dx = t.clientX - swipe.x, dy = t.clientY - swipe.y;
      const ok = Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - swipe.t < 800;
      swipe = null;
      if (!ok) return;
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 400);
      $(dx < 0 ? '#sm-next' : '#sm-prev').click();
    });
    stage.addEventListener('touchcancel', () => { swipe = null; });
    addEventListener('resize', () => { if (modal.open && song) zoomTo(z); });

    return { load, layout, clear() { song = null; img.removeAttribute('src'); } };
  })();

  /* Notes: each clip's notes sit directly under that clip in the list, always
     visible (no accordion: the notes are short, and visible text can be read in
     order, searched, and reached by screen-reader navigation).
     Song-wide notes go in the Notes section below. */
  const paras = list => (list || []).map(n => `<p>${n}</p>`).join('');
  function playerMarkup(s) {
    if (!s.clips.length) return '<p class="sm-empty">Clips coming soon.</p>';
    const name = 'sm-v-' + s.slug;
    const kicker = s.kicker || (s.clips.length > 2 ? s.clips.length + ' stages' : 'Before & after');
    const first = Math.max(0, s.clips.findIndex(c => c.default));   // the clip that plays first
    const opts = s.clips.map((c, i) => `<div class="vrow"><label><input type="radio" name="${name}" value="assets/audio/${esc(c.src)}" data-duration="${c.duration}" data-label="${esc(c.label)}"${i === first ? ' checked' : ''}><span><b class="vn">${i + 1}</b>${esc(c.label)}<i class="vd">${fmt(c.duration)}</i></span></label>${c.notes && c.notes.length ? `<div class="vnote">${paras(c.notes)}</div>` : ''}</div>`).join('');
    return `<figure class="player player--list" data-player data-autoplay>
      <div class="player-head"><p class="player-kicker">${kicker}</p><p class="player-title">${esc(s.title)}</p></div>
      <div class="player-transport"></div>
      <fieldset class="player-versions"><legend class="vh">Version of ${esc(s.title)}</legend>${opts}</fieldset>
    </figure>`;
  }

  function show(i) {
    const s = SONGS[i];
    current = i;
    if (modalPlayer) { modalPlayer.dispose(); modalPlayer = null; }
    kickerEl.innerHTML = `Track ${pad(i + 1)}<span class="sm-kicker-extra"> · Logic Pro session</span>`;
    titleEl.textContent = s.title;
    countEl.textContent = `${i + 1} / ${SONGS.length}`;
    $('#sm-prev').setAttribute('aria-label', 'Previous song: ' + SONGS[(i - 1 + SONGS.length) % SONGS.length].title);
    $('#sm-next').setAttribute('aria-label', 'Next song: ' + SONGS[(i + 1) % SONGS.length].title);
    clipsEl.innerHTML = playerMarkup(s);
    const p = $('[data-player]', clipsEl);
    if (p) modalPlayer = initPlayer(p);
    // Notes always shows, with a placeholder until the song's notes are written
    notesEl.innerHTML = s.notes && s.notes.length ? paras(s.notes) : '<p class="sm-empty">Notes coming soon.</p>';
    modal.scrollTop = 0;   // new song: back to the top of the window
    const opening = !modal.open;
    if (opening) {
      document.documentElement.classList.add('modal-open');
      modal.showModal();
      titleEl.focus();   // first open: announce the song; Previous/Next keep their focus
    }
    requestAnimationFrame(() => viewer.load(s));
  }
  function hide() {
    if (!modal.open) return;
    if (modalPlayer) { modalPlayer.dispose(); modalPlayer = null; }
    modal.close();
    viewer.clear();
    document.documentElement.classList.remove('modal-open');
    // Return focus to the card of the song last shown (after Previous/Next), else the card that opened it
    const card = (current >= 0 && $('#card-' + SONGS[current].slug)) || returnFocus;
    current = -1; returnFocus = null;
    if (afterClose) { const then = afterClose; afterClose = null; then(); }
    else if (card) card.focus();
  }
  closeSongModal = then => {
    if (!modal.open) return then();
    afterClose = then;
    requestClose();
  };
  const indexOfHash = () => SONGS.findIndex(s => '#' + s.slug === decodeURIComponent(location.hash));
  function syncToHash() {
    const i = indexOfHash();
    if (i >= 0) { if (i !== current) show(i); }
    else hide();
  }
  function requestClose() {
    if (history.state && history.state.songModal) history.back();   // popstate closes it
    else { history.replaceState(null, '', location.pathname + location.search); hide(); }
  }
  function step(d) {
    const i = (current + d + SONGS.length) % SONGS.length;
    history.replaceState(history.state, '', '#' + SONGS[i].slug);
    show(i);
  }

  grid.addEventListener('click', e => {
    const card = e.target.closest('.song-card');
    if (!card || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    returnFocus = card;
    history.pushState({ songModal: true }, '', card.getAttribute('href'));
    syncToHash();
  });
  $('#sm-close').addEventListener('click', requestClose);
  $('#sm-prev').addEventListener('click', () => step(-1));
  $('#sm-next').addEventListener('click', () => step(1));
  // ← / → move between songs, unless focus is on something that uses the
  // arrow keys itself (the zoomable image, a seek slider, the version choice).
  modal.addEventListener('keydown', e => {
    if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (e.target.closest('.zoom-stage, input, select, textarea, [role="slider"]')) return;
    e.preventDefault();
    step(e.key === 'ArrowLeft' ? -1 : 1);
  });
  modal.addEventListener('cancel', e => { e.preventDefault(); requestClose(); });
  addEventListener('popstate', syncToHash);
  addEventListener('hashchange', syncToHash);
  if (indexOfHash() >= 0) syncToHash();
}

schedule();

/* ---------- Wordmark: sorenen.com → home ----------
   The wordmark links to the site home (../index.html), which follows the link
   normally. If it ever points at this page instead, it closes the song window
   and the chapter menu, clears any #link and returns to the top, with focus at
   the start of the page. */
document.addEventListener('click', e => {
  const link = e.target.closest('a.bar-brand');
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
  const here = location.pathname.replace(/index\.html$/, '');
  if (new URL(link.href).pathname.replace(/index\.html$/, '') !== here) return;   // another page: just follow the link
  e.preventDefault();
  closeMenu(false);
  closeMore(false);
  closeSongModal(() => {
    history.replaceState(null, '', location.pathname + location.search);
    // Wait a frame: closing via Back restores the old scroll position first
    setTimeout(() => {
      scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      const main = $('#main');
      if (main) main.focus({ preventScroll: true });
    }, 60);
  });
});

})();
