/* ==========================================================================
   WILDCUT — product detail
   Reads ?p=<slug>. Leads with the drop and its stock state, because on a
   small-batch brand that is the thing a buyer needs to know first.
   ========================================================================== */
(function () {
  'use strict';
  var WC = window.WC; if (!WC) return;
  var $ = WC.util.$, $$ = WC.util.$$, esc = WC.util.esc, money = WC.util.money;
  var root = $('[data-product-scope]'); if (!root) return;

  var p  = WC.find.product(WC.util.param('p')) || WC.products[0];
  var st = WC.find.strain(p.strain);
  var ty = WC.find.type(p.type);
  var cat = WC.find.category(p.category);
  var drop = WC.session.drop(p.drop);
  var off = WC.price.discount(p);
  var live = WC.session.available(p);

  function set(s, v)  { $$(s).forEach(function (e) { e.textContent = v; }); }
  function html(s, v) { $$(s).forEach(function (e) { e.innerHTML = v; }); }

  document.title = p.name + ' — Wildcut';
  set('[data-p-name]', p.name.toUpperCase());
  set('[data-p-crumb]', p.name);
  set('[data-p-size]', p.size);
  set('[data-p-price]', money(p.price));
  set('[data-p-rating]', p.rating);
  set('[data-p-reviews]', p.reviews + ' reviews');
  html('[data-p-stars]', WC.ui.stars(p.rating));
  set('[data-p-drop]', 'DROP ' + p.drop);

  $$('[data-p-was]').forEach(function (e) {
    if (p.was) { e.textContent = money(p.was); e.classList.remove('hidden'); } else e.classList.add('hidden');
  });
  $$('[data-p-save]').forEach(function (e) {
    if (p.was) { e.textContent = 'Save ' + money(p.was - p.price); e.classList.remove('hidden'); } else e.classList.add('hidden');
  });

  $$('[data-p-cat]').forEach(function (e) {
    e.textContent = cat ? cat.name : '';
    if (e.tagName === 'A' && cat) e.href = 'category.html?c=' + cat.slug;
  });
  $$('[data-p-strain]').forEach(function (e) {
    if (!st) { var w = e.closest('[data-p-strain-wrap]'); if (w) w.classList.add('hidden'); return; }
    e.textContent = st.name;
    if (e.tagName === 'A') e.href = 'strain.html?s=' + st.slug;
  });
  $$('[data-p-type]').forEach(function (e) {
    if (!ty || !p.thc) { e.classList.add('hidden'); return; }
    e.textContent = ty.name; e.style.color = ty.hex; e.style.borderColor = ty.hex;
  });

  var mg = p.category === 'edibles';
  var unit = mg ? 'mg' : '%';
  set('[data-p-thc]', p.thc ? p.thc + unit : '—');
  set('[data-p-cbd]', p.cbd ? p.cbd + unit : '—');
  $$('[data-p-thc-bar]').forEach(function (e) {
    e.style.width = Math.min(100, mg ? p.thc : p.thc) + '%';
    if (ty) e.style.background = ty.hex;
  });

  html('[data-p-tags]', (p.tags || []).map(function (t) {
    return '<a href="shop.html?tag=' + encodeURIComponent(t) + '" class="px-3 py-1.5 rounded-full border border-edge font-mono text-[10px] tracking-wide text-ash hover:border-acid hover:text-acid transition">' + esc(t).toUpperCase() + '</a>';
  }).join(''));

  var main = $('[data-p-main]'), thumbs = $('[data-p-thumbs]');
  if (main) { main.src = p.img; main.alt = p.name; }
  if (thumbs) {
    var imgs = [p.img, p.img, p.img];
    thumbs.innerHTML = imgs.map(function (src, i) {
      return '<button type="button" aria-label="View ' + (i + 1) + '" class="w-[70px] h-[70px] rounded-lg bg-bone grid place-items-center overflow-hidden transition border-2 ' +
        (i === 0 ? 'border-acid' : 'border-transparent hover:border-edge') + '">' +
        '<span class="w-full h-full grid place-items-center shot"><img src="' + src + '" alt="" class="w-[78%] h-[78%] object-contain"></span></button>';
    }).join('');
    $$('button', thumbs).forEach(function (b, i) {
      b.addEventListener('click', function () {
        if (main) main.src = imgs[i];
        $$('button', thumbs).forEach(function (x, xi) {
          x.classList.toggle('border-acid', xi === i);
          x.classList.toggle('border-transparent', xi !== i);
        });
      });
    });
  }

  /* ---- stock state, front and centre ---- */
  $$('[data-p-stock]').forEach(function (e) {
    e.innerHTML = !live
      ? '<span class="flex items-center gap-2 text-ash font-bold"><span class="w-2 h-2 rounded-full bg-ash"></span>Sold out &mdash; Drop ' + p.drop + ' is closed</span>'
      : p.stock === 'low'
        ? '<span class="flex items-center gap-2 text-ember font-bold"><span class="w-2 h-2 rounded-full bg-ember"></span>Low stock in Drop ' + p.drop + '</span>'
        : '<span class="flex items-center gap-2 text-acid font-bold"><span class="w-2 h-2 rounded-full bg-acid"></span>In stock &mdash; Drop ' + p.drop + '</span>';
  });

  $$('[data-add]', root).forEach(function (b) {
    b.setAttribute('data-add', p.slug);
    b.disabled = !live;
    b.classList.toggle('opacity-40', !live);
    b.classList.toggle('cursor-not-allowed', !live);
    b.textContent = live ? 'Add to bag' : 'Sold out';
  });
  $$('[data-wish]', root).forEach(function (b) { b.setAttribute('data-wish', p.slug); });

  /* When it is gone, the list is the only useful thing we can offer. */
  var gone = $('[data-p-gone]');
  if (gone) gone.classList.toggle('hidden', live);

  var specs = $('[data-p-specs]');
  if (specs) {
    var rows = [
      ['Size', p.size], ['Drop', p.drop + (drop ? ' · ' + drop.note : '')],
      ['Category', cat ? cat.name : '—'], ['Cut', st ? st.name : '—'],
      ['Type', ty && p.thc ? ty.name : 'N/A'],
      ['THC', p.thc ? p.thc + unit : '—'], ['CBD', p.cbd ? p.cbd + unit : '—'],
      ['Terpenes', st ? st.terpenes.join(', ') : '—'],
      ['Lineage', st ? st.lineage : '—'],
      ['Batch COA', 'WC-' + p.drop + '-' + p.id.toUpperCase()]
    ];
    specs.innerHTML = rows.map(function (r, i) {
      return '<div class="flex justify-between gap-6 py-3.5' + (i ? ' border-t border-edge' : '') + '">' +
        '<dt class="font-mono text-[11px] tracking-wide text-ash shrink-0">' + esc(r[0]).toUpperCase() + '</dt>' +
        '<dd class="text-[14px] text-bone text-right">' + esc(r[1]) + '</dd></div>';
    }).join('');
  }

  set('[data-p-desc]', st
    ? st.note + ' ' + st.flavor + '. ' + (ty ? ty.blurb + ' ' : '') +
      'Hang-dried fourteen days and tested by an independent lab before it left the farm.'
    : 'Made in small batches and tested by an independent lab before it left the farm.');

  var rel = $('[data-p-related]');
  if (rel) rel.innerHTML = WC.session.inStock((WC.products || []).filter(function (x) {
    return x.category === p.category && x.slug !== p.slug;
  })).slice(0, 4).map(WC.ui.card).join('');

  if (WC.session.sawProduct) WC.session.sawProduct(p.slug);

  var seenHost = $('[data-p-seen]');
  if (seenHost) {
    var seen = WC.session.seen().filter(function (s) { return s !== p.slug; })
      .map(WC.find.product).filter(Boolean).slice(0, 4);
    if (seen.length) seenHost.innerHTML = seen.map(WC.ui.card).join('');
    else { var sec = seenHost.closest('section'); if (sec) sec.classList.add('hidden'); }
  }

  WC.wish.render();
  if (WC.reveal) WC.reveal();
})();
