/* ==========================================================================
   WILDCUT — listing engine
   Powers shop, category, drop, strain, type and search pages.
   Query: ?c= ?type= ?strain= ?effect= ?drop= ?tag= ?q= ?sale= ?sort=
   A page can lock a facet with data-lock="category:@c".
   ========================================================================== */
(function () {
  'use strict';
  var WC = window.WC; if (!WC) return;
  var $ = WC.util.$, $$ = WC.util.$$, esc = WC.util.esc, money = WC.util.money;
  var grid = $('[data-shop-grid]'); if (!grid) return;

  var PAGE = parseInt(grid.getAttribute('data-page-size'), 10) || 12;
  var shown = PAGE;
  var qs = new URLSearchParams(location.search);

  var state = {
    categories: qs.get('c')      ? [qs.get('c')] : [],
    types:      qs.get('type')   ? [qs.get('type')] : [],
    effects:    qs.get('effect') ? [qs.get('effect')] : [],
    tags:       qs.get('tag')    ? [qs.get('tag')] : [],
    strain:     qs.get('strain') || '',
    drop:       qs.get('drop')   || '',
    query:      qs.get('q')      || '',
    saleOnly:   qs.get('sale') === '1',
    liveOnly:   true,          // hide sold-out by default
    maxPrice:   200,
    sort:       qs.get('sort') || 'relevance'
  };

  var lock = grid.getAttribute('data-lock');
  if (lock) {
    var parts = lock.split(':'), v = parts[1] || '';
    if (v.charAt(0) === '@') v = qs.get(v.slice(1)) || '';
    if (parts[0] === 'category' && v) state.categories = [v];
    if (parts[0] === 'strain'   && v) state.strain = v;
    if (parts[0] === 'type'     && v) state.types = [v];
    if (parts[0] === 'drop'     && v) state.drop = v;
    if (parts[0] === 'sale')          state.saleOnly = true;
  }

  function matches(p) {
    if (state.categories.length && state.categories.indexOf(p.category) === -1) return false;
    if (state.types.length && state.types.indexOf(p.type) === -1) return false;
    if (state.strain && p.strain !== state.strain) return false;
    if (state.drop && p.drop !== state.drop) return false;
    if (state.tags.length && !state.tags.some(function (t) { return (p.tags || []).indexOf(t) > -1; })) return false;
    if (state.saleOnly && !p.was) return false;
    if (p.price > state.maxPrice) return false;
    if (state.effects.length) {
      var s = WC.find.strain(p.strain);
      if (!s || !state.effects.some(function (e) { return (s.effects || []).indexOf(e) > -1; })) return false;
    }
    if (state.liveOnly && WC.session && !WC.session.available(p)) return false;
    if (state.query) {
      var st = WC.find.strain(p.strain);
      var hay = [p.name, p.size, p.category, p.type, (p.tags || []).join(' '), st ? st.name : '']
        .join(' ').toLowerCase();
      if (hay.indexOf(state.query.toLowerCase()) === -1) return false;
    }
    return true;
  }

  function sorted(l) {
    l = l.slice();
    switch (state.sort) {
      case 'price-low':  return l.sort(function (a, b) { return a.price - b.price; });
      case 'price-high': return l.sort(function (a, b) { return b.price - a.price; });
      case 'rating':     return l.sort(function (a, b) { return b.rating - a.rating; });
      case 'thc':        return l.sort(function (a, b) { return b.thc - a.thc; });
      case 'popular':    return l.sort(function (a, b) { return b.reviews - a.reviews; });
      default:           return l;
    }
  }

  function chips() {
    var out = [];
    if (!lock) {
      state.categories.forEach(function (c) {
        var m = WC.find.category(c);
        out.push({ label: m ? m.name : c, clear: function () { state.categories = []; } });
      });
      state.types.forEach(function (t) {
        var m = WC.find.type(t);
        out.push({ label: m ? m.name : t, clear: function () { state.types = state.types.filter(function (x) { return x !== t; }); } });
      });
      if (state.strain) { var s = WC.find.strain(state.strain);
        out.push({ label: s ? s.name : state.strain, clear: function () { state.strain = ''; } }); }
      if (state.drop) out.push({ label: 'Drop ' + state.drop, clear: function () { state.drop = ''; } });
      if (state.saleOnly) out.push({ label: 'On offer', clear: function () { state.saleOnly = false; } });
    }
    state.effects.forEach(function (e) {
      var m = WC.find.effect(e);
      out.push({ label: m ? m.name : e, clear: function () { state.effects = state.effects.filter(function (x) { return x !== e; }); } });
    });
    state.tags.forEach(function (t) {
      out.push({ label: t, clear: function () { state.tags = state.tags.filter(function (x) { return x !== t; }); } });
    });
    if (state.maxPrice < 200) out.push({ label: 'Under ' + money(state.maxPrice), clear: function () { state.maxPrice = 200; } });
    if (!state.liveOnly) out.push({ label: 'Including sold out', clear: function () { state.liveOnly = true; } });
    return out;
  }

  function render() {
    var all = sorted((WC.products || []).filter(matches));
    var page = all.slice(0, shown);

    grid.innerHTML = page.length ? page.map(WC.ui.card).join('')
      : '<div class="col-span-full text-center py-24">' +
          '<p class="font-display text-4xl text-bone mb-3">NOTHING HERE</p>' +
          '<p class="text-sm text-ash mb-8 max-w-sm mx-auto">Either the filters are too tight or that drop is gone. Both happen.</p>' +
          '<button type="button" data-clear-all class="inline-flex h-12 px-7 items-center rounded-full bg-acid text-void text-sm font-bold">Clear filters</button></div>';

    $$('[data-result-count]').forEach(function (e) {
      e.textContent = all.length + (all.length === 1 ? ' cut' : ' cuts');
    });

    var more = $('[data-load-more]');
    if (more) {
      more.classList.toggle('hidden', shown >= all.length);
      more.textContent = 'Show ' + Math.min(PAGE, all.length - shown) + ' more';
    }

    var host = $('[data-chips]');
    if (host) {
      var list = chips();
      host.innerHTML = list.map(function (c, i) {
        return '<button type="button" data-chip="' + i + '" class="inline-flex items-center gap-2 h-9 pl-4 pr-3 rounded-full border border-edge text-[13px] font-bold text-bone hover:border-ember transition">' +
          esc(c.label) + '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>';
      }).join('') + (list.length > 1
        ? '<button type="button" data-clear-all class="h-9 px-3 text-[13px] font-bold text-ember hover:underline">Clear all</button>' : '');
      host.parentElement.classList.toggle('hidden', list.length === 0);
      $$('[data-chip]', host).forEach(function (b) {
        b.addEventListener('click', function () { list[+b.getAttribute('data-chip')].clear(); shown = PAGE; render(); });
      });
    }
    WC.wish.render();
    if (WC.reveal) WC.reveal();
  }

  /* The filter checkboxes are built by the page after wc:ready, which is
     later than this module runs. Binding to each element here would attach to
     nothing, so listen on the document instead and read the boxes on demand. */
  var KEYS = { category: 'categories', type: 'types', effect: 'effects' };
  document.addEventListener('change', function (e) {
    var cb = e.target.closest && e.target.closest('[data-filter]');
    if (!cb) return;
    var kind = cb.getAttribute('data-filter');
    var key = KEYS[kind];
    if (!key) return;
    state[key] = $$('[data-filter="' + kind + '"]').filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
    shown = PAGE; render();
  });

  /* Reflect any facet that arrived in the query string once the boxes exist. */
  document.addEventListener('wc:ready', function () {
    Object.keys(KEYS).forEach(function (kind) {
      $$('[data-filter="' + kind + '"]').forEach(function (cb) {
        cb.checked = state[KEYS[kind]].indexOf(cb.value) > -1;
      });
    });
  });

  var price = $('[data-filter-price]');
  if (price) price.addEventListener('input', function () {
    state.maxPrice = +price.value;
    var o = $('[data-price-out]'); if (o) o.textContent = 'Up to ' + money(state.maxPrice);
    shown = PAGE; render();
  });

  var liveBox = $('[data-filter-live]');
  if (liveBox) {
    liveBox.checked = state.liveOnly;
    liveBox.addEventListener('change', function () { state.liveOnly = liveBox.checked; shown = PAGE; render(); });
  }

  var sort = $('[data-sort]');
  if (sort) { sort.value = state.sort; sort.addEventListener('change', function () { state.sort = sort.value; render(); }); }

  var more = $('[data-load-more]');
  if (more) more.addEventListener('click', function () { shown += PAGE; render(); });

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-clear-all]')) {
      if (!lock) { state.categories = []; state.strain = ''; state.drop = ''; state.saleOnly = false; }
      state.types = []; state.effects = []; state.tags = []; state.maxPrice = 200; state.liveOnly = true;
      $$('[data-filter]').forEach(function (x) { if (x.type === 'checkbox') x.checked = false; });
      if (price) price.value = 200;
      if (liveBox) liveBox.checked = true;
      shown = PAGE; render();
    }
    if (e.target.closest('[data-filter-toggle]')) {
      var p = $('[data-filter-panel]');
      p.classList.toggle('hidden');
      document.body.style.overflow = p.classList.contains('hidden') ? '' : 'hidden';
    }
  });

  if (state.query) $$('[data-q-echo]').forEach(function (e) { e.textContent = state.query; });
  render();
})();
