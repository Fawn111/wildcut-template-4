/* ==========================================================================
   WILDCUT — page chrome
   --------------------------------------------------------------------------
   The nav here is a full-screen vertical takeover rather than a horizontal
   bar. That is the structural signature of this template: a thin fixed rail
   with a logo, a drop status, a bag and a menu trigger, and everything else
   behind an overlay with oversized type.

   Injected into #wc-top / #wc-bottom. Loads after session.js, before main.js.
   ========================================================================== */

(function () {
  'use strict';
  var WC = (window.WC = window.WC || {});

  var I = {
    bag:   '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    close: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    arrow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
    up:    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>'
  };

  var NAV = [
    ['shop',     'Shop',      'shop.html'],
    ['strains',  'The Cuts',  'strains.html'],
    ['process',  'Process',   'process.html'],
    ['about',    'About',     'about.html'],
    ['journal',  'Journal',   'blog.html'],
    ['stockists','Stockists', 'stockists.html'],
    ['contact',  'Contact',   'contact.html']
  ];

  var LOGO =
    '<a href="index.html" class="flex items-baseline gap-2 shrink-0" aria-label="Wildcut home">' +
      '<span class="font-display text-[26px] leading-none tracking-tight text-bone">WILDCUT</span>' +
      '<span class="hidden sm:block text-[9px] font-bold tracking-[0.28em] text-acid">SMALL BATCH</span>' +
    '</a>';

  function cats() { return WC.categories || []; }

  /* ------------------------------------------------------------- header -- */
  function header() {
    var drop = WC.session && WC.session.current();
    var user = WC.session && WC.session.user();

    return '' +
    /* running ticker — the brand voice lives here */
    '<div class="marquee bg-acid text-void text-[11px] font-bold tracking-[0.14em] py-2">' +
      (function () {
        var msgs = ['SMALL BATCH', 'GROWN NOT BOUGHT', 'HANG DRIED 14 DAYS',
                    'SOLVENTLESS ONLY', 'DROP ' + (drop ? drop.id : '014') + ' IS LIVE',
                    'FREE SHIPPING OVER $150'];
        var track = '<div class="marquee__track">' + msgs.concat(msgs).map(function (m) {
          return '<span class="whitespace-nowrap">' + m + '</span>' +
                 '<span aria-hidden="true" class="text-void/40">&#9670;</span>';
        }).join('') + '</div>';
        return track + track;
      })() +
    '</div>' +

    '<header class="site-header sticky top-0 z-40 bg-void/85 backdrop-blur border-b border-edge">' +
      '<div class="max-w-shell mx-auto px-5 lg:px-8">' +
        '<div class="flex items-center gap-5 h-[72px]">' +
          LOGO +

          /* drop status sits in the bar, because scarcity is the pitch */
          (drop
            ? '<a href="drops.html" class="hidden md:flex items-center gap-2.5 h-9 pl-3 pr-4 rounded-full border border-edge hover:border-acid transition group">' +
                '<span class="relative flex w-2 h-2 shrink-0">' +
                  '<span class="absolute inline-flex w-full h-full rounded-full bg-acid opacity-60 animate-ping"></span>' +
                  '<span class="relative inline-flex w-2 h-2 rounded-full bg-acid"></span></span>' +
                '<span class="text-[11px] font-bold tracking-[0.14em] text-ash group-hover:text-bone transition">DROP ' + drop.id + ' LIVE</span></a>'
            : '') +

          '<div class="flex items-center gap-2 ml-auto">' +
            '<a href="shop.html" class="hidden sm:inline-flex items-center gap-2 h-11 px-6 rounded-full bg-acid text-void text-[13px] font-bold hover:bg-bone transition">Shop the drop' + I.arrow + '</a>' +

            '<button type="button" data-open="cart" aria-label="Your bag" class="relative w-11 h-11 grid place-items-center rounded-full border border-edge text-bone hover:border-acid transition">' + I.bag +
              '<span data-cart-count class="hidden absolute -top-1 -right-1 min-w-[19px] h-[19px] px-1 grid place-items-center rounded-full bg-acid text-void text-[10px] font-bold">0</span></button>' +

            '<button type="button" data-nav-open aria-label="Open menu" aria-expanded="false" class="w-11 h-11 grid place-items-center rounded-full border border-edge text-bone hover:border-acid transition">' +
              '<span class="flex flex-col gap-[5px] items-end">' +
                '<span class="block w-5 h-[2px] bg-current"></span>' +
                '<span class="block w-3.5 h-[2px] bg-current"></span></span></button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</header>';
  }

  /* ------------------------------------------------------------- panels -- */
  function panels() {
    var user = WC.session && WC.session.user();
    var drop = WC.session && WC.session.current();

    var navItems = NAV.map(function (nItem, i) {
      return '<li class="nav-item">' +
        '<a href="' + nItem[2] + '" class="nav-link font-display text-[44px] sm:text-[64px] lg:text-[80px] leading-[0.95] tracking-tight text-bone hover:text-acid transition-colors">' +
          nItem[1] + '</a>' +
        '<span class="ml-4 align-super font-mono text-[11px] text-ash">0' + (i + 1) + '</span></li>';
    }).join('');

    var catLinks = cats().map(function (c) {
      return '<a href="category.html?c=' + c.slug + '" class="flex items-center justify-between gap-4 py-2.5 border-b border-edge text-[14px] text-ash hover:text-acid transition group">' +
        c.name + '<span class="opacity-0 group-hover:opacity-100 transition">' + I.up + '</span></a>';
    }).join('');

    return '' +
    /* ---- the vertical menu takeover ---- */
    '<div data-nav-panel hidden class="nav-overlay fixed inset-0 z-50 bg-void opacity-0">' +
      '<div class="max-w-shell mx-auto px-5 lg:px-8 h-full flex flex-col">' +
        '<div class="flex items-center h-[72px] shrink-0">' + LOGO +
          '<button type="button" data-nav-close aria-label="Close menu" class="ml-auto w-11 h-11 grid place-items-center rounded-full border border-edge text-bone hover:border-acid hover:rotate-90 transition-all duration-300">' + I.close + '</button>' +
        '</div>' +
        '<div class="flex-1 grid lg:grid-cols-[1.4fr_1fr] gap-12 py-8 overflow-y-auto">' +
          '<nav aria-label="Main"><ul class="space-y-1">' + navItems + '</ul></nav>' +
          '<div class="nav-item flex flex-col gap-8 lg:pt-4">' +
            '<div><p class="font-mono text-[11px] tracking-[0.14em] text-acid mb-3">THE RANGE</p>' + catLinks + '</div>' +
            '<div><p class="font-mono text-[11px] tracking-[0.14em] text-acid mb-3">ACCOUNT</p>' +
              (user
                ? '<a href="account-dashboard.html" class="block py-2.5 border-b border-edge text-[14px] text-ash hover:text-acid transition">' + user.name + '</a>' +
                  '<a href="account-orders.html" class="block py-2.5 border-b border-edge text-[14px] text-ash hover:text-acid transition">Your orders</a>' +
                  '<button type="button" data-sign-out class="block w-full text-left py-2.5 text-[14px] text-ash hover:text-acid transition">Sign out</button>'
                : '<a href="login.html" class="block py-2.5 border-b border-edge text-[14px] text-ash hover:text-acid transition">Sign in</a>' +
                  '<a href="register.html" class="block py-2.5 border-b border-edge text-[14px] text-ash hover:text-acid transition">Create an account</a>') +
              '<a href="wishlist.html" class="block py-2.5 text-[14px] text-ash hover:text-acid transition">Saved <span data-wish-count class="hidden text-acid">0</span></a>' +
            '</div>' +
            (drop ? '<a href="drops.html" class="mt-auto block rounded-xl border border-edge hover:border-acid p-5 transition group">' +
              '<p class="font-mono text-[11px] tracking-[0.14em] text-acid">CURRENTLY SHIPPING</p>' +
              '<p class="font-display text-3xl text-bone mt-1.5">DROP ' + drop.id + '</p>' +
              '<p class="text-[13px] text-ash mt-1">' + drop.note + '</p>' +
              '<span class="inline-flex items-center gap-1.5 text-[13px] font-bold text-acid mt-3 group-hover:gap-3 transition-all">See every drop' + I.arrow + '</span></a>' : '') +
          '</div>' +
        '</div>' +
      '</div></div>' +

    /* ---- bag ---- */
    '<div data-panel="cart" hidden class="overlay fixed inset-0 z-50 opacity-0 [&.is-open]:opacity-100">' +
      '<div data-close="cart" class="absolute inset-0 bg-void/80 backdrop-blur-sm"></div>' +
      '<aside class="drawer absolute top-0 right-0 h-full w-full sm:w-[440px] bg-coal border-l border-edge translate-x-full [.is-open_&]:translate-x-0 flex flex-col" aria-label="Your bag">' +
        '<div class="flex items-center justify-between px-6 h-[72px] border-b border-edge shrink-0">' +
          '<span class="font-display text-xl text-bone">YOUR BAG</span>' +
          '<button type="button" data-close="cart" aria-label="Close" class="w-9 h-9 grid place-items-center rounded-full border border-edge text-bone hover:border-acid transition">' + I.close + '</button></div>' +

        '<div data-cart-filled class="hidden px-6 py-4 border-b border-edge shrink-0">' +
          '<p data-free-msg class="text-2xs text-ash mb-2"></p>' +
          '<div class="meter"><span data-free-fill style="width:0%;background:#A8FF3E"></span></div></div>' +

        '<div data-cart-lines class="flex-1 overflow-y-auto px-6"></div>' +

        '<div data-cart-empty class="flex-1 grid place-items-center px-8 text-center">' +
          '<div><p class="font-display text-3xl text-bone mb-2">NOTHING IN HERE</p>' +
          '<p class="text-sm text-ash mb-6">Drop ' + (drop ? drop.id : '014') + ' is live and it will not be for long.</p>' +
          '<a href="shop.html" class="inline-flex h-12 px-7 items-center rounded-full bg-acid text-void text-sm font-bold">Shop the drop</a></div></div>' +

        '<div data-cart-filled class="hidden shrink-0 border-t border-edge p-6 space-y-3">' +
          '<dl class="space-y-2 text-sm text-ash">' +
            '<div class="flex justify-between"><dt>Subtotal</dt><dd data-cart-subtotal class="text-bone font-bold">$0</dd></div>' +
            '<div class="flex justify-between"><dt>Shipping</dt><dd data-cart-ship class="text-bone font-bold">Free</dd></div>' +
            '<div class="flex justify-between pt-3 border-t border-edge text-base"><dt class="text-bone font-bold">Total</dt><dd data-cart-total class="text-acid font-bold">$0</dd></div></dl>' +
          '<a href="checkout.html" class="flex items-center justify-center w-full h-13 py-4 rounded-full bg-acid text-void text-sm font-bold hover:bg-bone transition">Checkout</a>' +
          '<a href="cart.html" class="flex items-center justify-center w-full h-12 rounded-full border border-edge text-bone text-sm font-bold hover:border-acid transition">View bag</a>' +
        '</div></aside></div>' +

    /* ---- age gate ---- */
    '<div data-age-gate hidden class="fixed inset-0 z-[100] bg-void grid place-items-center p-5 transition-opacity duration-300">' +
      '<div class="w-full max-w-lg text-center">' +
        '<p class="font-display text-[15vw] sm:text-[96px] leading-[0.85] text-acid">21+</p>' +
        '<h2 class="font-display text-3xl text-bone mt-6 mb-3">ARE YOU OLD ENOUGH?</h2>' +
        '<p class="text-sm text-ash mb-8 leading-relaxed max-w-sm mx-auto">You have to be 21 or over to be here. We check ID on delivery too, so there is no point lying to a webpage.</p>' +
        '<div class="flex flex-col sm:flex-row gap-3 justify-center">' +
          '<button type="button" data-age-yes class="h-13 py-4 px-8 rounded-full bg-acid text-void text-sm font-bold hover:bg-bone transition">Yes, I am 21+</button>' +
          '<button type="button" data-age-no class="h-13 py-4 px-8 rounded-full border border-edge text-bone text-sm font-bold hover:border-acid transition">No</button>' +
        '</div></div></div>';
  }

  /* ------------------------------------------------------------- footer -- */
  function footer() {
    var drop = WC.session && WC.session.current();
    var col = function (title, rows) {
      return '<nav><h3 class="font-mono text-[11px] tracking-[0.14em] text-acid mb-4">' + title + '</h3>' +
        '<ul class="space-y-2.5 text-sm text-ash">' + rows.map(function (r) {
          return '<li><a href="' + r[1] + '" class="hover:text-bone transition">' + r[0] + '</a></li>';
        }).join('') + '</ul></nav>';
    };

    return '' +
    '<footer class="site-footer border-t border-edge mt-24">' +

      /* the wordmark as a full-bleed slab, the way a brand site signs off */
      '<div class="max-w-shell mx-auto px-5 lg:px-8 pt-20">' +
        '<div class="grid lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-12 pb-16">' +
          '<div class="max-w-sm">' +
            '<p class="font-display text-3xl text-bone leading-none">WILDCUT</p>' +
            '<p class="text-sm text-ash mt-4 leading-relaxed">We grow six cultivars on one farm and sell what comes off it. When a drop is gone it is gone, and we would rather run out than buy someone else\'s flower to fill a gap.</p>' +
            '<form data-newsletter class="mt-7">' +
              '<label for="ft-email" class="block font-mono text-[11px] tracking-[0.14em] text-acid mb-2.5">JOIN THE DROP LIST</label>' +
              '<div class="flex gap-2">' +
                '<input id="ft-email" type="email" required placeholder="you@email.com" class="flex-1 h-12 px-4 rounded-full bg-smoke border border-edge text-bone text-sm outline-none focus:border-acid transition placeholder:text-ash/60">' +
                '<button type="submit" aria-label="Join" class="w-12 h-12 grid place-items-center rounded-full bg-acid text-void hover:bg-bone transition shrink-0">' + I.arrow + '</button>' +
              '</div>' +
              '<p class="text-2xs text-ash/70 mt-2.5">One email per drop. Nothing else, ever.</p>' +
            '</form>' +
          '</div>' +
          col('THE RANGE', cats().map(function (c) { return [c.name, 'category.html?c=' + c.slug]; }).concat([['Everything', 'shop.html']])) +
          col('THE FARM', [['Our process','process.html'],['About us','about.html'],['The cuts','strains.html'],['Lab results','lab-results.html'],['Journal','blog.html']]) +
          col('HELP', [['Stockists','stockists.html'],['Shipping','shipping.html'],['FAQ','faq.html'],['Contact','contact.html'],['Track an order','track-order.html']]) +
        '</div>' +
      '</div>' +

      '<div class="overflow-hidden border-t border-edge">' +
        '<p class="font-display text-[18vw] leading-[0.8] text-center text-bone/[0.06] select-none py-6 whitespace-nowrap">WILDCUT WILDCUT</p>' +
      '</div>' +

      '<div class="border-t border-edge">' +
        '<div class="max-w-shell mx-auto px-5 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-2xs text-ash">' +
          '<p>&copy; 2026 Wildcut. 21+ only. Keep out of reach of children.</p>' +
          '<div class="flex gap-5">' +
            '<a href="terms.html" class="hover:text-bone transition">Terms</a>' +
            '<a href="privacy.html" class="hover:text-bone transition">Privacy</a>' +
            '<a href="lab-results.html" class="hover:text-bone transition">Lab results</a>' +
          '</div></div></div>' +
    '</footer>';
  }

  function mount() {
    var top = document.getElementById('wc-top');
    var bot = document.getElementById('wc-bottom');
    if (top) top.innerHTML = header() + panels();
    if (bot) bot.innerHTML = footer();
  }
  mount();

  ['wc:session-change', 'wc:list-change'].forEach(function (e) {
    document.addEventListener(e, function () {
      mount();
      if (WC.cart) WC.cart.render();
      if (WC.wish) WC.wish.render();
    });
  });
})();
