/* IMRAA shop: one page, routes after the # (home, shop, product, about, checkout). Catalogue from /api/catalogue (demo copy: catalogue.json, checkout sends nothing). */
const T = {
  fr: {strip: 'Nouvelle collection automne · Commande en ligne ou par message', nav_home: 'Accueil', nav_shop: 'Boutique', nav_dresses: 'Robes', nav_shirts: 'Chemises', nav_sets: 'Ensembles', nav_about: 'La marque',
    foot_line: 'Authentique & intemporel. Plus qu\'un look… une affirmation.', cart: 'Votre panier', kicker: 'Collection automne', hero_a: 'Plus qu\'un look,', hero_b: 'une affirmation',
    shop_now: 'Découvrir la boutique', our_story: 'La marque', featured: 'Les pièces fortes', see_all: 'Tout voir', new: 'Nouveau',
    band_k: 'La pièce signature', band_t: 'La robe Zebra', band_p: 'Un crêpe fluide, un motif sauvage et chic, une coupe longue qui suit chaque mouvement.', band_b: 'Voir la robe',
    v1: 'Authentique', v1p: 'Des pièces au caractère affirmé, pensées pour vous.', v2: 'Intemporel', v2p: 'Des coupes qui durent bien au-delà d\'une saison.', v3: 'Proche de vous', v3p: 'Une question, une taille ? Écrivez-nous, on vous répond.',
    all: 'Tout', dresses: 'Robes', shirts: 'Chemises', sets: 'Ensembles', summer_t: 'Les ensembles en lin', summer_k: 'Collection été', price_tbc: 'Prix sur demande', size: 'Taille', color: 'Couleur', qty: 'Quantité', add: 'Ajouter au panier', added: 'Ajouté au panier',
    fabric: 'Matière', ref: 'Référence', delivery: 'Livraison', delivery_v: 'Confirmée par message après la commande', empty: 'Votre panier est vide.', remove: 'Retirer', subtotal: 'Sous-total',
    checkout: 'Commander', keep: 'Continuer mes achats', co_title: 'Finaliser la commande', name: 'Nom et prénom', phone: 'Téléphone', city: 'Ville', address: 'Adresse', note: 'Note (facultatif)',
    place: 'Confirmer la commande', co_note: 'Vous payez à la réception. IMRAA vous contacte pour confirmer la taille, le prix et la livraison.', summary: 'Récapitulatif',
    done_t: 'Merci !', demo_p: 'Ceci est une démo : aucune commande n’est envoyée ni enregistrée.', done_p: 'Votre commande est bien enregistrée. IMRAA vous contacte très vite pour la confirmer.', done_dm: 'Écrire à IMRAA sur Instagram', back: 'Retour à la boutique', num: 'Commande',
    about_t: 'La marque', missing: 'Merci de remplir nom, téléphone, ville et adresse.', not_found: 'Pièce introuvable.', price_total_tbc: 'à confirmer'},
  en: {strip: 'New autumn collection · Order online or by message', nav_home: 'Home', nav_shop: 'Shop', nav_dresses: 'Dresses', nav_shirts: 'Shirts', nav_sets: 'Sets', nav_about: 'The brand',
    foot_line: 'Authentic & timeless. More than a look… a statement.', cart: 'Your bag', kicker: 'Autumn collection', hero_a: 'More than a look,', hero_b: 'a statement',
    shop_now: 'Shop the collection', our_story: 'The brand', featured: 'Statement pieces', see_all: 'See all', new: 'New',
    band_k: 'The signature piece', band_t: 'The Zebra dress', band_p: 'A fluid crepe, a wild and chic print, and a long cut that follows every movement.', band_b: 'See the dress',
    v1: 'Authentic', v1p: 'Pieces with character, made for you.', v2: 'Timeless', v2p: 'Cuts that last well beyond one season.', v3: 'Close to you', v3p: 'A question, a size? Write to us, we answer.',
    all: 'All', dresses: 'Dresses', shirts: 'Shirts', sets: 'Sets', summer_t: 'Linen sets', summer_k: 'Summer collection', price_tbc: 'Price on request', size: 'Size', color: 'Colour', qty: 'Quantity', add: 'Add to bag', added: 'Added to your bag',
    fabric: 'Fabric', ref: 'Reference', delivery: 'Delivery', delivery_v: 'Confirmed by message after you order', empty: 'Your bag is empty.', remove: 'Remove', subtotal: 'Subtotal',
    checkout: 'Checkout', keep: 'Keep shopping', co_title: 'Checkout', name: 'Full name', phone: 'Phone', city: 'City', address: 'Address', note: 'Note (optional)',
    place: 'Place the order', co_note: 'You pay on delivery. IMRAA contacts you to confirm size, price and delivery.', summary: 'Summary',
    done_t: 'Thank you!', demo_p: 'This is a demo: no order is sent or saved.', done_p: 'Your order is saved. IMRAA will contact you shortly to confirm it.', done_dm: 'Message IMRAA on Instagram', back: 'Back to the shop', num: 'Order',
    about_t: 'The brand', missing: 'Please fill in name, phone, city and address.', not_found: 'Piece not found.', price_total_tbc: 'to confirm'}
};
const store = {get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }};
let L = store.get('imraa_lang', 'fr'), CAT = {shop: {}, products: []}, cart = store.get('imraa_cart', []);
const $ = s => document.querySelector(s), t = k => T[L][k] || k;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const nm = p => p[L === 'fr' ? 'name_fr' : 'name_en'], tx = (p, k) => p[k + '_' + L];
const money = v => v == null ? t('price_tbc') : `${Number(v).toFixed(v % 1 ? 3 : 0)} ${CAT.shop.currency || 'TND'}`;
const prod = id => CAT.products.find(p => p.id === id);
const light = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 170; };

