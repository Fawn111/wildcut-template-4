/* ==========================================================================
   WILDCUT — catalogue
   --------------------------------------------------------------------------
   A producer, not a retailer. One brand, a tight range, sold direct and
   through stockists. That inverts template 3: there is no per-store stock,
   because there is one shelf and it is ours. What varies instead is DROP —
   this range is released in batches, and a batch either has stock or is gone.
   ========================================================================== */

window.WC = window.WC || {};
WC.currency = '$';

/* Everything is released as a numbered drop. Sold-out drops stay visible,
   because scarcity is the point of a small-batch brand. */
WC.drops = [
  { id:'014', name:'Drop 014', date:'2026-07-18', status:'live',   note:'On the shelf now' },
  { id:'013', name:'Drop 013', date:'2026-06-06', status:'low',    note:'Almost gone' },
  { id:'012', name:'Drop 012', date:'2026-04-24', status:'soldout',note:'Sold out in 4 days' }
];

WC.categories = [
  { slug:'flower',       name:'Flower',       img:'assets/img/cat-flower.png',       tint:'#A8FF3E',
    line:'Whole-plant, hang-dried fourteen days.' },
  { slug:'live-resin',   name:'Live Resin',   img:'assets/img/cat-concentrates.png', tint:'#FFC93E',
    line:'Fresh-frozen at harvest, pressed cold.' },
  { slug:'pre-rolls',    name:'Pre-Rolls',    img:'assets/img/cat-pre-rolls.png',    tint:'#FF5A1F',
    line:'Ground coarse, packed loose, burns even.' },
  { slug:'vapes',        name:'Vapes',        img:'assets/img/cat-vapes.png',        tint:'#3FBF5A',
    line:'Rosin only. No distillate, no botanicals.' },
  { slug:'edibles',      name:'Edibles',      img:'assets/img/cat-edibles.png',      tint:'#9B6BFF',
    line:'Real fruit, no corn syrup, scored to halve.' },
  { slug:'merch',        name:'Merch',        img:'assets/img/cat-accessories.png',  tint:'#8A9488',
    line:'Built to wear out, not to sit in a drawer.' }
];

WC.weedTypes = [
  { slug:'indica', name:'Indica', hex:'#9B6BFF', tagline:'Heavy on the back end',
    art:'assets/img/lane-indica.jpg',
    blurb:'Sinks in slow and stays put. Cut it for the end of the day, not the middle.' },
  { slug:'sativa', name:'Sativa', hex:'#FFC93E', tagline:'Sharp off the top',
    art:'assets/img/lane-sativa.jpg',
    blurb:'Quick, bright, talkative. The one you reach for before noon.' },
  { slug:'hybrid', name:'Hybrid', hex:'#A8FF3E', tagline:'Both, sensibly',
    art:'assets/img/lane-hybrid.jpg',
    blurb:'Most of what we cut. Enough lift to be useful, enough weight to sit still.' }
];

WC.effects = [
  { slug:'relaxed', name:'Relaxed' }, { slug:'euphoric', name:'Euphoric' },
  { slug:'creative', name:'Creative' }, { slug:'focused', name:'Focused' },
  { slug:'sleepy', name:'Sleepy' }, { slug:'happy', name:'Happy' },
  { slug:'energetic', name:'Energetic' }, { slug:'hungry', name:'Hungry' }
];

/* We grow three cultivars and buy nothing in. Twelve strains would be a lie
   for a farm this size, so the library is deliberately short. */
