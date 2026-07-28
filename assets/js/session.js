/* ==========================================================================
   WILDCUT — session
   Demo auth plus the one bit of state a producer site needs that a shop does
   not: whether you are on the drop list. Any well-formed email signs in.
   Loads after products.js, before chrome.js.
   ========================================================================== */

(function () {
  'use strict';
  var WC = (window.WC = window.WC || {});

  var USER_KEY = 'wc_user_v1';
  var SEEN_KEY = 'wc_seen_v1';
  var LIST_KEY = 'wc_droplist_v1';

  function read(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function emit(n) { document.dispatchEvent(new CustomEvent(n)); }

  var AVATARS = ['assets/img/person-1.jpg', 'assets/img/person-2.jpg', 'assets/img/person-3.jpg'];

  function nameFromEmail(email) {
    var l = String(email || '').split('@')[0].replace(/[._-]+/g, ' ');
    return l.replace(/\b\w/g, function (c) { return c.toUpperCase(); }) || 'Guest';
  }

  WC.session = {
    user:  function () { return read(USER_KEY, null); },
    isIn:  function () { return !!read(USER_KEY, null); },

    signIn: function (data) {
      data = data || {};
      var email = data.email || 'you@email.com';
      var name  = data.name  || nameFromEmail(email);
      var i = Math.abs(email.split('').reduce(function (h, c) {
        return ((h << 5) - h + c.charCodeAt(0)) | 0; }, 0)) % AVATARS.length;
      var u = {
        name: name, email: email, avatar: AVATARS[i],
        verified: data.verified !== false,
        since: data.since || 'Drop 009',
        orders: data.orders === undefined ? 7 : data.orders,
        drops:  data.drops  === undefined ? 5 : data.drops
      };
      write(USER_KEY, u);
      emit('wc:session-change');
      return u;
    },

    signOut: function () {
      try { localStorage.removeItem(USER_KEY); } catch (e) {}
      emit('wc:session-change');
    },

    requireAuth: function () {
      if (WC.session.isIn()) return true;
      var back = location.pathname.split('/').pop() + location.search;
      location.replace('login.html?next=' + encodeURIComponent(back));
      return false;
    },

    /* ---- the drop list ------------------------------------------------
       Everything here sells out, so the mailing list is the product. */
    onList:  function () { return read(LIST_KEY, false); },
    joinList: function () { write(LIST_KEY, true); emit('wc:list-change'); },

    /* ---- drops --------------------------------------------------------- */
    drops:   function () { return WC.drops || []; },
    current: function () {
      return (WC.drops || []).filter(function (d) { return d.status === 'live'; })[0] || (WC.drops || [])[0];
    },
    drop:    function (id) { return (WC.drops || []).filter(function (d) { return d.id === id; })[0] || null; },

    /* A product is buyable when its own stock is not out AND its drop is not
       closed. Both have to hold, which is why this lives in one place. */
    available: function (p) {
      if (!p) return false;
      if (p.stock === 'out') return false;
      var d = WC.session.drop(p.drop);
      return !d || d.status !== 'soldout';
    },
    inStock: function (list) { return (list || []).filter(WC.session.available); },

    /* ---- recently viewed ----------------------------------------------- */
    seen: function () { return read(SEEN_KEY, []); },
    sawProduct: function (slug) {
      var l = read(SEEN_KEY, []).filter(function (x) { return x !== slug; });
      l.unshift(slug); write(SEEN_KEY, l.slice(0, 12));
    },
    clearSeen: function () { write(SEEN_KEY, []); }
  };
})();
