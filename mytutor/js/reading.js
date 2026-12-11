/* reading.js — MT-READING-02 课外阅读模块（DEV 11-30）：书架 #/reading ／ 阅读器 #/reading/<bookId> ／ 精读课 #/reading/<bookId>/lesson
 * 三页全走 .rd- 命名空间类名（零新全局选择器）；布局类规则 100% 关进 style.css 的 min-width:1000 护栏，
 *   480 竖屏只落块流默认 → 现有页面零像素回归。
 * 判分红线沿用 practice 定版：自核对（"You be the judge"）＋evidence 回原文，进度只记完成度趋势不记逐题对错。
 * mock 披露红线沿用 MAP：book.source==='mock' 一律挂 Sample 标签（家长 11-22/11-27 对齐）。
 * MT-READ-UI-1202（DEV 12-02·家长亲见 P1）：①hash 为阅读器视图权威（目录/Next 真跳章），已读可一键取消
 *   （store.readingProgUnset 纯加、p.ch 不回退）；②长章内 Prev/Next 翻页（页码＝视图内瞬态，不进 store、
 *   换章回章首、刷新不要求保留页位）；③按钮三态一致：到界禁用＋title 英文理由，死按钮清零。
 * MT-READ-1210B（DEV 12-11·Chief 裁 catalog-only）：书目卡墙——12 本在版权商业书只做卡＋精读引导
 *   （无正文、无章节、不进 reader）；#/reading/card/<id> 卡面＝分级方法论＋自编 2 问＋已读标记
 *   （进度复用 readingProg，done 键 'CAT'）；卡墙走独立路由 #/reading/booklist（书架只挂入口钮——
 *   .rd-cover 面＝在架书目，QA-COVER-01 契约不破），既有书格零改动。 */
