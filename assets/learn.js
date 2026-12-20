/* 柯语学习页：渲染 + 搜索 + 复制（数据在 assets/learn-data.js） */
(function () {
  var D = window.KY_LEARN || { topics: [], starters: [], vocab: [], idioms: [] };
  var state = { tab: 'topics', topic: -1, q: '' };
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function hit(zh, ky, q) {
    if (!q) return true;
    return String(zh).toLowerCase().indexOf(q) !== -1 || String(ky).toLowerCase().indexOf(q) !== -1;
  }

  function sentenceCard(zh, ky, cap, li) {
    return '<article class="sentence" data-list="' + li + '" data-i="' + cap.i + '">' +
      (cap.name ? '<div class="count" style="margin-bottom:6px">' + esc(cap.name) + '</div>' : '') +
      '<div class="zh">' + esc(zh) + '</div>' +
      '<div class="ky" dir="rtl" lang="ky">' + esc(ky) + '</div>' +
      '<button class="copy" data-zh="' + esc(zh) + '" data-ky="' + esc(ky) + '">复制</button>' +
      '</article>';
  }

  function renderTopics(q) {
    var topics = D.topics || [];
    var idxs = state.topic < 0 ? topics.map(function (_, i) { return i; }) : [state.topic];
    var cards = [];
    idxs.forEach(function (ti) {
      var t = topics[ti];
      if (!t) return;
      (t.items || []).forEach(function (it, k) {
        if (hit(it[0], it[1], q)) cards.push(sentenceCard(it[0], it[1], { name: state.topic < 0 ? t.name : '', i: ti + '-' + k }, 'topics'));
      });
    });
    $('content').innerHTML = cards.length
      ? '<div class="sentence-list">' + cards.join('') + '</div>'
      : '<p class="empty">没有匹配的内容</p>';
    return cards.length;
  }

  function renderStarters(q) {
    var arr = (D.starters || []).filter(function (it) { return hit(it[0], it[1], q); });
    $('content').innerHTML = arr.length
      ? '<div class="sentence-list">' + arr.map(function (it) { return sentenceCard(it[0], it[1], { i: 0 }, 'starters'); }).join('') + '</div>'
      : '<p class="empty">没有匹配的内容</p>';
    return arr.length;
  }

  function renderVocab(q) {
    var groups = D.vocab || [];
    var html = [], n = 0;
    groups.forEach(function (g) {
      var items = (g.items || []).filter(function (it) { return hit(it[0], it[1], q); });
      if (!items.length) return;
      n += items.length;
      html.push('<article class="vocab-group"><h3>' + esc(g.name) + '</h3>' +
        items.map(function (it) {
          return '<div class="word"><span>' + esc(it[0]) + '</span><span class="ky" dir="rtl" lang="ky">' + esc(it[1]) + '</span></div>';
        }).join('') + '</article>');
    });
    $('content').innerHTML = n ? '<div class="vocab-list">' + html.join('') + '</div>' : '<p class="empty">没有匹配的内容</p>';
    return n;
  }

  function renderIdioms(q) {
    var arr = (D.idioms || []).filter(function (it) { return hit(it[1], it[0], q); });
    $('content').innerHTML = arr.length
      ? '<div class="idiom-list">' + arr.map(function (it) {
          return '<article class="idiom"><div class="ky" dir="rtl" lang="ky">' + esc(it[0]) + '</div><div class="zh">' + esc(it[1]) + '</div>' +
            '<button class="copy" data-zh="' + esc(it[1]) + '" data-ky="' + esc(it[0]) + '">复制</button></article>';
        }).join('') + '</div>'
      : '<p class="empty">没有匹配的内容</p>';
    return arr.length;
  }

  function renderChips() {
    var box = $('chips');
    if (state.tab !== 'topics') { box.innerHTML = ''; return; }
    var topics = D.topics || [];
    var html = ['<button class="chip' + (state.topic < 0 ? ' active' : '') + '" data-topic="-1">全部</button>'];
    topics.forEach(function (t, i) {
      html.push('<button class="chip' + (state.topic === i ? ' active' : '') + '" data-topic="' + i + '">' + esc(t.name) + ' ' + (t.items || []).length + '</button>');
    });
    box.innerHTML = html.join('');
  }

  function render() {
    var q = state.q.trim().toLowerCase();
    renderChips();
    var n = 0;
    if (state.tab === 'topics') n = renderTopics(q);
    else if (state.tab === 'starters') n = renderStarters(q);
    else if (state.tab === 'vocab') n = renderVocab(q);
    else n = renderIdioms(q);
    $('count').textContent = n ? '共 ' + n + ' 条' : '';
  }

  // 标签切换
  document.querySelectorAll('.tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      state.tab = btn.getAttribute('data-tab');
      state.topic = -1;
      render();
    });
  });

  // 话题筛选
  $('chips').addEventListener('click', function (e) {
    var b = e.target.closest('[data-topic]');
    if (!b) return;
    state.topic = parseInt(b.getAttribute('data-topic'), 10);
    render();
  });

  // 搜索
  $('search').addEventListener('input', function () {
    state.q = this.value || '';
    render();
  });

  // 复制（事件委托）
  $('content').addEventListener('click', function (e) {
    var b = e.target.closest('.copy');
    if (!b) return;
    var text = b.getAttribute('data-zh') + '\n' + b.getAttribute('data-ky');
    var done = function () {
      var old = b.textContent;
      b.textContent = '已复制';
      setTimeout(function () { b.textContent = old; }, 1200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { b.textContent = '复制失败'; }
      document.body.removeChild(ta);
    }
  });

  render();
})();
