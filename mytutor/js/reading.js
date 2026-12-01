/* reading.js — MT-READING-02 课外阅读模块（DEV 11-30）：书架 #/reading ／ 阅读器 #/reading/<bookId> ／ 精读课 #/reading/<bookId>/lesson
 * 三页全走 .rd- 命名空间类名（零新全局选择器）；布局类规则 100% 关进 style.css 的 min-width:1000 护栏，
 *   480 竖屏只落块流默认 → 现有页面零像素回归。
 * 判分红线沿用 practice 定版：自核对（"You be the judge"）＋evidence 回原文，进度只记完成度趋势不记逐题对错。
 * mock 披露红线沿用 MAP：book.source==='mock' 一律挂 Sample 标签（家长 11-22/11-27 对齐）。 */
(function () {
  "use strict";
  window.MT = window.MT || {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function bank() { return window.MT.READING_BANK || { books: [] }; }
  /* MT-READING-07（DEV 12-01·A 案双件分家）：内网专属件 READING_BANK_INTERNAL 只由 server.py
   * 对本机回环注入（Pages 公网版不引、sync-pages DIRECT 不含）；此处再做一道渲染面闸门：
   * license=purchased 的条目必须"来自内网件"才可见——即便数据被误并进公网件也不会上架。 */
  function bank0() { return window.MT.READING_BANK || { books: [] }; }
  function internalBooks() { var ib = window.MT.READING_BANK_INTERNAL; return (ib && ib.internal && (ib.books || [])) || []; }
  function bank() { return { books: (bank0().books || []).concat(internalBooks()) }; }
  function visibleBooks() {
    var ibIds = {}; internalBooks().forEach(function (b) { ibIds[b.id] = 1; });
    return (bank().books || []).filter(function (b) { return b.license !== 'purchased' || ibIds[b.id]; });
  }
  function bookOf(id) { var bs = visibleBooks(); for (var i = 0; i < bs.length; i++) if (bs[i].id === id) return bs[i]; return null; }
  function store() { return window.MT.store; }
  function prog(bookId) { var g = store() && store().readingProgGet; return (g && g()) || {}; }
  function rpHas(p, i, chId) { var h = store() && store().readingProgHas; return h ? h(p, i, chId) : !!(p && p.done && p.done['C' + i]); }
  function nav(hash) { location.hash = hash; }

  /* ---------- ① 书架页（横屏 2 列封面网格；竖屏单列块流） ---------- */
  function vHome() {
    var bs = visibleBooks();   /* MT-READING-07：书架走购买面闸门 */
    var html = '<div class="card"><h2>📚 Reading Corner</h2>' +
      '<p class="muted">Pick a book. Read a chapter, then do the close-reading lesson.</p>';
    if (!bs.length) { html += '<p class="muted">No books yet — the librarian is filling the shelf.</p></div>'; return html; }
    html += '<div class="rd-grid">';
    bs.forEach(function (b) {
      var p = prog(b.id)[b.id] || { ch: 0, done: {} };
      var nCh = (b.chapters || []).length;
      var nDone = Object.keys(p.done || {}).length;
      html += '<button class="rd-cover" data-rd-go="#/reading/' + esc(b.id) + '">' +
        '<span class="rd-cover-art" style="background:' + esc((b.cover && b.cover.bg) || '#888') + '">' + esc((b.cover && b.cover.emoji) || '📘') + '</span>' +
        '<span class="rd-cover-t">' + esc(b.title) + '</span>' +
        '<span class="rd-cover-m">' + esc(b.author) + ' · ' + (b.lexile ? b.lexile + 'L' + (b.lexile_approx ? ' · approx' : '') : '—') + ' · ' + nCh + ' ch.' +
        (b.license ? ' · <b>' + esc(b.license) + '</b>' : '') + (b.provenance ? ' <span class="muted rd-prov">' + esc(b.provenance) + '</span>' : '') + '</span>' +
        (b.source === 'mock' ? '<span class="rd-badge">Sample</span>' : '') +
        '<span class="rd-cover-p muted">' + nDone + '/' + nCh + ' read</span>' +
        '</button>';
    });
    return html + '</div></div>';
  }

  /* ---------- ② 阅读器（分章、正文 ≥18px、进度进 store） ---------- */
  function vReader(bookId) {
    var b = bookOf(bookId);
    if (!b) { nav('#/reading'); return ''; }
    var p = prog(bookId)[bookId] || { ch: 0, done: {} };
    var idx = Math.min(Math.max(0, p.ch || 0), (b.chapters || []).length - 1);
    var ch = (b.chapters || [])[idx] || { title: '', paras: [] };
    var html = '<div class="card">' + '<a class="crumb" href="#/reading">← Reading Corner</a>' +
      '<h2>' + esc(b.title) + (b.source === 'mock' ? ' <span class="rd-badge">Sample</span>' : '') + '</h2>' +
      '<p class="muted">' + esc(b.author) + ' · ' + (b.lexile ? b.lexile + 'L' + (b.lexile_approx ? ' · approx' : '') : '—') +
      (b.license ? ' · License: <b>' + esc(b.license) + '</b>' : '') + (b.provenance ? ' · <span class="muted rd-prov">' + esc(b.provenance) + '</span>' : '') +
      (b.source_url ? ' · <a href="' + esc(b.source_url) + '">' + esc(b.source_url) + '</a>' : '') + '</p>';
    if (b.grade_note) html += '<p class="muted rd-note">' + esc(b.grade_note) + '</p>';
    /* 章节导航（横屏左侧目录进 .rd-layout 网格；竖屏在顶部横排） */
    html += '<div class="rd-layout"><div class="rd-toc">';
    (b.chapters || []).forEach(function (c, i) {
      html += '<button class="btn btn-sm ' + (i === idx ? 'btn-primary' : 'btn-ghost') + ' rd-toc-b" data-rd-go="#/reading/' + esc(b.id) + '/' + i + '">' +
        (rpHas(p, i, c.id) ? '✓ ' : (i + 1) + '. ') + esc(c.title) + '</button>';
    });
    html += '</div><div class="rd-body">';
    html += '<h3>' + esc(ch.title) + '</h3>';
    (ch.paras || []).forEach(function (t) { html += '<p>' + esc(t) + '</p>'; });
    html += '</div></div>';
    /* 完成本读＋进精读；下一章 */
    html += '<div class="row" style="margin-top:14px">' +
      '<button class="btn btn-primary grow" data-rd-done="' + idx + '">' + (rpHas(p, idx, ((b.chapters || [])[idx] || {}).id) ? 'Chapter read ✓' : 'Mark chapter read') + '</button>' +
      '<button class="btn btn-ghost grow" data-rd-go="#/reading/' + esc(b.id) + '/lesson">🔍 Close reading</button>' +
      (idx < (b.chapters || []).length - 1
        ? '<button class="btn btn-ghost grow" data-rd-go="#/reading/' + esc(b.id) + '/' + (idx + 1) + '">Next chapter →</button>' : '') +
      '</div></div>';
    return html;
  }

  /* ---------- ③ 精读课页（词卡＋点 Evidence 作答；自核对判分红线） ---------- */
  function vLesson(bookId) {
    var b = bookOf(bookId);
    if (!b) { nav('#/reading'); return ''; }
    var html = '<div class="card">' + '<a class="crumb" href="#/reading/' + esc(b.id) + '">← ' + esc(b.title) + '</a>' +
      '<h2>🔍 Close Reading' + (b.source === 'mock' ? ' <span class="rd-badge">Sample</span>' : '') + '</h2>';
    /* 真书课程候制占位（词卡/Evidence 题未灌齐时不空转，Chief 11-30 裁A口径） */
    if (!(b.chapters || []).some(function (c) { return (c.vocab || []).length || (c.lesson || []).length; }))
      html += '<p class="muted rd-note">🚧 The close-reading course for this book is coming soon — ' +
        'read the chapters first and tap "Mark chapter read" as you go.</p>';
    /* 词卡区 */
    (b.chapters || []).forEach(function (c, ci) {
      if (!(c.vocab || []).length) return;
      html += '<h3>' + esc(c.title) + ' · Word cards</h3><div class="rd-grid rd-vocab">';
      c.vocab.forEach(function (v, vi) {
        html += '<button class="rd-vcard" data-rd-flip="' + ci + '-' + vi + '" title="Tap to flip">' +
          '<span class="rd-w">' + esc(v.word) + '</span>' +
          '<span class="rd-m" hidden>' + esc(v.meaning_en) + (v.zh ? '<br>' + esc(v.zh) : '') +
          (v.quote ? '<br><i>"' + esc(v.quote) + '"</i>' : '') + '</span></button>';
      });
      html += '</div>';
    });
    /* Evidence 题（practice 红线：作答→只给 对/错＋evidence 回原文＋自核对话术，不存逐题对错） */
    (b.chapters || []).forEach(function (c, ci) {
      if (!(c.lesson || []).length) return;
      html += '<h3>' + esc(c.title) + ' · Questions</h3>';
      c.lesson.forEach(function (q) {
        html += '<div class="rd-q" data-q="' + esc(q.id) + '" data-ans="' + esc(q.ans) + '">' +
          '<p><b>' + esc(q.stem) + '</b> <span class="muted rd-skill">' + esc(q.skill || '') + '</span></p>';
        Object.keys(q.opts || {}).forEach(function (k) {
          html += '<button class="btn btn-ghost btn-sm rd-opt" data-rd-pick="' + esc(k) + '">' + esc(k) + '. ' + esc(q.opts[k]) + '</button> ';
        });
        html += '<div class="rd-fb" hidden></div></div>';
      });
    });
    html += '</div>';
    return html;
  }

  /* ---------- 事件绑定 ---------- */
  function bind() {
    document.querySelectorAll('[data-rd-go]').forEach(function (el) {
      el.onclick = function () { nav(el.getAttribute('data-rd-go')); };
    });
    document.querySelectorAll('[data-rd-done]').forEach(function (el) {
      el.onclick = function () {
        var h = (location.hash || '').split('/');
        var _i = parseInt(el.getAttribute('data-rd-done'), 10), _b = bookOf(h[2]);
        if (store() && store().readingProgSet) store().readingProgSet(h[2], _i, ((_b && _b.chapters || [])[_i] || {}).id);
        MT.app && MT.app.render && MT.app.render();
      };
    });
    document.querySelectorAll('[data-rd-flip]').forEach(function (el) {
      el.onclick = function () {
        var w = el.querySelector('.rd-w'), m = el.querySelector('.rd-m');
        if (!w || !m) return;
        w.hidden = !w.hidden; m.hidden = !m.hidden;
      };
    });
    document.querySelectorAll('.rd-q .rd-opt').forEach(function (el) {
      el.onclick = function () {
        var q = el.closest('.rd-q'), ok = el.getAttribute('data-rd-pick') === q.getAttribute('data-ans');
        var fb = q.querySelector('.rd-fb');
        /* 判分红线：完成度只记"这题做过"的趋势（readingLessonDoneSet），不存对错、不打分 */
        var qid = q.getAttribute('data-q');
        if (store() && store().readingLessonDoneSet) store().readingLessonDoneSet(qid);
        var bId = (location.hash || '').split('/')[2];
        var b = bookOf(bId), ev = '';
        (b && b.chapters || []).forEach(function (c) { (c.lesson || []).forEach(function (x) { if (x.id === qid) ev = x.evidence || ''; }); });
        fb.hidden = false;
        fb.innerHTML = (ok ? '✓ Yes — that matches.' : '✗ Not this one — check the line from the story, then decide again.') +
          (ev ? '<p class="muted">Prove it in the text: <i>"' + esc(ev) + '"</i></p>' : '') +
          '<p class="muted">You be the judge — school checks the rest.</p>';
      };
    });
  }

  function render(r) {
    var app = document.querySelector('#app');
    if (!app) return;
    var html;
    if (!r.a) html = vHome();
    else if (r.b === 'lesson') html = vLesson(r.a);
    else html = vReader(r.a);
    app.innerHTML = '<div class="view">' + html + '</div>';
    bind();
  }

  window.MT.reading = { render: render, _v: { home: vHome, reader: vReader, lesson: vLesson } };
})();