(function () {
  "use strict";
  window.MT = window.MT || {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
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
  /* ---------- MT-READING-08-DEPLOY-1202 精读包合并（词卡/精读题/找证据 → reading-1.0 章面） ----------
   * 源＝banks-reading-pack-internal.js（双章 pack JSON 原样嵌入，针在件内），只并内网件（purchased 面）；
   * 字段映射（Researcher README 口径）：vocab card {word,meaning_en,why_en}→{word,meaning_en,quote:why_en}；
   * lesson question {q,options:[{k,text}],answer,explain_en}→{id,stem,opts:{k:text},ans,evidence,explain_en}；
   * evidence {src,proof_en} 按章内题序 1:1 前置配对（每章 5 题×2 条，双章件不变量）落在前 2 题的原文回证面。
   * 幂等：已合并（vocab 非空）即跳过；merge 只在内存，不落 store。 */
  function mergePack() {
    var ib = window.MT.READING_BANK_INTERNAL;
    var pk = window.MT.READING_PACK_INTERNAL;
    if (!ib || !pk || !(pk.books || []).length) return;
    var byId = {};
    pk.books.forEach(function (p) { byId[p.id] = p; });
    (ib.books || []).forEach(function (b) {
      var p = byId[b.id];
      if (!p) return;
      (b.chapters || []).forEach(function (c, ci) {
        if ((c.vocab || []).length || (c.lesson || []).length) return;   /* 幂等：已有课程不覆盖 */
        var vrow = null, lrow = null;
        (p.vocab || []).forEach(function (r) { if (r.src === c.id) vrow = r; });
        (p.lesson || []).forEach(function (r) { if (r.src === c.id) lrow = r; });
        var evs = [];
        (p.evidence || []).forEach(function (r) { if (r.src === c.id) evs.push(r); });
        c.vocab = ((vrow && vrow.cards) || []).map(function (k) {
          return { word: k.word, meaning_en: k.meaning_en, quote: k.why_en };
        });
        c.lesson = ((lrow && lrow.questions) || []).map(function (q, qi) {
          var opts = {};
          (q.options || []).forEach(function (o) { opts[o.k] = o.text; });
          return { id: b.id + '-' + c.id + '-q' + (qi + 1), stem: q.q, opts: opts, ans: q.answer,
                   skill: (lrow && lrow.group_title) || '', evidence: (evs[qi] || {}).proof_en || '',
                   explain_en: q.explain_en || '' };
        });
      });
    });
  }
  function prog(bookId) { var g = store() && store().readingProgGet; return (g && g()) || {}; }
  function rpHas(p, i, chId) { var h = store() && store().readingProgHas; return h ? h(p, i, chId) : !!(p && p.done && p.done['C' + i]); }
  function nav(hash) { location.hash = hash; }

  /* ---------- MT-READ-1210B catalog-only 书目卡（数据在 banks-reading.js CATALOG；零正文零章节） ---------- */
  function catData() { return bank0().catalog || {}; }
  function catalogBook(id) { var cs = catData().books || []; for (var i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i]; return null; }
  function catMarked(bid) { var p = prog(bid)[bid]; return !!(p && p.done && p.done.CAT); }

  /* ---------- MT-READ-UI-1202② 章内翻页（视图内瞬态：module map，不进 store；换章由跳章处清零） ---------- */
  var rdPages = {};
  var PAGE_CHARS = 1600;
  function pagePlan(paras) {
    var pages = [], cur = [], n = 0;
    (paras || []).forEach(function (t) {
      cur.push(t); n += String(t).length + 1;
      if (n >= PAGE_CHARS && cur.length >= 6) { pages.push(cur); cur = []; n = 0; }
    });
    if (cur.length) pages.push(cur);
    if (!pages.length) pages = [[]];
    return pages;
  }

  /* ---------- ① 书架页（横屏 2 列封面网格；竖屏单列块流） ---------- */
  function vHome() {
    var bs = visibleBooks();   /* MT-READING-07：书架走购买面闸门 */
    var html = '<div class="card"><h2>📚 Reading Corner</h2>' +
      '<p class="muted">Pick a book. Read a chapter, then do the close-reading lesson.</p>';
    if (!bs.length) { html += '<p class="muted">No books yet — the librarian is filling the shelf.</p>' + catalogEntry() + '</div>'; return html; }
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
    html += '</div>' + catalogEntry();
    return html + '</div>';
  }

  /* ---------- MT-READ-1210B 书目卡墙独立路由 #/reading/booklist（QA-COVER-01 契约：.rd-cover 面＝在架
   * 书目，catalog 卡不占书架面——卡墙走独立视图，书架只挂入口钮；卡片本体沿用 .rd-cover 视觉） ---------- */
  function catalogEntry() {
    var cbs = catData().books || [];
    if (!cbs.length) return '';
    return '<div class="row" style="margin-top:16px"><button class="btn btn-ghost grow" data-rd-go="#/reading/booklist">📖 Booklist · ' + cbs.length + ' books picked for close reading →</button></div>';
  }
  function vBooklist() {
    var cat = catData(), cbs = cat.books || [];
    var html = '<div class="card"><a class="crumb" href="#/reading">← Reading Corner</a>' +
      '<h2>📖 Booklist</h2>' +
      '<p class="muted">Books picked for close reading. Tap a card to see how to read it and the questions to talk about. These are catalog cards — the books themselves are not on this app.</p>';
    if (!cbs.length) { html += '<p class="muted">No books yet.</p></div>'; return html; }
    var order = [];
    cbs.forEach(function (b) { if (order.indexOf(b.level) < 0) order.push(b.level); });
    order.forEach(function (lv) {
      html += '<h3>Tier ' + esc(lv) + '</h3><div class="rd-grid">';
      cbs.forEach(function (b) {
        if (b.level !== lv) return;
        html += '<button class="rd-cover" data-rd-go="#/reading/card/' + esc(b.id) + '">' +
          '<span class="rd-cover-art" style="background:' + esc((b.cover && b.cover.bg) || '#888') + '">' + esc((b.cover && b.cover.emoji) || '📖') + '</span>' +
          '<span class="rd-cover-t">' + esc(b.title) + '</span>' +
          '<span class="rd-cover-m">' + esc(b.author) + ' · ' + (b.lexile ? b.lexile + 'L' : '—') + '</span>' +
          '<span class="rd-cover-p muted">' + (catMarked(b.id) ? '✓ read' : 'tap for questions') + '</span>' +
          '</button>';
      });
      html += '</div>';
    });
    html += '</div>';
    return html;
  }

  /* ---------- MT-READ-1210B 卡面详情（分级方法论＋习惯＋该书自编 2 问；无正文无判分） ---------- */
  function vCard(bookId) {
    var cat = catData(), b = catalogBook(bookId);
    if (!b) { nav('#/reading'); return ''; }
    var lv = (cat.levels || {})[b.level] || {};
    var marked = catMarked(b.id);
    var html = '<div class="card"><a class="crumb" href="#/reading">← Reading Corner</a>' +
      '<h2>' + esc((b.cover && b.cover.emoji) || '📖') + ' ' + esc(b.title) + '</h2>' +
      '<p class="muted">' + esc(b.author) + ' · ' + (b.lexile ? b.lexile + 'L' : '—') +
      (b.lexile_label ? ' · level source: ' + esc(b.lexile_label) : '') +
      ' · Tier ' + esc(b.level) + ' · License: <b>' + esc(b.license) + '</b></p>';
    if (b.fit_note) html += '<p class="muted rd-note">For parents: ' + esc(b.fit_note) + '</p>';
    if (cat.disclosure) html += '<p class="muted rd-note">' + esc(cat.disclosure) + '</p>';
    if ((lv.focus || []).length) {
      html += '<h3>How to read a ' + esc(b.level) + ' book</h3>' +
        '<p><b>' + esc(lv.title || '') + '</b></p>' +
        '<p>Practice path: <b>' + esc(lv.practice || '') + '</b></p>' +
        (lv.note ? '<p class="muted">' + esc(lv.note) + '</p>' : '') +
        '<ol>';
      lv.focus.forEach(function (f) { html += '<li>' + esc(f) + '</li>'; });
      html += '</ol>';
    }
    if ((cat.habits || []).length) {
      html += '<h3>Three small habits after every book</h3><ol>';
      cat.habits.forEach(function (h) { html += '<li>' + esc(h) + '</li>'; });
      html += '</ol>';
    }
    html += '<h3>Talk about it</h3><ol>';
    (b.questions || []).forEach(function (q) { html += '<li>' + esc(q) + '</li>'; });
    html += '</ol><p class="muted">There is no answer to memorize — explain your idea and point to the part of the book that helps.</p>';
    html += '<div class="row" style="margin-top:14px">' +
      '<button class="btn ' + (marked ? 'btn-ghost' : 'btn-primary') + ' grow" data-rd-catdone="' + esc(b.id) + '">' +
      (marked ? 'Read ✓ (tap to undo)' : 'Mark as read') + '</button>' +
      '<button class="btn btn-ghost grow" data-rd-go="#/reading">← Back to shelf</button>' +
      '</div></div>';
    return html;
  }

  /* ---------- ② 阅读器（hash 为视图权威：URL 章号＞p.ch 续读；钳位修回；正文 ≥18px；进度进 store） ---------- */
  function vReader(bookId, segB) {
    var b = bookOf(bookId);
    if (!b) { nav('#/reading'); return ''; }
    var chapters = b.chapters || [];
    var p = prog(bookId)[bookId] || { ch: 0, done: {} };
    /* MT-READ-UI-1202①：hash 带章号→章号权威；缺省→p.ch 续读语义（封面进书回最远章）；越界→钳位并把 hash 修回 */
    var idx;
    if (typeof segB === 'string' && /^\d+$/.test(segB)) idx = parseInt(segB, 10);
    else idx = p.ch || 0;
    idx = Math.min(Math.max(0, idx), Math.max(0, chapters.length - 1));
    if (typeof segB === 'string' && /^\d+$/.test(segB) && String(idx) !== segB) nav('#/reading/' + bookId + '/' + idx);
    var ch = chapters[idx] || { title: '', paras: [] };
    var html = '<div class="card">' + '<a class="crumb" href="#/reading">← Reading Corner</a>' +
      '<h2>' + esc(b.title) + (b.source === 'mock' ? ' <span class="rd-badge">Sample</span>' : '') + '</h2>' +
      '<p class="muted">' + esc(b.author) + ' · ' + (b.lexile ? b.lexile + 'L' + (b.lexile_approx ? ' · approx' : '') : '—') +
      (b.license ? ' · License: <b>' + esc(b.license) + '</b>' : '') + (b.provenance ? ' · <span class="muted rd-prov">' + esc(b.provenance) + '</span>' : '') +
      (b.source_url ? ' · <a href="' + esc(b.source_url) + '">' + esc(b.source_url) + '</a>' : '') + '</p>';
    if (b.grade_note) html += '<p class="muted rd-note">' + esc(b.grade_note) + '</p>';
    /* 章节导航（横屏左侧目录进 .rd-layout 网格；竖屏在顶部横排） */
    html += '<div class="rd-layout"><div class="rd-toc">';
    chapters.forEach(function (c, i) {
      html += '<button class="btn btn-sm ' + (i === idx ? 'btn-primary' : 'btn-ghost') + ' rd-toc-b" data-rd-go="#/reading/' + esc(b.id) + '/' + i + '">' +
        (rpHas(p, i, c.id) ? '✓ ' : (i + 1) + '. ') + esc(c.title) + '</button>';
    });
    html += '</div><div class="rd-body">';
    html += '<h3>' + esc(ch.title) + '</h3>';
    /* MT-READ-UI-1202②：长章分页——到顶/到底 disabled（保持可见）＋title 英文理由 */
    var pages = pagePlan(ch.paras);
    var pgKey = bookId + '/' + idx;
    var pg = Math.min(Math.max(0, rdPages[pgKey] || 0), pages.length - 1);
    pages[pg].forEach(function (t) { html += '<p>' + esc(t) + '</p>'; });
    if (pages.length > 1) {
      html += '<div class="row" style="margin-top:10px;align-items:center">' +
        '<button class="btn btn-ghost" data-rd-page="prev"' + (pg === 0 ? ' disabled title="You are at the first page of this chapter"' : '') + '>← Previous</button>' +
        '<span class="muted" style="margin:0 12px">Page ' + (pg + 1) + ' of ' + pages.length + '</span>' +
        '<button class="btn btn-ghost" data-rd-page="next"' + (pg === pages.length - 1 ? ' disabled title="You have reached the last page of this chapter"' : '') + '>Next →</button>' +
        '</div>';
    }
    html += '</div></div>';
    /* 完成本读（可一键取消＝toggle）＋进精读＋下一章（末章禁用而非消失） */
    var doneNow = rpHas(p, idx, chapters[idx] ? chapters[idx].id : null);
    html += '<div class="row" style="margin-top:14px">' +
      '<button class="btn btn-primary grow" data-rd-done="' + idx + '">' + (doneNow ? 'Chapter read ✓ (tap to undo)' : 'Mark chapter read') + '</button>' +
      '<button class="btn btn-ghost grow" data-rd-go="#/reading/' + esc(b.id) + '/lesson">🔍 Close reading</button>' +
      (idx < chapters.length - 1
        ? '<button class="btn btn-ghost grow" data-rd-go="#/reading/' + esc(b.id) + '/' + (idx + 1) + '">Next chapter →</button>'
        : '<button class="btn btn-ghost grow" disabled title="You are on the last chapter">Next chapter →</button>') +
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
      el.onclick = function () {
        var h = el.getAttribute('data-rd-go') || '';
        /* MT-READ-UI-1202②：跳章处把目标章页码清零（换章回章首） */
        var m = /^#\/reading\/([^/]+)\/(\d+)$/.exec(h);
        if (m) rdPages[m[1] + '/' + parseInt(m[2], 10)] = 0;
        nav(h);
      };
    });
    document.querySelectorAll('[data-rd-done]').forEach(function (el) {
      el.onclick = function () {
        var h = (location.hash || '').split('/');
        var _i = parseInt(el.getAttribute('data-rd-done'), 10), _b = bookOf(h[2]);
        var _chId = ((_b && _b.chapters || [])[_i] || {}).id;
        var st = store();
        if (!st) return;
        /* MT-READ-UI-1202①：先把 hash 钉在当前章（防封面续读入口标读后跳章），再 toggle 已读勾 */
        var want = '#/reading/' + h[2] + '/' + _i;
        if ((location.hash || '') !== want) nav(want);
        var pB = ((st.readingProgGet && st.readingProgGet()) || {})[h[2]] || { ch: 0, done: {} };
        if (rpHas(pB, _i, _chId)) { if (st.readingProgUnset) st.readingProgUnset(h[2], _i, _chId); }
        else if (st.readingProgSet) st.readingProgSet(h[2], _i, _chId);
        MT.app && MT.app.render && MT.app.render();
      };
    });
    /* MT-READ-1210B：书目卡"已读"标记（复用 readingProg，done 键 'CAT'；可一键取消） */
    document.querySelectorAll('[data-rd-catdone]').forEach(function (el) {
      el.onclick = function () {
        var bid = el.getAttribute('data-rd-catdone');
        var st = store();
        if (!st) return;
        var pB = ((st.readingProgGet && st.readingProgGet()) || {})[bid] || { ch: 0, done: {} };
        if (pB.done && pB.done.CAT) { if (st.readingProgUnset) st.readingProgUnset(bid, 0, 'CAT'); }
        else if (st.readingProgSet) st.readingProgSet(bid, 0, 'CAT');
        MT.app && MT.app.render && MT.app.render();
      };
    });
    document.querySelectorAll('[data-rd-page]').forEach(function (el) {
      el.onclick = function () {
        if (el.disabled) return;
        var h = (location.hash || '').split('/');
        var key = h[2] + '/' + (parseInt(h[3], 10) || 0);
        rdPages[key] = Math.max(0, (rdPages[key] || 0) + (el.getAttribute('data-rd-page') === 'next' ? 1 : -1));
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
    else if (r.a === 'booklist') html = vBooklist();   /* MT-READ-1210B：卡墙独立路由（书架面留给在架书目，QA-COVER-01 契约） */
    else if (r.a === 'card') html = vCard(r.b);   /* MT-READ-1210B：#/reading/card/<id>；书目卡无章节/课程，子路由一律折回卡面 */
    else if (r.b === 'lesson') html = vLesson(r.a);
    else html = vReader(r.a, r.b);   /* MT-READ-UI-1202①：章号进视图 */
    app.innerHTML = '<div class="view">' + html + '</div>';
    bind();
  }

  /* MT-READING-08-DEPLOY-1202 装载链：pack 件属内网面（名字含 internal＝sync 结构闸①拦入 DIRECT、
   * index.html 静态不引＝闸②），server.py 零触无法多注入一枚 <script>——故由本件运行时动态加载后合并；
   * 仅当内网件已在场（8737 回环注入态）才拉取，公网 Pages 面 READING_BANK_INTERNAL 恒缺＝不发请求。 */
  (function loadPack() {
    if (!window.MT.READING_BANK_INTERNAL || document.querySelector('script[data-rd-pack]')) return;
    if (window.MT.READING_PACK_INTERNAL) { mergePack(); return; }
    var s = document.createElement('script');
    s.src = 'js/banks-reading-pack-internal.js';
    s.setAttribute('data-rd-pack', '1');
    s.onload = function () { mergePack(); MT.app && MT.app.render && MT.app.render(); };
    s.onerror = function () { /* 内网件缺失＝降级：lesson 页维持 coming-soon 占位，不红屏 */ };
    document.head.appendChild(s);
  })();
  window.MT.reading = { render: render, _v: { home: vHome, reader: vReader, lesson: vLesson, card: vCard, booklist: vBooklist }, _mergePack: mergePack };
})();