WC.strains = [
  { slug:'wildcut-og', name:'Wildcut OG', type:'indica', thc:'24-27%', cbd:'<1%',
    lineage:'OG Kush x our own male, eight generations in',
    terpenes:['Myrcene','Limonene','Caryophyllene'], effects:['relaxed','sleepy','happy'],
    flavor:'Diesel, pine, wet earth', img:'assets/img/strain-afghan-kush.png',
    note:'The first thing we ever grew and still the one we are known for.' },
  { slug:'high-noon', name:'High Noon', type:'sativa', thc:'21-25%', cbd:'<1%',
    lineage:'Durban Poison x Jack Herer',
    terpenes:['Terpinolene','Pinene','Ocimene'], effects:['energetic','focused','creative'],
    flavor:'Aniseed, lemon peel, dry grass', img:'assets/img/strain-jack-herer.png',
    note:'Harvested a week early on purpose. Brighter, less couch.' },
  { slug:'slow-burn', name:'Slow Burn', type:'hybrid', thc:'23-26%', cbd:'<1%',
    lineage:'Wildcut OG x High Noon',
    terpenes:['Limonene','Caryophyllene','Linalool'], effects:['euphoric','relaxed','creative'],
    flavor:'Burnt sugar, orange rind, black pepper', img:'assets/img/strain-blue-dream.png',
    note:'Our own cross. Took four years to stabilise and it was worth it.' },
  { slug:'nightshift', name:'Nightshift', type:'indica', thc:'25-29%', cbd:'<1%',
    lineage:'Wildcut OG x Granddaddy Purple',
    terpenes:['Myrcene','Linalool','Humulene'], effects:['sleepy','relaxed'],
    flavor:'Grape skin, clove, damp wood', img:'assets/img/strain-granddaddy-purple.png',
    note:'The heaviest thing we make. Do not plan anything after it.' },
  { slug:'daycut', name:'Daycut', type:'sativa', thc:'19-22%', cbd:'2-4%',
    lineage:'High Noon x a CBD-rich landrace',
    terpenes:['Pinene','Limonene'], effects:['focused','happy'],
    flavor:'Pine needle, grapefruit, mint', img:'assets/img/strain-pineapple-express.png',
    note:'Lower THC on purpose. For people who want to stay useful.' },
  { slug:'off-cut', name:'Off Cut', type:'hybrid', thc:'22-25%', cbd:'<1%',
    lineage:'Whatever the phenohunt turns up that season',
    terpenes:['Caryophyllene','Myrcene'], effects:['relaxed','happy','hungry'],
    flavor:'Changes every drop — that is the point', img:'assets/img/strain-sour-diesel.png',
    note:'One-off pheno selections. Never the same twice, never restocked.' }
];

