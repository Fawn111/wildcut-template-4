/* ==========================================================================
   WILDCUT — account shell
   Injects the sidebar into #wc-account-nav and gates the set behind sign-in.
   ========================================================================== */
(function () {
  'use strict';
  var host = document.getElementById('wc-account-nav'); if (!host) return;
  var WC = window.WC || {};
  if (WC.session && !WC.session.requireAuth()) return;

  var u = (WC.session && WC.session.user()) ||
    { name: 'Guest', email: '', avatar: 'assets/img/person-1.jpg', orders: 0, drops: 0, since: '—' };
  var active = document.body.getAttribute('data-account') || '';

  var ITEMS = [
    ['dashboard', 'Overview',   'account-dashboard.html'],
    ['orders',    'Orders',     'account-orders.html'],
    ['wishlist',  'Saved',      'wishlist.html'],
    ['addresses', 'Addresses',  'account-addresses.html'],
    ['settings',  'Settings',   'account-settings.html']
  ];

  host.outerHTML =
    '<aside class="lg:sticky lg:top-28 lg:self-start space-y-4">' +
      '<div class="rounded-xl border border-edge p-5">' +
        '<div class="flex items-center gap-3 mb-5">' +
          '<img src="' + u.avatar + '" alt="" class="w-12 h-12 rounded-full object-cover grayscale">' +
          '<div class="min-w-0"><p class="font-display text-lg leading-none text-bone truncate">' + u.name.toUpperCase() + '</p>' +
          '<p class="font-mono text-[10px] text-ash mt-1">SINCE ' + String(u.since).toUpperCase() + '</p></div></div>' +
        '<nav>' + ITEMS.map(function (i) {
          var on = i[0] === active;
          return '<a href="' + i[2] + '"' + (on ? ' aria-current="page"' : '') +
            ' class="block px-4 py-3 rounded-lg text-[14px] font-bold transition ' +
            (on ? 'bg-acid text-void' : 'text-ash hover:text-bone') + '">' + i[1] + '</a>';
        }).join('') + '</nav>' +
        '<div class="h-px bg-edge my-3"></div>' +
        '<button type="button" data-sign-out class="w-full text-left px-4 py-3 rounded-lg text-[14px] font-bold text-ash hover:text-ember transition">Sign out</button>' +
      '</div>' +
      '<div class="rounded-xl border border-edge p-5">' +
        '<p class="font-mono text-[10px] tracking-[0.14em] text-acid">DROPS BOUGHT</p>' +
        '<p class="font-display text-4xl text-bone mt-1.5">' + u.drops + '</p>' +
        '<p class="text-2xs text-ash mt-1.5 leading-relaxed">' + u.orders + ' orders all told. You have not missed one since ' + u.since + '.</p>' +
      '</div>' +
    '</aside>';
})();
