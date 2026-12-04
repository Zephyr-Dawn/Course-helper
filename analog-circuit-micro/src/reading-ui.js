/* 全站阅读交互：章节专注模式、窄屏本页目录、阅读进度（离线、渐进增强）。 */
(function () {
  'use strict';
  if (window.__readingUI) return;
  window.__readingUI = true;

  const body = document.body;
  const main = document.getElementById('main');
  const toc = document.getElementById('toc');
  if (!body || !main || !toc) return;

  const KEY = 'ac2-reading-ui-v1';
  const mqNarrow = window.matchMedia('(max-width: 1250px)');
  const mqMobile = window.matchMedia('(max-width: 860px)');
  const menuBtn = document.getElementById('menu-btn');
  const ICON = {
    toc: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 6h12M4 10h12M4 14h8"/></svg>',
    focus: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M7 3H4v3M13 3h3v3M7 17H4v-3M13 17h3v-3"/></svg>',
    exit: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M13 4h3v12h-3M12 10H5M8 7l-3 3 3 3"/></svg>'
  };

  let focusOn = false;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && saved.focus === true) focusOn = true;
  } catch (e) { /* 存储不可用时仅本次有效 */ }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify({ focus: focusOn })); } catch (e) { /* 同上 */ }
  }

  function chapterRoute() { return /^#\/ch\/[^/]+/.test(location.hash || ''); }
  function tocHasLinks() { return !!toc.querySelector('a[href]'); }

  const skip = document.createElement('a');
  skip.className = 'reading-skip';
  skip.href = '#main';
  skip.textContent = '跳到正文';
  skip.addEventListener('click', function (event) {
    event.preventDefault(); // 路由使用 hash，#main 不能被当成视图
    main.focus({ preventScroll: true });
    main.scrollIntoView({ block: 'start' });
  });
  body.insertBefore(skip, body.firstChild);

  const live = document.createElement('div');
  live.className = 'reading-live';
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  body.appendChild(live);
  let liveTimer = 0;
  function say(text) {
    window.clearTimeout(liveTimer);
    live.textContent = '';
    liveTimer = window.setTimeout(function () { live.textContent = text; }, 30);
  }

  const scrim = document.createElement('div');
  scrim.className = 'reading-scrim';
  scrim.setAttribute('aria-hidden', 'true');
  body.appendChild(scrim);

  const dock = document.createElement('div');
  dock.className = 'reading-dock no-print';
  dock.setAttribute('role', 'group');
  dock.setAttribute('aria-label', '阅读工具');
  dock.innerHTML =
    '<button type="button" class="reading-pill reading-toc-toggle" aria-controls="toc" aria-expanded="false" title="本页目录">' + ICON.toc + '<span>目录</span></button>' +
    '<button type="button" class="reading-pill reading-focus-toggle" aria-pressed="false" title="专注阅读：隐藏两侧导航">' + ICON.focus + '<span>专注</span></button>' +
    '<button type="button" class="reading-pill reading-exit-toggle" title="退出专注（Esc）" aria-keyshortcuts="Escape">' + ICON.exit + '<span>退出专注</span></button>';
  body.appendChild(dock);
  const tocToggle = dock.querySelector('.reading-toc-toggle');
  const focusToggle = dock.querySelector('.reading-focus-toggle');
  const exitToggle = dock.querySelector('.reading-exit-toggle');

  const tocClose = document.createElement('button');
  tocClose.type = 'button';
  tocClose.className = 'reading-toc-close no-print';
  tocClose.setAttribute('aria-label', '关闭本页目录');
  tocClose.textContent = '×';
  body.appendChild(tocClose);

  const progress = document.createElement('div');
  progress.className = 'reading-progress no-print';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<i></i>';
  body.appendChild(progress);
  const progressFill = progress.firstElementChild;

  let measureFrame = 0;
  function measure() {
    const root = document.documentElement;
    const max = root.scrollHeight - window.innerHeight;
    const scrollable = max > 180;
    body.classList.toggle('reading-progress-on', scrollable);
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressFill.style.width = (p * 100).toFixed(2) + '%';
  }
  function scheduleMeasure() {
    if (measureFrame) return;
    measureFrame = window.requestAnimationFrame(function () {
      measureFrame = 0;
      measure();
    });
  }
  window.addEventListener('scroll', scheduleMeasure, { passive: true });
  window.addEventListener('resize', scheduleMeasure);
  window.addEventListener('load', scheduleMeasure);

  function closeNav(returnFocus) {
    const wasOpen = body.classList.contains('nav-open');
    body.classList.remove('nav-open');
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      if (returnFocus && wasOpen) window.requestAnimationFrame(function () { menuBtn.focus({ preventScroll: true }); });
    }
  }

  let tocReturn = null;
  function syncTocAria(open) {
    tocToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function tocIsDrawer() {
    return mqNarrow.matches || body.classList.contains('reading-focus');
  }
  function openToc(trigger) {
    if (!tocHasLinks()) return;
    if (body.classList.contains('nav-open')) closeNav();
    tocReturn = trigger || document.activeElement;
    body.classList.add('toc-open');
    syncTocAria(true);
    toc.setAttribute('tabindex', '-1');
    window.requestAnimationFrame(function () {
      const first = toc.querySelector('a[href]');
      (first || toc).focus({ preventScroll: true });
    });
  }
  function closeToc(returnFocus) {
    if (!body.classList.contains('toc-open')) return;
    body.classList.remove('toc-open');
    syncTocAria(false);
    toc.removeAttribute('tabindex');
    const target = tocReturn;
    tocReturn = null;
    if (returnFocus && target && document.contains(target) && typeof target.focus === 'function') {
      window.requestAnimationFrame(function () { target.focus({ preventScroll: true }); });
    }
  }

  tocToggle.addEventListener('click', function () {
    if (body.classList.contains('toc-open')) closeToc(true);
    else openToc(tocToggle);
  });
  tocClose.addEventListener('click', function () { closeToc(true); });
  toc.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeToc(false);
  });
  scrim.addEventListener('click', function () {
    if (body.classList.contains('toc-open')) closeToc(true);
    if (body.classList.contains('nav-open')) closeNav(true);
  });
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      if (body.classList.contains('toc-open')) closeToc(false);
    });
  }

  function setFocus(on) {
    const next = !!on && chapterRoute();
    if (next === focusOn && body.classList.contains('reading-focus') === next) return;
    focusOn = next;
    persist();
    body.classList.toggle('reading-focus', next);
    focusToggle.setAttribute('aria-pressed', next ? 'true' : 'false');
    if (next) {
      closeToc(false);
      closeNav();
    }
    scheduleMeasure();
    if (next) {
      say('已进入专注阅读，按 Esc 退出。');
      window.requestAnimationFrame(function () {
        if (body.classList.contains('reading-focus')) exitToggle.focus({ preventScroll: true });
      });
    } else {
      say('已退出专注阅读。');
      if (chapterRoute()) {
        window.requestAnimationFrame(function () {
          if (!body.classList.contains('reading-focus')) focusToggle.focus({ preventScroll: true });
        });
      }
    }
  }
  focusToggle.addEventListener('click', function () { setFocus(true); });
  exitToggle.addEventListener('click', function () { setFocus(false); });

  function sync() {
    const chapter = chapterRoute();
    if (body.classList.contains('toc-open')) closeToc(false);
    closeNav();
    if (!chapter && focusOn) {
      focusOn = false;
      persist();
    }
    body.classList.toggle('reading-chapter', chapter);
    body.classList.toggle('reading-focus', focusOn && chapter);
    body.classList.toggle('has-page-toc', tocHasLinks());
    focusToggle.setAttribute('aria-pressed', focusOn && chapter ? 'true' : 'false');
    if (!tocHasLinks()) closeToc(false);
    scheduleMeasure();
  }
  let syncQueued = false;
  function scheduleSync() {
    if (syncQueued) return;
    syncQueued = true;
    window.requestAnimationFrame(function () {
      syncQueued = false;
      sync();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Tab' && body.classList.contains('toc-open') && tocIsDrawer()) {
      const items = [tocClose].concat(Array.prototype.slice.call(toc.querySelectorAll('a[href]')))
        .filter(function (el) { return el.getClientRects().length; });
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1], active = document.activeElement;
      if (event.shiftKey && (active === first || !items.includes(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !items.includes(active))) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (event.key !== 'Escape') return;
    if (document.querySelector('dialog[open]')) return;
    const field = event.target && event.target.closest && event.target.closest('input,select,textarea');
    if (field) return;
    if (body.classList.contains('toc-open')) {
      event.preventDefault();
      closeToc(true);
      return;
    }
    if (body.classList.contains('nav-open')) {
      closeNav(true);
      return;
    }
    if (body.classList.contains('reading-focus')) {
      event.preventDefault();
      setFocus(false);
    }
  });

  function onMediaChange() {
    if (!mqNarrow.matches && !body.classList.contains('reading-focus') && body.classList.contains('toc-open')) closeToc(false);
    if (!mqMobile.matches) closeNav();
    scheduleMeasure();
  }
  [mqNarrow, mqMobile].forEach(function (mq) {
    if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onMediaChange);
    else if (typeof mq.addListener === 'function') mq.addListener(onMediaChange);
  });

  if ('MutationObserver' in window) {
    new MutationObserver(function () {
      const has = tocHasLinks();
      body.classList.toggle('has-page-toc', has);
      if (!has && body.classList.contains('toc-open')) closeToc(false);
    }).observe(toc, { childList: true });
  }
  if ('ResizeObserver' in window) {
    new ResizeObserver(scheduleMeasure).observe(main);
  }

  document.addEventListener('course:render', scheduleSync);
  window.addEventListener('hashchange', scheduleSync);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleSync);

  sync();
})();