WC.products = [
  { id:'w01', slug:'wildcut-og-3-5g', name:'Wildcut OG', size:'3.5g', category:'flower', strain:'wildcut-og', type:'indica',
    thc:26, cbd:0, rating:4.9, reviews:412, price:52, was:null, drop:'014', stock:'in',
    badge:'House Cut', img:'assets/img/p-flower-1.avif', tags:['Whole Plant','Hang Dried'] },
  { id:'w02', slug:'high-noon-3-5g', name:'High Noon', size:'3.5g', category:'flower', strain:'high-noon', type:'sativa',
    thc:23, cbd:0, rating:4.7, reviews:268, price:52, was:null, drop:'014', stock:'in',
    badge:'', img:'assets/img/p-flower-sourdiesel.jpg', tags:['Early Harvest'] },
  { id:'w03', slug:'slow-burn-3-5g', name:'Slow Burn', size:'3.5g', category:'flower', strain:'slow-burn', type:'hybrid',
    thc:25, cbd:0, rating:4.9, reviews:331, price:56, was:null, drop:'014', stock:'low',
    badge:'Our Cross', img:'assets/img/p-flower-sherbert.jpg', tags:['Whole Plant'] },
  { id:'w04', slug:'nightshift-3-5g', name:'Nightshift', size:'3.5g', category:'flower', strain:'nightshift', type:'indica',
    thc:28, cbd:0, rating:4.8, reviews:204, price:60, was:null, drop:'014', stock:'in',
    badge:'Heaviest', img:'assets/img/p-flower-2.avif', tags:['High THC'] },
  { id:'w05', slug:'wildcut-og-7g', name:'Wildcut OG', size:'7g', category:'flower', strain:'wildcut-og', type:'indica',
    thc:26, cbd:0, rating:4.9, reviews:141, price:96, was:110, drop:'013', stock:'low',
    badge:'', img:'assets/img/p-flower-bluedream.png', tags:['Whole Plant'] },
  { id:'w06', slug:'off-cut-3-5g', name:'Off Cut No. 12', size:'3.5g', category:'flower', strain:'off-cut', type:'hybrid',
    thc:24, cbd:0, rating:4.7, reviews:88, price:44, was:null, drop:'012', stock:'out',
    badge:'One Off', img:'assets/img/p-flower-mango.jpg', tags:['Phenohunt'] },
  { id:'w07', slug:'daycut-3-5g', name:'Daycut', size:'3.5g', category:'flower', strain:'daycut', type:'sativa',
    thc:20, cbd:3, rating:4.6, reviews:157, price:48, was:null, drop:'014', stock:'in',
    badge:'Low Dose', img:'assets/img/p-flower-5.png', tags:['1:8 CBD'] },
  { id:'w08', slug:'slow-burn-7g', name:'Slow Burn', size:'7g', category:'flower', strain:'slow-burn', type:'hybrid',
    thc:25, cbd:0, rating:4.8, reviews:96, price:104, was:null, drop:'013', stock:'in',
    badge:'', img:'assets/img/p-flower-6.png', tags:['Whole Plant'] },
  { id:'w09', slug:'wildcut-og-resin', name:'Wildcut OG Live Resin', size:'1g', category:'live-resin', strain:'wildcut-og', type:'indica',
    thc:74, cbd:0, rating:4.9, reviews:223, price:68, was:null, drop:'014', stock:'in',
    badge:'Cold Pressed', img:'assets/img/p-conc-2.avif', tags:['Solventless','Fresh Frozen'] },
  { id:'w10', slug:'high-noon-resin', name:'High Noon Live Resin', size:'1g', category:'live-resin', strain:'high-noon', type:'sativa',
    thc:71, cbd:0, rating:4.7, reviews:164, price:68, was:null, drop:'014', stock:'low',
    badge:'', img:'assets/img/p-conc-3.avif', tags:['Solventless'] },
  { id:'w11', slug:'slow-burn-badder', name:'Slow Burn Badder', size:'2g', category:'live-resin', strain:'slow-burn', type:'hybrid',
    thc:76, cbd:0, rating:4.8, reviews:102, price:124, was:145, drop:'013', stock:'in',
    badge:'Save $21', img:'assets/img/p-conc-4.avif', tags:['Solventless'] },
  { id:'w12', slug:'nightshift-hash', name:'Nightshift Dry Sift', size:'2g', category:'live-resin', strain:'nightshift', type:'indica',
    thc:58, cbd:0, rating:4.6, reviews:61, price:88, was:null, drop:'012', stock:'out',
    badge:'', img:'assets/img/p-conc-2.avif', tags:['Dry Sift'] },
  { id:'w13', slug:'wildcut-og-preroll', name:'Wildcut OG Pre-Roll', size:'1g', category:'pre-rolls', strain:'wildcut-og', type:'indica',
    thc:26, cbd:0, rating:4.6, reviews:318, price:16, was:null, drop:'014', stock:'in',
    badge:'', img:'assets/img/p-preroll-1.jpg', tags:['Ground Coarse'] },
  { id:'w14', slug:'high-noon-5pack', name:'High Noon 5-Pack', size:'5 x 0.5g', category:'pre-rolls', strain:'high-noon', type:'sativa',
    thc:23, cbd:0, rating:4.7, reviews:241, price:54, was:64, drop:'014', stock:'in',
    badge:'Save $10', img:'assets/img/p-preroll-2.jpg', tags:['Value'] },
  { id:'w15', slug:'slow-burn-infused', name:'Slow Burn Infused', size:'1g', category:'pre-rolls', strain:'slow-burn', type:'hybrid',
    thc:41, cbd:0, rating:4.8, reviews:189, price:26, was:null, drop:'014', stock:'low',
    badge:'Rosin Infused', img:'assets/img/p-preroll-3.jpg', tags:['Infused','High THC'] },
  { id:'w16', slug:'offcut-3pack', name:'Off Cut 3-Pack', size:'3 x 1g', category:'pre-rolls', strain:'off-cut', type:'hybrid',
    thc:24, cbd:0, rating:4.5, reviews:112, price:42, was:null, drop:'013', stock:'in',
    badge:'', img:'assets/img/p-preroll-4.jpg', tags:[] },
  { id:'w17', slug:'sampler-pack', name:'The Whole Range · Sampler', size:'6 x 0.5g', category:'pre-rolls', strain:'', type:'hybrid',
    thc:24, cbd:0, rating:4.9, reviews:506, price:66, was:80, drop:'014', stock:'low',
    badge:'Best Seller', img:'assets/img/p-preroll-5.jpg', tags:['Value','Try Everything'] },
  { id:'w18', slug:'wildcut-og-vape', name:'Wildcut OG Rosin Cart', size:'1g', category:'vapes', strain:'wildcut-og', type:'indica',
    thc:72, cbd:0, rating:4.8, reviews:277, price:72, was:null, drop:'014', stock:'in',
    badge:'Rosin Only', img:'assets/img/p-vape-5.avif', tags:['Solventless'] },
  { id:'w19', slug:'high-noon-vape', name:'High Noon Rosin Cart', size:'1g', category:'vapes', strain:'high-noon', type:'sativa',
    thc:69, cbd:0, rating:4.7, reviews:198, price:72, was:null, drop:'014', stock:'in',
    badge:'', img:'assets/img/p-vape-6.avif', tags:['Solventless'] },
  { id:'w20', slug:'slow-burn-aio', name:'Slow Burn All-In-One', size:'2g', category:'vapes', strain:'slow-burn', type:'hybrid',
    thc:74, cbd:0, rating:4.8, reviews:133, price:96, was:null, drop:'013', stock:'low',
    badge:'', img:'assets/img/p-vape-7.avif', tags:['Rechargeable'] },
  { id:'w21', slug:'battery', name:'The Battery', size:'510 thread', category:'vapes', strain:'', type:'hybrid',
    thc:0, cbd:0, rating:4.4, reviews:392, price:34, was:null, drop:'014', stock:'in',
    badge:'', img:'assets/img/p-vape-4.jpg', tags:['Hardware'] },
  { id:'w22', slug:'stonefruit-gummies', name:'Stone Fruit Gummies', size:'20 x 5mg', category:'edibles', strain:'', type:'hybrid',
    thc:5, cbd:0, rating:4.9, reviews:441, price:32, was:null, drop:'014', stock:'in',
    badge:'Real Fruit', img:'assets/img/p-edible-1.jpg', tags:['No Corn Syrup'] },
  { id:'w23', slug:'blackcurrant-gummies', name:'Blackcurrant Gummies', size:'20 x 5mg', category:'edibles', strain:'', type:'indica',
    thc:5, cbd:5, rating:4.9, reviews:368, price:34, was:null, drop:'014', stock:'in',
    badge:'1:1 CBN', img:'assets/img/p-edible-9.avif', tags:['Sleep'] },
  { id:'w24', slug:'citrus-drops', name:'Citrus Drops', size:'40 x 2.5mg', category:'edibles', strain:'', type:'sativa',
    thc:2.5, cbd:0, rating:4.7, reviews:229, price:30, was:36, drop:'013', stock:'in',
    badge:'Low Dose', img:'assets/img/p-edible-10.jpg', tags:['Start Here'] },
  { id:'w25', slug:'dark-chocolate', name:'Dark Chocolate · 72%', size:'100mg bar', category:'edibles', strain:'', type:'indica',
    thc:100, cbd:0, rating:4.6, reviews:174, price:26, was:null, drop:'014', stock:'low',
    badge:'Scored', img:'assets/img/p-edible-3.avif', tags:['Scored'] },
  { id:'w26', slug:'cap', name:'The Cap', size:'One size', category:'merch', strain:'', type:'hybrid',
    thc:0, cbd:0, rating:4.7, reviews:208, price:38, was:null, drop:'014', stock:'in',
    badge:'', img:'assets/img/p-accessory-1.svg', tags:['Merch'] },
  { id:'w27', slug:'tee', name:'Heavyweight Tee', size:'S-XXL', category:'merch', strain:'', type:'hybrid',
    thc:0, cbd:0, rating:4.8, reviews:316, price:44, was:null, drop:'014', stock:'in',
    badge:'', img:'assets/img/p-accessory-2.svg', tags:['Merch'] },
  { id:'w28', slug:'grinder', name:'The Grinder', size:'63mm, 4-piece', category:'merch', strain:'', type:'hybrid',
    thc:0, cbd:0, rating:4.6, reviews:187, price:56, was:null, drop:'014', stock:'low',
    badge:'', img:'assets/img/p-accessory-1.svg', tags:['Hardware'] },
  { id:'w29', slug:'jar', name:'Storage Jar', size:'Large, UV', category:'merch', strain:'', type:'hybrid',
    thc:0, cbd:0, rating:4.5, reviews:143, price:28, was:null, drop:'013', stock:'in',
    badge:'', img:'assets/img/p-accessory-2.svg', tags:['Storage'] }
];

