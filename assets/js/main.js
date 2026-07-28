/* ==========================================================================
   WILDCUT — shared behaviour
   Cart, wishlist, the product card, grids, the nav takeover, reveals,
   age gate, toasts. Loads last. Pages opt in via data-* hooks.
   ========================================================================== */

(function () {
  'use strict';
  var WC = (window.WC = window.WC || {});

  var CART_KEY = 'wc_cart_v1';
  var WISH_KEY = 'wc_wish_v1';
  var AGE_KEY  = 'wc_age_ok_v1';
  var FREE_AT  = 150;

  function $(s, r)  { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  function money(n) { return (WC.currency || '$') + Number(n).toFixed(2).replace(/\.00$/, ''); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function param(n) { return new URLSearchParams(location.search).get(n) || ''; }
  function discount(p) { return p && p.was && p.was > p.price ? Math.round((1 - p.price / p.was) * 100) : 0; }

  WC.util  = { $: $, $$: $$, money: money, esc: esc, param: param, store: store };
  WC.price = { discount: discount };

  WC.find = {
    product:  function (s) { return (WC.products  || []).filter(function (p) { return p.slug === s || p.id === s; })[0] || null; },
    category: function (s) { return (WC.categories|| []).filter(function (c) { return c.slug === s; })[0] || null; },
    strain:   function (s) { return (WC.strains   || []).filter(function (x) { return x.slug === s; })[0] || null; },
    type:     function (s) { return (WC.weedTypes || []).filter(function (t) { return t.slug === s; })[0] || null; },
    effect:   function (s) { return (WC.effects   || []).filter(function (e) { return e.slug === s; })[0] || null; },
    post:     function (s) { return (WC.posts     || []).filter(function (p) { return p.slug === s; })[0] || null; }
  };

  function isMg(cat) { return ['edibles'].indexOf(cat) > -1; }
  WC.potency = function (p) {
    if (!p.thc && !p.cbd) return '';
    var u = isMg(p.category) ? 'mg' : '%';
    return p.thc ? p.thc + u + ' THC' : p.cbd + u + ' CBD';
  };

  /* ========================================================= toasts ===== */
  function toast(msg, kind) {
    var host = $('[data-toasts]');
    if (!host) {
      host = document.createElement('div');
      host.setAttribute('data-toasts', '');
      host.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] flex flex-col items-center gap-2 pointer-events-none';
      document.body.appendChild(host);
    }
    var el = document.createElement('div');
    el.className = 'toast translate-y-3 opacity-0 px-5 py-3 rounded-full text-[13px] font-bold shadow-lift ' +
      (kind === 'warn' ? 'bg-ember text-bone' : 'bg-acid text-void');
    el.textContent = msg;
    host.appendChild(el);
    requestAnimationFrame(function () { el.classList.remove('translate-y-3', 'opacity-0'); });
    setTimeout(function () {
      el.classList.add('translate-y-3', 'opacity-0');
      setTimeout(function () { el.remove(); }, 320);
    }, 2400);
  }
  WC.toast = toast;

  /* =========================================================== cart ===== */
  var Cart = {
    items: function () { return store.get(CART_KEY, []); },
    save: function (i) { store.set(CART_KEY, i); Cart.render(); document.dispatchEvent(new CustomEvent('wc:cart-change')); },

    add: function (slug, qty) {
      var p = WC.find.product(slug);
      if (!p) return;
      /* Sold out is sold out — a small-batch brand that lets you bag a dead
         SKU is just going to email you an apology later. */
      if (WC.session && !WC.session.available(p)) { toast('Sold out', 'warn'); return; }
      var items = Cart.items();
      var line = items.filter(function (i) { return i.slug === slug; })[0];
      if (line) line.qty += (qty || 1); else items.push({ slug: slug, qty: qty || 1 });
      Cart.save(items);
      toast(p.name + ' added');
      WC.panel.open('cart');
    },

    setQty: function (slug, qty) {
      Cart.save(Cart.items().map(function (i) {
        return i.slug === slug ? { slug: slug, qty: Math.max(0, qty) } : i;
      }).filter(function (i) { return i.qty > 0; }));
    },
    remove: function (s) { Cart.save(Cart.items().filter(function (i) { return i.slug !== s; })); toast('Removed'); },
    clear: function () { Cart.save([]); },
    count: function () { return Cart.items().reduce(function (n, i) { return n + i.qty; }, 0); },
    lines: function () {
      return Cart.items().map(function (i) {
        var p = WC.find.product(i.slug);
        return p ? { p: p, qty: i.qty, total: p.price * i.qty } : null;
      }).filter(Boolean);
    },
    totals: function () {
      var sub = Cart.lines().reduce(function (n, l) { return n + l.total; }, 0);
      var ship = sub === 0 ? 0 : (sub >= FREE_AT ? 0 : 12);
      return { count: Cart.count(), subtotal: sub, ship: ship, total: sub + ship,
               free: FREE_AT, gap: Math.max(0, FREE_AT - sub) };
    },

    render: function () {
      var t = Cart.totals();
      $$('[data-cart-count]').forEach(function (e) { e.textContent = t.count; e.classList.toggle('hidden', t.count === 0); });
      $$('[data-cart-empty]').forEach(function (e) { e.classList.toggle('hidden', t.count > 0); });
      $$('[data-cart-filled]').forEach(function (e) { e.classList.toggle('hidden', t.count === 0); });

      $$('[data-cart-lines]').forEach(function (host) {
        host.innerHTML = Cart.lines().map(function (l) {
          return '<div class="flex gap-4 py-5 border-b border-edge last:border-0">' +
            '<a href="product.html?p=' + l.p.slug + '" class="w-20 h-20 rounded-lg bg-bone grid place-items-center shrink-0 overflow-hidden">' +
              '<span class="w-full h-full grid place-items-center shot"><img src="' + l.p.img + '" alt="" class="w-[80%] h-[80%] object-contain"></span></a>' +
            '<div class="min-w-0 flex-1">' +
              '<a href="product.html?p=' + l.p.slug + '" class="block text-[14px] font-bold text-bone leading-snug hover:text-acid transition">' + esc(l.p.name) + '</a>' +
              '<p class="text-2xs text-ash mt-0.5">' + esc(l.p.size) + (WC.potency(l.p) ? ' &middot; ' + esc(WC.potency(l.p)) : '') + '</p>' +
              '<div class="flex items-center gap-3 mt-3">' +
                '<div class="flex items-center rounded-full border border-edge">' +
                  '<button type="button" data-qty-down="' + l.p.slug + '" aria-label="One fewer" class="w-8 h-8 grid place-items-center text-ash hover:text-acid">&minus;</button>' +
                  '<span class="w-7 text-center text-[13px] font-bold text-bone tabular-nums">' + l.qty + '</span>' +
                  '<button type="button" data-qty-up="' + l.p.slug + '" aria-label="One more" class="w-8 h-8 grid place-items-center text-ash hover:text-acid">+</button></div>' +
                '<button type="button" data-remove="' + l.p.slug + '" class="text-2xs text-ash hover:text-ember transition">Remove</button>' +
              '</div></div>' +
            '<span class="text-[14px] font-bold text-bone tabular-nums shrink-0">' + money(l.total) + '</span></div>';
        }).join('');
      });

      $$('[data-cart-subtotal]').forEach(function (e) { e.textContent = money(t.subtotal); });
      $$('[data-cart-total]').forEach(function (e)    { e.textContent = money(t.total); });
      $$('[data-cart-ship]').forEach(function (e)     { e.textContent = t.ship === 0 ? 'Free' : money(t.ship); });
      $$('[data-free-bar], [data-free-msg]').forEach(function () {});
      $$('[data-free-fill]').forEach(function (e) { e.style.width = Math.min(100, (t.subtotal / t.free) * 100) + '%'; });
      $$('[data-free-msg]').forEach(function (e) {
        e.innerHTML = t.gap > 0
          ? 'Add <b class="text-acid">' + money(t.gap) + '</b> for free shipping'
          : '<b class="text-acid">Free shipping unlocked</b>';
      });
    }
  };
  WC.cart = Cart;

  /* ======================================================== wishlist ==== */
  var Wish = {
    items: function () { return store.get(WISH_KEY, []); },
    has: function (s) { return Wish.items().indexOf(s) > -1; },
    toggle: function (s) {
      var it = Wish.items(), i = it.indexOf(s);
      if (i > -1) { it.splice(i, 1); toast('Removed from saved'); } else { it.push(s); toast('Saved'); }
      store.set(WISH_KEY, it); Wish.render();
      document.dispatchEvent(new CustomEvent('wc:wish-change'));
    },
    render: function () {
      var n = Wish.items().length;
      $$('[data-wish-count]').forEach(function (e) { e.textContent = n; e.classList.toggle('hidden', n === 0); });
      $$('[data-wish]').forEach(function (b) {
        var on = Wish.has(b.getAttribute('data-wish'));
        b.setAttribute('aria-pressed', on);
        b.classList.toggle('text-acid', on);
        b.classList.toggle('text-ash', !on);
        var svg = b.querySelector('svg');
        if (svg) svg.setAttribute('fill', on ? 'currentColor' : 'none');
      });
    }
  };
  WC.wish = Wish;

  function stars(r) {
    var out = '';
    for (var i = 1; i <= 5; i++) {
      out += '<svg width="12" height="12" viewBox="0 0 24 24" fill="' +
        (i <= Math.round(r) ? '#A8FF3E' : '#2A332B') +
        '"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1z"/></svg>';
    }
    return out;
  }

  /* ==================================================== product card ==== */
  function card(p) {
    var ty  = WC.find.type(p.type);
    var off = discount(p);
    var saved = Wish.has(p.slug);
    var live  = !WC.session || WC.session.available(p);
    var low   = p.stock === 'low' && live;

    /* A drop-based brand card leads with scarcity, not with a discount. The
       media well stays light because the shots are cut out on white. */
    return '' +
    '<article class="group relative flex flex-col' + (live ? '' : ' opacity-50') + '">' +
      '<div class="relative rounded-xl bg-bone aspect-[4/5] grid place-items-center overflow-hidden">' +
        '<div class="absolute top-3 left-3 z-10 flex flex-col items-start gap-1.5">' +
          (!live ? '<span class="px-2.5 py-1 rounded-full bg-void text-bone text-[10px] font-bold tracking-wide">SOLD OUT</span>'
                 : low ? '<span class="px-2.5 py-1 rounded-full bg-ember text-bone text-[10px] font-bold tracking-wide">LOW STOCK</span>'
                 : off ? '<span class="px-2.5 py-1 rounded-full bg-ember text-bone text-[10px] font-bold tracking-wide">-' + off + '%</span>'
                 : p.badge ? '<span class="px-2.5 py-1 rounded-full bg-void text-acid text-[10px] font-bold tracking-wide">' + esc(p.badge).toUpperCase() + '</span>' : '') +
        '</div>' +
        '<button type="button" data-wish="' + p.slug + '" aria-pressed="' + saved + '" aria-label="Save ' + esc(p.name) + '" ' +
          'class="absolute top-2.5 right-2.5 z-10 w-9 h-9 grid place-items-center rounded-full bg-void/10 backdrop-blur ' +
          (saved ? 'text-acid' : 'text-void/40') + ' hover:text-ember transition">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="' + (saved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8z"/></svg></button>' +
        '<a href="product.html?p=' + p.slug + '" class="block w-full h-full grid place-items-center shot">' +
          '<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy" class="w-[76%] h-[76%] object-contain transition-transform duration-700 ease-out group-hover:scale-105"></a>' +
        '<span class="absolute bottom-3 left-3 z-10 font-mono text-[10px] tracking-wider text-void/50">DROP ' + p.drop + '</span>' +
      '</div>' +

      '<div class="flex flex-col flex-1 pt-4">' +
        '<div class="flex items-baseline justify-between gap-3">' +
          '<a href="product.html?p=' + p.slug + '" class="font-display text-[19px] leading-none text-bone hover:text-acid transition">' + esc(p.name).toUpperCase() + '</a>' +
          '<span class="font-display text-[19px] leading-none text-acid tabular-nums shrink-0">' + money(p.price) + '</span>' +
        '</div>' +
        '<div class="flex items-center gap-2 mt-2.5 text-2xs text-ash">' +
          '<span>' + esc(p.size) + '</span>' +
          (WC.potency(p) ? '<span class="text-edge">|</span><span>' + esc(WC.potency(p)) + '</span>' : '') +
          (ty && p.thc ? '<span class="text-edge">|</span><span style="color:' + ty.hex + '">' + ty.name + '</span>' : '') +
        '</div>' +
        '<div class="flex items-center gap-1.5 mt-2">' + stars(p.rating) +
          '<span class="text-2xs text-ash">(' + p.reviews + ')</span>' +
          (p.was ? '<span class="ml-auto text-2xs text-ash line-through tabular-nums">' + money(p.was) + '</span>' : '') +
        '</div>' +
        (live
          ? '<button type="button" data-add="' + p.slug + '" class="w-full h-11 mt-4 rounded-full border border-edge text-bone text-[13px] font-bold hover:bg-acid hover:text-void hover:border-acid transition">Add to bag</button>'
          : '<span class="w-full h-11 mt-4 rounded-full border border-edge text-ash text-[13px] font-bold grid place-items-center">Sold out</span>') +
      '</div>' +
    '</article>';
  }
  WC.ui = { card: card, stars: stars };

  /* ================================================ declarative grids === */
  function renderGrids() {
    $$('[data-grid]').forEach(function (host) {
      var spec  = host.getAttribute('data-grid') || '';
      var limit = parseInt(host.getAttribute('data-limit'), 10) || 8;
      var skip  = host.getAttribute('data-exclude');
      var all   = host.hasAttribute('data-include-soldout');
      var list  = (WC.products || []).slice();

      if (spec === 'deals')          list = list.filter(function (p) { return !!p.was; });
      else if (spec === 'featured')  list = list.filter(function (p) { return !!p.badge; });
      else if (spec === 'popular')   list = list.sort(function (a, b) { return b.reviews - a.reviews; });
      else if (spec === 'top-rated') list = list.sort(function (a, b) { return b.rating - a.rating; });
      else if (spec === 'low')       list = list.filter(function (p) { return p.stock === 'low'; });
      else if (spec.indexOf('category:') === 0) list = list.filter(function (p) { return p.category === spec.slice(9); });
      else if (spec.indexOf('strain:') === 0)   list = list.filter(function (p) { return p.strain === spec.slice(7); });
      else if (spec.indexOf('type:') === 0)     list = list.filter(function (p) { return p.type === spec.slice(5); });
      else if (spec.indexOf('drop:') === 0)     list = list.filter(function (p) { return p.drop === spec.slice(5); });
      else if (spec.indexOf('effect:') === 0) {
        var eff = spec.slice(7);
        list = list.filter(function (p) {
          var s = WC.find.strain(p.strain); return s && (s.effects || []).indexOf(eff) > -1;
        });
      }
      if (skip) list = list.filter(function (p) { return p.slug !== skip; });
      if (!all && WC.session) list = WC.session.inStock(list);
      host.innerHTML = list.slice(0, limit).map(card).join('');
    });
    Wish.render();
    scanReveal();
  }
  WC.ui.renderGrids = renderGrids;

  /* ======================================================== panels ====== */
  function openPanel(n) {
    var el = $('[data-panel="' + n + '"]'); if (!el) return;
    el.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { el.classList.add('is-open'); });
  }
  function closePanel(n) {
    var el = $('[data-panel="' + n + '"]'); if (!el) return;
    el.classList.remove('is-open'); document.body.style.overflow = '';
    setTimeout(function () { el.hidden = true; }, 320);
  }
  WC.panel = { open: openPanel, close: closePanel };

  /* ================================================== nav takeover ====== */
  function initNav() {
    var panel = $('[data-nav-panel]');
    if (!panel) return;
    function open() {
      panel.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { panel.classList.add('is-open', 'opacity-100'); });
      $$('[data-nav-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
      var first = panel.querySelector('a');
      if (first) setTimeout(function () { first.focus(); }, 420);
    }
    function close() {
      panel.classList.remove('is-open', 'opacity-100');
      document.body.style.overflow = '';
      setTimeout(function () { panel.hidden = true; }, 400);
      $$('[data-nav-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    }
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-nav-open]'))  { e.preventDefault(); open(); }
      if (e.target.closest('[data-nav-close]')) { e.preventDefault(); close(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) close();
    });
  }

  /* ========================================================= reveal =====
     Anything rendered after boot — grids, rails, page-specific sections —
     carries .reveal too, so this has to be re-runnable. Elements are marked
     once observed; without that flag a second pass would re-observe the same
     nodes and the animation would never settle. */
  var revealIO = null;
  function scanReveal() {
    var els = $$('.reveal').filter(function (e) { return !e.hasAttribute('data-observed'); });
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('is-in'); }); return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    }
    els.forEach(function (e) { e.setAttribute('data-observed', ''); revealIO.observe(e); });

    /* Anything already on screen is shown on the next frame rather than
       waiting on the observer. Content that starts at opacity 0 must never
       depend on an animation callback firing — if it does not, the section is
       invisible forever, which is a far worse failure than no animation. */
    requestAnimationFrame(function () {
      els.forEach(function (e) {
        var r = e.getBoundingClientRect();
        if (r.top < (window.innerHeight || 0) && r.bottom > 0) {
          e.classList.add('is-in');
          if (revealIO) revealIO.unobserve(e);
        }
      });
    });
  }
  WC.reveal = scanReveal;

  /* ======================================================= age gate ===== */
  function initAgeGate() {
    var gate = $('[data-age-gate]');
    if (!gate) return;
    if (store.get(AGE_KEY, false)) {
      gate.hidden = true;
      document.dispatchEvent(new CustomEvent('wc:age-ok'));
      return;
    }
    gate.hidden = false;
    document.body.style.overflow = 'hidden';
    $$('[data-age-yes]').forEach(function (b) {
      b.addEventListener('click', function () {
        store.set(AGE_KEY, true);
        gate.classList.add('opacity-0');
        document.body.style.overflow = '';
        setTimeout(function () { gate.hidden = true; }, 300);
        document.dispatchEvent(new CustomEvent('wc:age-ok'));
      });
    });
    $$('[data-age-no]').forEach(function (b) {
      b.addEventListener('click', function () { location.href = 'https://www.google.com'; });
    });
  }

  function initAccordions() {
    $$('[data-accordion] [data-acc-head]').forEach(function (head) {
      head.addEventListener('click', function () {
        var item = head.closest('[data-acc-item]');
        var body = $('[data-acc-body]', item);
        var open = item.hasAttribute('data-open');
        if (open) { item.removeAttribute('data-open'); body.hidden = true; }
        else { item.setAttribute('data-open', ''); body.hidden = false; }
        head.setAttribute('aria-expanded', String(!open));
        var chev = $('[data-acc-chev]', head);
        if (chev) chev.classList.toggle('rotate-45', !open);
      });
    });
  }

  function initTabs() {
    $$('[data-tabs]').forEach(function (root) {
      var tabs = $$('[data-tab]', root);
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var name = tab.getAttribute('data-tab');
          tabs.forEach(function (t) {
            var on = t === tab;
            t.setAttribute('aria-selected', String(on));
            t.classList.toggle('text-acid', on);
            t.classList.toggle('border-acid', on);
            t.classList.toggle('text-ash', !on);
            t.classList.toggle('border-transparent', !on);
          });
          $$('[data-tab-panel]', root).forEach(function (p) {
            p.hidden = p.getAttribute('data-tab-panel') !== name;
          });
        });
      });
    });
  }

  function initRails() {
    $$('[data-rail]').forEach(function (wrap) {
      var rail = $('.rail', wrap); if (!rail) return;
      var step = function () { return Math.max(280, rail.clientWidth * 0.8); };
      var prev = $('[data-rail-prev]', wrap), next = $('[data-rail-next]', wrap);
      if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
      if (next) next.addEventListener('click', function () { rail.scrollBy({ left:  step(), behavior: 'smooth' }); });
    });
  }

  /* =========================================================== boot ===== */
  function boot() {
    initAgeGate();
    Cart.render(); Wish.render(); renderGrids();
    initNav(); scanReveal(); initRails(); initAccordions(); initTabs();

    document.addEventListener('click', function (e) {
      var t = e.target;
      var add = t.closest('[data-add]');
      if (add) { e.preventDefault(); Cart.add(add.getAttribute('data-add'), 1); return; }
      var wish = t.closest('[data-wish]');
      if (wish) { e.preventDefault(); Wish.toggle(wish.getAttribute('data-wish')); return; }
      var up = t.closest('[data-qty-up]');
      if (up) { var a = up.getAttribute('data-qty-up');
        Cart.setQty(a, (Cart.items().filter(function (i) { return i.slug === a; })[0] || {}).qty + 1); return; }
      var dn = t.closest('[data-qty-down]');
      if (dn) { var b = dn.getAttribute('data-qty-down');
        Cart.setQty(b, (Cart.items().filter(function (i) { return i.slug === b; })[0] || {}).qty - 1); return; }
      var rm = t.closest('[data-remove]');
      if (rm) { Cart.remove(rm.getAttribute('data-remove')); return; }
      var op = t.closest('[data-open]');
      if (op) { e.preventDefault(); openPanel(op.getAttribute('data-open')); return; }
      var cl = t.closest('[data-close]');
      if (cl) { e.preventDefault(); closePanel(cl.getAttribute('data-close')); return; }
      var out = t.closest('[data-sign-out]');
      if (out) { e.preventDefault(); WC.session.signOut(); toast('Signed out'); location.href = 'index.html'; return; }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') $$('[data-panel]').forEach(function (p) {
        if (!p.hidden) closePanel(p.getAttribute('data-panel'));
      });
    });

    document.addEventListener('submit', function (e) {
      var f = e.target.closest('[data-newsletter]');
      if (!f) return;
      e.preventDefault(); f.reset();
      if (WC.session) WC.session.joinList();
      toast('On the list — see you at the next drop');
    });

    document.dispatchEvent(new CustomEvent('wc:ready'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