/* The photo when it is in site/images, else the product's pattern. */
function pic(p, n = 0) {
  const c = p.colors[0].hex, cls = p.pattern === 'solid' ? `pat pat-solid${light(c) ? ' light' : ''}` : `pat pat-${p.pattern}`;
  const fallback = `<div class="${cls}" style="${p.pattern === 'solid' ? 'background:' + c : ''}"><span class="mark">${p.pattern === 'solid' ? 'IMRAA' : ''}</span></div>`;
  return `${fallback}<img src="${esc((p.images || [p.image])[n] || p.image)}" alt="${esc(nm(p))}" loading="lazy" onerror="this.remove()">`;
}
const card = p => `<a class="card fade" href="#p-${p.id}"><div class="ph">${pic(p)}${p.new ? `<span class="tag">${t('new')}</span>` : ''}</div>
  <h3>${esc(nm(p))}</h3><div class="price">${money(p.price)}</div><div class="dots">${p.colors.map(c => `<span class="dot" style="background:${c.hex}" title="${esc(c[L])}"></span>`).join('')}</div></a>`;

const V = {
  home() {
    const z = prod('zebra-dress');
    return `<section class="hero"><div class="hero-text fade"><div class="kicker">${t('kicker')}</div><h1>${t('hero_a')}<br><em>${t('hero_b')}</em></h1>
      <p>${esc(CAT.shop['about_' + L])}</p><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#shop">${t('shop_now')}</a><a class="btn ghost" href="#about">${t('our_story')}</a></div></div>
      <div class="hero-art">${z ? `<div class="ph" style="position:absolute;inset:0">${pic(z)}</div>` : ''}<div class="badge">“${esc(CAT.shop['tagline_' + L])}”</div></div></section>
      <section class="block"><div class="head"><h2>${t('featured')}</h2><a class="link" href="#shop">${t('see_all')}</a></div>
      <div class="grid">${CAT.products.filter(p => p.collection === 'autumn').slice(0, 4).map(card).join('')}</div></section>
      <section class="band"><div class="ph" style="position:relative;min-height:460px">${z ? pic(z, 2) : ''}</div>
      <div class="txt"><div class="kicker" style="color:var(--sand)">${t('band_k')}</div><h2>${t('band_t')}</h2><p>${t('band_p')}</p><a class="btn" href="#p-zebra-dress">${t('band_b')}</a></div></section>
      <section class="block"><div class="head"><div><div class="kicker">${t('summer_k')}</div><h2>${t('summer_t')}</h2></div><a class="link" href="#shop-sets">${t('see_all')}</a></div>
      <div class="grid">${CAT.products.filter(p => p.collection === 'summer').slice(0, 4).map(card).join('')}</div></section>
      <div class="values"><div><h4>${t('v1')}</h4><p>${t('v1p')}</p></div><div><h4>${t('v2')}</h4><p>${t('v2p')}</p></div><div><h4>${t('v3')}</h4><p>${t('v3p')}</p></div></div>`;
  },
  shop(cat) {
    const list = CAT.products.filter(p => !cat || p.category === cat);
    return `<div class="page-title fade"><div class="kicker">IMRAA</div><h1>${cat ? t(cat) : t('nav_shop')}</h1></div>
      <div class="filters">${[['', 'all'], ['dresses', 'dresses'], ['shirts', 'shirts'], ['sets', 'sets']].map(([c, k]) => `<a class="chip${(cat || '') === c ? ' on' : ''}" href="#shop${c ? '-' + c : ''}">${t(k)}</a>`).join('')}</div>
      <div class="shop"><div class="grid">${list.map(card).join('')}</div></div>`;
  },
  p(id) {
    const p = prod(id);
    if (!p) return `<div class="done"><h1>${t('not_found')}</h1><a class="btn" href="#shop">${t('back')}</a></div>`;
    const ims = p.images || [p.image];
    return `<div class="pp fade"><div><div class="ph" id="mainPh">${pic(p)}</div>${ims.length > 1 ? `<div class="thumbs">${ims.map((u, i) => `<button class="th${i ? '' : ' on'}" data-img="${i}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div><div class="info">
      <div class="crumbs"><a href="#shop">${t('nav_shop')}</a> / <a href="#shop-${p.category}">${t(p.category)}</a></div>
      <h1>${esc(nm(p))}</h1><div class="price">${money(p.price)}</div><p class="desc">${esc(tx(p, 'desc'))}</p>
      <div class="opt"><label>${t('color')}: <span id="colName">${esc(p.colors[0][L])}</span></label><div class="opts">${p.colors.map((c, i) => `<button class="swatch${i ? '' : ' on'}" data-col="${i}" style="background:${c.hex}" title="${esc(c[L])}"></button>`).join('')}</div></div>
      <div class="opt"><label>${t('size')}</label><div class="opts">${p.sizes.map((s, i) => `<button class="size${i === 1 ? ' on' : ''}" data-size="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>
      <div class="opt"><label>${t('qty')}</label><div class="qty"><button data-q="-1">−</button><span id="q">1</span><button data-q="1">+</button></div></div>
      <button class="btn wide" id="addBtn">${t('add')}</button>
      <div class="facts"><div><span>${t('fabric')}</span><span>${esc(tx(p, 'fabric'))}</span></div><div><span>${t('delivery')}</span><span>${t('delivery_v')}</span></div><div><span>${t('ref')}</span><span>${esc(p.id.toUpperCase())}</span></div></div>
      </div></div>`;
  },
  about() {
    return `<div class="page-title fade"><div class="kicker">IMRAA</div><h1>${t('about_t')}</h1></div><div class="about fade"><p>${esc(CAT.shop['about_' + L])}</p>
      <img class="sig-logo" src="logo.svg" alt="IMRAA"><p style="font-size:18px;margin-top:20px">“${esc(CAT.shop['tagline_' + L])}”</p>
      <div style="margin-top:36px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#shop">${t('shop_now')}</a><a class="btn ghost" target="_blank" rel="noopener" href="${esc(CAT.shop.instagram)}">Instagram</a></div></div>`;
  },
  checkout() {
    if (!cart.length) return `<div class="done"><h1>${t('empty')}</h1><a class="btn" href="#shop">${t('back')}</a></div>`;
    return `<div class="page-title fade"><h1>${t('co_title')}</h1></div><div class="co fade"><form class="form" id="coForm" novalidate>
      <label>${t('name')}<input name="name" autocomplete="name" required></label>
      <div class="two"><label>${t('phone')}<input name="phone" type="tel" autocomplete="tel" required></label><label>${t('city')}<input name="city" autocomplete="address-level2" required></label></div>
      <label>${t('address')}<input name="address" autocomplete="street-address" required></label><label>${t('note')}<textarea name="note" rows="3"></textarea></label>
      <p class="note">${t('co_note')}</p><p class="err" id="coErr"></p><button class="btn wide" id="placeBtn">${t('place')}</button></form>
      <div class="box"><h3>${t('summary')}</h3>${lines(false)}</div></div>`;
  },
  done(num) {
    return `<div class="done fade"><h1>${t('done_t')}</h1><div class="num">${t('num')} ${esc(num)}</div><p>${num === 'DEMO' ? t('demo_p') : t('done_p')}</p>
      <a class="btn" target="_blank" rel="noopener" href="${esc(CAT.shop.instagram_dm)}">${t('done_dm')}</a><a class="link" href="#shop">${t('back')}</a></div>`;
  }
};

function lines(edit) {
  if (!cart.length) return `<p class="empty">${t('empty')}</p>`;
  let total = 0, priced = true;
  const rows = cart.map((it, i) => {
    const p = prod(it.id); if (!p) return '';
    if (p.price == null) priced = false; else total += p.price * it.qty;
    const col = p.colors.find(c => c.fr === it.color) || p.colors[0];
    return `<div class="line"><div class="ph">${pic(p)}</div><div><b>${esc(nm(p))}</b><small>${esc(col[L])} · ${t('size')} ${esc(it.size)} · ×${it.qty}</small>
      ${edit ? `<button class="rm" data-rm="${i}">${t('remove')}</button>` : ''}</div><div>${p.price == null ? '' : money(p.price * it.qty)}</div></div>`;
  }).join('');
  return rows + `<div class="sum"><span>${t('subtotal')}</span><b>${priced ? money(total) : t('price_total_tbc')}</b></div>`;
}

function saveCart() { store.set('imraa_cart', cart); $('#cartCount').textContent = cart.reduce((a, b) => a + b.qty, 0); }
function drawCart() {
  $('#cartBody').innerHTML = lines(true) + (cart.length ? `<a class="btn wide" href="#checkout" style="margin-top:8px">${t('checkout')}</a>` : '') +
    `<p style="text-align:center;margin-top:16px"><button class="link" id="keepBtn">${t('keep')}</button></p>`;
}
function openCart(on) { drawCart(); $('#drawer').classList.toggle('on', on); $('#shade').classList.toggle('on', on); $('#drawer').setAttribute('aria-hidden', !on); }
function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2200); }

function render() {
  const h = (location.hash || '#home').slice(1), cut = h.indexOf('-'), page = cut < 0 ? h : h.slice(0, cut), arg = cut < 0 ? '' : h.slice(cut + 1);
  const view = page === 'shop' ? V.shop(arg) : page !== 'home' && V[page] ? V[page](decodeURIComponent(arg)) : V.home();
  $('#view').innerHTML = view;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === (location.hash || '#home')));
  $('#langBtn').textContent = L === 'fr' ? 'EN' : 'FR';
  document.documentElement.lang = L;
  $('#nav').classList.remove('on'); openCart(false); window.scrollTo(0, 0);
  if (page === 'p') bindProduct(prod(decodeURIComponent(arg)));
  if (page === 'checkout') bindCheckout();
}

function bindProduct(p) {
  if (!p) return;
  let col = 0, size = p.sizes[1] || p.sizes[0], q = 1;
  $('#view').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.img) { $('#mainPh').innerHTML = pic(p, +b.dataset.img); document.querySelectorAll('.th').forEach(x => x.classList.toggle('on', x === b)); }
    if (b.dataset.col) { col = +b.dataset.col; document.querySelectorAll('.swatch').forEach(x => x.classList.toggle('on', x === b)); $('#colName').textContent = p.colors[col][L]; }
    if (b.dataset.size) { size = b.dataset.size; document.querySelectorAll('.size').forEach(x => x.classList.toggle('on', x === b)); }
    if (b.dataset.q) { q = Math.min(20, Math.max(1, q + +b.dataset.q)); $('#q').textContent = q; }
    if (b.id === 'addBtn') {
      const same = cart.find(x => x.id === p.id && x.size === size && x.color === p.colors[col].fr);
      same ? same.qty = Math.min(20, same.qty + q) : cart.push({id: p.id, size, color: p.colors[col].fr, qty: q});
      saveCart(); toast(t('added')); openCart(true);
    }
  });
}

function bindCheckout() {
  $('#coForm').addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target)), btn = $('#placeBtn');
    if (!d.name.trim() || !d.phone.trim() || !d.city.trim() || !d.address.trim()) return $('#coErr').textContent = t('missing');
    btn.disabled = true;
    try {
      if (window.IMRAA_DEMO) { cart = []; saveCart(); location.hash = '#done-DEMO'; return; }
      const r = await fetch('/api/order', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({customer: d, items: cart})});
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || 'error');
      cart = []; saveCart(); location.hash = '#done-' + j.number;
    } catch (err) { $('#coErr').textContent = err.message; btn.disabled = false; }
  });
}

document.addEventListener('click', e => {
  if (e.target.closest('#cartBtn')) openCart(true);
  if (e.target.closest('#closeCart') || e.target.id === 'shade' || e.target.id === 'keepBtn') { openCart(false); $('#nav').classList.remove('on'); $('#shade').classList.remove('on'); }
  if (e.target.closest('#menuBtn')) { $('#nav').classList.add('on'); $('#shade').classList.add('on'); }
  if (e.target.closest('#langBtn')) { L = L === 'fr' ? 'en' : 'fr'; store.set('imraa_lang', L); render(); }
  const rm = e.target.closest('[data-rm]'); if (rm) { cart.splice(+rm.dataset.rm, 1); saveCart(); drawCart(); }
});
window.addEventListener('hashchange', render);

(async () => {
  $('#year').textContent = new Date().getFullYear();
  try { CAT = await (await fetch(window.IMRAA_DEMO ? 'catalogue.json' : '/api/catalogue')).json(); } catch (e) { $('#view').innerHTML = '<p class="empty">The shop server is not running.</p>'; return; }
  cart = cart.filter(x => prod(x.id));
  $('#igLink').href = CAT.shop.instagram; $('#fbLink').href = CAT.shop.facebook;
  saveCart(); render();
})();