/* Stockists — a producer sells direct and through other people's shelves. */
WC.stockists = [
  { name:'Grove Cannabis Co.', city:'Mokena, IL',    kind:'Dispensary', url:'#' },
  { name:'Grove Cannabis Co.', city:'Columbus, OH',  kind:'Dispensary', url:'#' },
  { name:'Northern Provisions',city:'Portland, OR',  kind:'Dispensary', url:'#' },
  { name:'The Green Room',     city:'Denver, CO',    kind:'Dispensary', url:'#' },
  { name:'Coastline',          city:'Santa Cruz, CA',kind:'Dispensary', url:'#' },
  { name:'Field & Fire',       city:'Bend, OR',      kind:'Dispensary', url:'#' },
  { name:'Longshot',           city:'Seattle, WA',   kind:'Delivery',   url:'#' },
  { name:'Backroad Supply',    city:'Bozeman, MT',   kind:'Dispensary', url:'#' }
];

WC.posts = [
  { slug:'why-we-hang-dry', title:'Why we hang-dry for fourteen days', cat:'Process',
    date:'2026-07-02', read:'6 min', img:'assets/img/post-1.jpg',
    excerpt:'Most of the industry dries in five. Here is what those extra nine days actually do.' },
  { slug:'fresh-frozen', title:'Fresh-frozen, and why the freezer matters more than the press', cat:'Process',
    date:'2026-06-14', read:'7 min', img:'assets/img/post-2.jpg',
    excerpt:'Live resin is decided at harvest, not at the press. The window is about an hour wide.' },
  { slug:'reading-our-coa', title:'How to read our certificate of analysis', cat:'Transparency',
    date:'2026-05-28', read:'5 min', img:'assets/img/post-3.jpg',
    excerpt:'Potency is the least interesting number on the sheet. Here is what we actually look at.' },
  { slug:'the-phenohunt', title:'Four years to stabilise one cross', cat:'Growing',
    date:'2026-05-09', read:'8 min', img:'assets/img/post-4.jpg',
    excerpt:'Slow Burn took eleven phenohunts and a lot of compost. This is the whole ugly process.' },
  { slug:'small-batch-means', title:'What small batch actually means', cat:'Opinion',
    date:'2026-04-21', read:'4 min', img:'assets/img/post-5.jpg',
    excerpt:'Everyone says it. Almost nobody defines it. Here is our number, and our reasoning.' },
  { slug:'storing-it-right', title:'Storing flower without wrecking it', cat:'Guides',
    date:'2026-04-03', read:'5 min', img:'assets/img/post-6.jpg',
    excerpt:'Light, heat, air, humidity — in that order. A jar in a drawer beats almost everything.' }
];

WC.reviews = [
  { name:'Marcus T.', img:'assets/img/person-1.jpg', stars:5, product:'Wildcut OG', slug:'wildcut-og-3-5g',
    body:'I have been buying this every drop for a year. The cure is the thing — it burns clean to white ash and it still smells like something a week after opening.' },
  { name:'Priya N.', img:'assets/img/person-2.jpg', stars:5, product:'Blackcurrant Gummies', slug:'blackcurrant-gummies',
    body:'The only sleep product I have found that does not leave me foggy. The 1:1 with CBN is the difference, and they say so on the tin instead of hiding it.' },
  { name:'Dev A.', img:'assets/img/person-3.jpg', stars:5, product:'Slow Burn Live Resin', slug:'slow-burn-badder',
    body:'Solventless, cold pressed, and you can taste both of those decisions. It is expensive and I have stopped pretending that bothers me.' },
  { name:'Rosa M.', img:'assets/img/person-4.jpg', stars:5, product:'The Whole Range Sampler', slug:'sampler-pack',
    body:'Bought the sampler not knowing anything. Ended up with a favourite by the third one. That is a better way to sell than a wall of jars.' },
  { name:'Ken H.', img:'assets/img/person-5.jpg', stars:4, product:'Daycut', slug:'daycut-3-5g',
    body:'Deliberately lower THC and it is the one I reach for most. Nice to see a brand that does not just chase the biggest number on the label.' },
  { name:'Alicia B.', img:'assets/img/person-6.jpg', stars:5, product:'High Noon', slug:'high-noon-3-5g',
    body:'Harvested early and you can tell. Bright, sharp, no heaviness at all. Drop 013 sold out before I could reorder, which is my only complaint.' }
];
