{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const money = n => new Intl.NumberFormat('vi-VN').format(n) + ' ₫';
/* Bản một file (demo-hien.html) nhúng sẵn ảnh trong IMG; bản thư mục đọc thẳng từ img/ */
const src = path => globalThis.IMG?.[path] ?? path;
const img = (p, color, view = 'a') => src(`img/${p.id}-${color}-${view}.webp`);
const byId = id => PRODUCTS.find(p => p.id === id);
const priceOf = (p, size) => p.sizes?.find(s => s[0] === size)?.[1] ?? p.price;
const hot = p => p.hot ?? 99;
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }
};

/* ---------- Phần dùng chung ---------- */
const card = p => `<div class="card"><a href="#product-${p.id}"><div class="pic"><img src="${img(p, p.colors[0])}" alt="" width="800" height="1000" loading="lazy"><img src="${img(p, p.colors[0], 'b')}" alt="" width="800" height="1000" loading="lazy"></div><h3>${esc(p.name)}</h3><p>${money(p.price)}</p></a><div class="quick"><button data-quick="${p.id}" aria-label="Thêm nhanh ${esc(p.name)} vào giỏ"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 2v14M2 9h14"/></svg></button></div></div>`;
const variant = l => COLORS[l.color][0] + (l.size ? ', ' + l.size : '');

$$('[data-shop]').forEach(e => e.textContent = SHOP[e.dataset.shop]);
$$('[data-mail]').forEach(e => { e.textContent = SHOP.email; e.href = 'mailto:' + SHOP.email });
$$('[data-tel]').forEach(e => { e.textContent = SHOP.phone; e.href = 'tel:' + SHOP.phone.replace(/\s/g, '') });
$('#tiles').innerHTML = CATS.map(c => `<a href="#shop-${c.id}" style="color:${c.ink}"><img src="${src(`img/cat-${c.id}.webp`)}" alt="" width="800" height="1000"><span>${esc(c.name)}</span></a>`).join('');
$('#cats-list').innerHTML = CATS.map(c => `<li><a href="#shop-${c.id}"><img src="${src(`img/cat-${c.id}.webp`)}" alt="" width="56" height="70" loading="lazy">${esc(c.name)}</a></li>`).join('');
$('#foot-cats').innerHTML = `<li><a href="#shop">Tất cả sản phẩm</a></li>` + CATS.map(c => `<li><a href="#shop-${c.id}">${esc(c.name)}</a></li>`).join('');
$('#hot').innerHTML = PRODUCTS.filter(p => p.hot).sort((a, b) => hot(a) - hot(b)).slice(0, 8).map(card).join('');

/* ---------- Cửa hàng ---------- */
let cat = '';
const sorters = { hot: (a, b) => hot(a) - hot(b), up: (a, b) => a.price - b.price, down: (a, b) => b.price - a.price };
function drawShop() {
  const c = CATS.find(x => x.id === cat);
  $('#shop-title').textContent = c ? c.name : 'Tất cả sản phẩm';
  $('#chips').innerHTML = [{ id: '', name: 'Tất cả' }, ...CATS].map(x => `<a href="#shop${x.id && '-' + x.id}"${x.id === cat ? ' aria-current="true"' : ''}>${esc(x.name)}</a>`).join('');
  const on = $('#chips [aria-current]'), box = $('#chips');
  box.scrollLeft = on.offsetLeft - box.offsetLeft - 60;
  $('#list').innerHTML = PRODUCTS.filter(p => !cat || p.cat === cat).sort(sorters[$('#sort').value]).map(card).join('');
}
$('#sort').onchange = drawShop;

/* ---------- Chi tiết sản phẩm ---------- */
let seen;
function drawProduct(p) {
  const c = CATS.find(x => x.id === p.cat);
  let color = p.colors[0], size = p.sizes?.[0][0] ?? '';
  const more = PRODUCTS.filter(x => x !== p).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat) || hot(a) - hot(b)).slice(0, 4);
  $('#product').innerHTML = `<div class="wrap">
  <nav class="crumb" aria-label="Đường dẫn"><a href="#shop">Cửa hàng</a><a href="#shop-${c.id}">${esc(c.name)}</a></nav>
  <div class="pdp">
    <div class="gal"><div class="track" id="track" tabindex="0" role="group" aria-label="Ảnh sản phẩm"></div>
      <div class="arrows"><button id="prev" aria-label="Ảnh trước"><svg width="14" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 2 12l10 10"/></svg></button><button id="next" aria-label="Ảnh sau"><svg width="14" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m2 2 10 10L2 22"/></svg></button></div>
      <div class="thumbs" id="thumbs"></div></div>
    <form class="info" id="buy">
      <h1 tabindex="-1">${esc(p.name)}</h1><p class="price" id="price"></p>
      <fieldset><legend>Màu: <b id="color-name"></b></legend><div class="opts">${p.colors.map((k, i) => `<label><input type="radio" name="color" value="${k}"${i ? '' : ' checked'}><i style="background:${COLORS[k][1]}"></i>${COLORS[k][0]}</label>`).join('')}</div></fieldset>
      ${p.sizes ? `<fieldset><legend>Cỡ</legend><div class="opts">${p.sizes.map((s, i) => `<label class="txt"><input type="radio" name="size" value="${esc(s[0])}"${i ? '' : ' checked'}>${esc(s[0])}</label>`).join('')}</div></fieldset>` : ''}
      <button class="btn full" id="add">Thêm vào giỏ hàng</button>
      <p class="note">Giao toàn quốc 1 đến 5 ngày. Đổi trả trong 7 ngày.</p>
    </form>
  </div>
  <div class="acc">
    <details open><summary>Mô tả</summary><div>${esc(p.desc)}</div></details>
    <details><summary>Thông số</summary><div><dl class="spec">${Object.entries(p.spec).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div></details>
    <details><summary>Sử dụng và bảo quản</summary><div>${esc(p.care)}</div></details>
    <details><summary>Giao hàng và đổi trả</summary><div>Hàng dễ vỡ được bọc từng món trong hộp hai lớp. Bạn được mở hộp kiểm tra khi nhận. <br><a class="link" href="#shipping">Chính sách vận chuyển</a> &nbsp; <a class="link" href="#returns">Chính sách đổi trả</a></div></details>
  </div></div>
  <div class="wrap sec"><div class="top"><h2>Có thể bạn cũng thích</h2></div><div class="grid">${more.map(card).join('')}</div></div>
  <div class="buybar" id="buybar"><p>${esc(p.name)}<b id="price2"></b></p><button class="btn" id="add2">Thêm vào giỏ</button></div>`;

  const track = $('#track'), names = { a: 'ảnh chính', b: 'góc cao', c: 'cận cảnh' };
  const at = () => Math.round(track.scrollLeft / track.clientWidth) || 0;
  const go = i => track.scrollTo({ left: Math.max(0, Math.min(2, i)) * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  const mark = () => { const i = at(); [...$('#thumbs').children].forEach((b, j) => j === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); $('#prev').disabled = i === 0; $('#next').disabled = i === 2 };
  const pics = () => {
    track.innerHTML = ['a', 'b', 'c'].map(v => `<img src="${img(p, color, v)}" alt="${esc(p.name)}, ${COLORS[color][0].toLowerCase()}, ${names[v]}" width="800" height="1000">`).join('');
    $('#thumbs').innerHTML = ['a', 'b', 'c'].map(v => `<button type="button" aria-label="Xem ${names[v]}"><img src="${img(p, color, v)}" alt=""></button>`).join('');
    [...$('#thumbs').children].forEach((b, i) => b.onclick = () => go(i));
    track.scrollLeft = 0; mark();
  };
  const text = () => { $('#color-name').textContent = COLORS[color][0]; $('#price').textContent = $('#price2').textContent = money(priceOf(p, size)) };
  track.onscroll = mark;
  track.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(at() + d) } };
  $('#prev').onclick = $('#next').onclick = null;
  $('#prev').type = $('#next').type = 'button';
  $('#prev').onclick = () => go(at() - 1); $('#next').onclick = () => go(at() + 1);
  $('#buy').onchange = e => { if (e.target.name === 'color') { color = e.target.value; pics() } else size = e.target.value; text() };
  const add = () => { addToCart(p.id, color, size); openCart() };
  $('#buy').onsubmit = e => { e.preventDefault(); add() };
  $('#add2').onclick = add;
  pics(); text();
  seen?.disconnect();
  seen = new IntersectionObserver(([e]) => $('#buybar')?.classList.toggle('on', !e.isIntersecting));
  seen.observe($('#add'));
}

/* ---------- Chính sách ---------- */
function drawPolicy(k) {
  const [title, lead, parts] = POLICIES[k];
  $('#pol-nav').innerHTML = Object.entries(POLICIES).map(([id, x]) => `<a href="#${id}"${id === k ? ' aria-current="page"' : ''}>${esc(x[0])}</a>`).join('');
  $('#pol').innerHTML = `<h1 tabindex="-1">${esc(title)}</h1><p class="lead">${esc(lead)}</p>` + parts.map(x => `<h2>${esc(x[0])}</h2><p>${esc(x[1])}</p>`).join('') + `<p class="draft">Nội dung mẫu, cần rà soát theo quy định hiện hành trước khi bán hàng.</p>`;
}

/* ---------- Giỏ hàng ---------- */
let cart = store.get('hien-cart', []);
cart = (Array.isArray(cart) ? cart : []).filter(l => byId(l?.id)?.colors.includes(l.color) && l.n > 0);
const same = (a, id, color, size) => a.id === id && a.color === color && a.size === size;
function addToCart(id, color, size) {
  const l = cart.find(x => same(x, id, color, size));
  l ? l.n++ : cart.push({ id, color, size, n: 1 });
  drawCart();
}
function drawCart() {
  store.set('hien-cart', cart);
  const n = cart.reduce((s, l) => s + l.n, 0);
  $('#count').textContent = `(${n})`;
  $('#cart-h').textContent = `Giỏ hàng (${n})`;
  $('#sum').hidden = !n;
  $('#total').textContent = money(cart.reduce((s, l) => s + l.n * priceOf(byId(l.id), l.size), 0));
  $('#lines').innerHTML = n ? cart.map((l, i) => { const p = byId(l.id); return `<div class="line"><a href="#product-${p.id}" tabindex="-1" aria-hidden="true"><img src="${img(p, l.color)}" alt=""></a><div><h3><a href="#product-${p.id}">${esc(p.name)}</a></h3><p>${COLORS[l.color][0]}${l.size ? ', ' + esc(l.size) : ''}</p><p>${money(priceOf(p, l.size) * l.n)}</p><div class="row"><div class="qty"><button data-i="${i}" data-d="-1" aria-label="Bớt một ${esc(p.name)}">−</button><output>${l.n}</output><button data-i="${i}" data-d="1" aria-label="Thêm một ${esc(p.name)}">+</button></div><button class="rm" data-i="${i}" data-d="0">Xoá</button></div></div></div>` }).join('')
    : `<div class="empty"><h3>Giỏ hàng đang trống</h3><p>Chọn một món để bắt đầu.</p><a class="btn" href="#shop">Xem sản phẩm</a></div>`;
  drawSummary(n);
}
$('#lines').onclick = e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  const i = +b.dataset.i, d = +b.dataset.d;
  if (!d || cart[i].n + d < 1) cart.splice(i, 1); else cart[i].n += d;
  drawCart();
  ($(`#lines [data-i="${i}"][data-d="${d}"]`) || $('#cart [data-close]')).focus();
};
const openCart = () => { hideToast(); drawCart(); $('#cart').showModal(); $('#cart [data-close]').focus() };
$('#open-cart').onclick = openCart;

/* ---------- Thêm nhanh từ danh sách: lấy màu đang hiện trên ảnh và cỡ đầu tiên ---------- */
let lastAdd, toastTimer;
const hideToast = () => { clearTimeout(toastTimer); $('#toast').classList.remove('on') };
const holdToast = () => { clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 6000) };
function toast(text, undo) { $('#toast-text').textContent = text; $('#toast-undo').hidden = !undo; $('#toast').classList.add('on'); holdToast() }
addEventListener('click', e => {
  const b = e.target.closest('[data-quick]'); if (!b) return;
  const p = byId(b.dataset.quick);
  lastAdd = { id: p.id, color: p.colors[0], size: p.sizes?.[0][0] ?? '', from: b };
  addToCart(lastAdd.id, lastAdd.color, lastAdd.size);
  toast(`Đã thêm ${p.name} (${variant(lastAdd)})`, true);
});
$('#toast-undo').onclick = () => {
  const i = cart.findIndex(l => same(l, lastAdd.id, lastAdd.color, lastAdd.size));
  if (i >= 0 && --cart[i].n < 1) cart.splice(i, 1);
  drawCart(); toast('Đã bỏ khỏi giỏ hàng');
  if (lastAdd.from.isConnected) lastAdd.from.focus({ preventScroll: true });
};
$('#toast-cart').onclick = () => openCart();
$('#toast').onpointerenter = () => clearTimeout(toastTimer);
$('#toast').addEventListener('focusin', () => clearTimeout(toastTimer));
$('#toast').addEventListener('focusout', holdToast);
$('#toast').onpointerleave = holdToast;

/* ---------- Đặt hàng (demo: không gửi đi đâu) ---------- */
const PAY = { cod: 'Tiền mặt khi nhận hàng', bank: 'Chuyển khoản' };
const lineHtml = l => `<div class="oline"><img src="${img(byId(l.id), l.color)}" alt=""><p><b>${esc(byId(l.id).name)}</b>${esc(variant(l))}<br>Số lượng: ${l.n}</p><span>${money(priceOf(byId(l.id), l.size) * l.n)}</span></div>`;
const totalOf = ls => ls.reduce((s, l) => s + l.n * priceOf(byId(l.id), l.size), 0);
function drawSummary(n) {
  const total = money(totalOf(cart));
  $('#co').hidden = !n; $('#co-empty').hidden = !!n;
  $('#osum-h').textContent = `Đơn hàng (${n}): ${total}`;
  $('#osum-lines').innerHTML = cart.map(lineHtml).join('');
  $('#osum-total').textContent = total;
  $('#order-go').textContent = `Đặt hàng: ${total}`;
}
$('#osum').open = matchMedia('(min-width:761px)').matches;
$('#osum-edit').onclick = () => openCart();
$('#o-city').insertAdjacentHTML('beforeend', CITIES.map(c => `<option>${esc(c)}</option>`).join(''));
const need = m => v => v ? '' : m;
const oRules = {
  name: need('Vui lòng nhập họ tên người nhận.'),
  phone: v => /^(\+?84|0)\d{9}$/.test(v.replace(/[\s.-]/g, '')) ? '' : 'Nhập số điện thoại 10 số, ví dụ 0900 555 000.',
  city: need('Vui lòng chọn tỉnh, thành phố.'),
  ward: need('Vui lòng nhập phường, xã.'),
  street: need('Vui lòng nhập số nhà, tên đường.')
};
const oFields = [...Object.keys(oRules), 'note'], form = $('#order-form');
const oValues = () => ({ ...Object.fromEntries(oFields.map(k => [k, $('#o-' + k).value.trim()])), pay: form.elements.pay.value });
function oCheck(k) { const f = $('#o-' + k), m = oRules[k](f.value.trim()); $('#oe-' + k).textContent = m; m ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); return !m }
const drawEta = () => { const c = $('#o-city').value; $('#o-eta').hidden = !c; $('#o-eta').textContent = c && `Dự kiến giao trong ${ETA(c)}.` };
const oDraft = store.get('hien-order', {}) ?? {};
oFields.forEach(k => $('#o-' + k).value = oDraft[k] ?? '');
if (PAY[oDraft.pay]) form.elements.pay.value = oDraft.pay;
drawEta();
form.oninput = e => { store.set('hien-order', oValues()); drawEta(); if (e.target.getAttribute('aria-invalid')) oCheck(e.target.id.slice(2)) };
form.onsubmit = e => {
  e.preventDefault();
  const bad = Object.keys(oRules).filter(k => !oCheck(k));
  if (bad.length) return $('#o-' + bad[0]).focus();
  if (!cart.length) return;
  store.set('hien-order', {});
  order = { ...oValues(), code: 'HIEN-' + String(Math.floor(Math.random() * 1e6)).padStart(6, '0'), lines: cart };
  cart = []; form.reset(); drawEta(); drawCart();
  byClick = true; location.hash = 'done';
};
let order;
function drawDone() {
  $('#done').innerHTML = `<h1>Đã ghi nhận đơn thử</h1>
  <p class="ok">Đây là bản demo nên đơn chưa được gửi đi và sẽ không có hàng được giao.</p>
  <dl class="spec"><div><dt>Mã đơn mẫu</dt><dd>${order.code}</dd></div><div><dt>Người nhận</dt><dd>${esc(order.name)}, ${esc(order.phone)}</dd></div><div><dt>Địa chỉ</dt><dd>${esc([order.street, order.ward, order.city].join(', '))}</dd></div><div><dt>Giao dự kiến</dt><dd>${ETA(order.city)}</dd></div><div><dt>Thanh toán</dt><dd>${PAY[order.pay]}</dd></div>${order.note ? `<div><dt>Ghi chú</dt><dd>${esc(order.note)}</dd></div>` : ''}</dl>
  <h2>Món đã đặt</h2>${order.lines.map(lineHtml).join('')}
  <p class="dtotal"><span>Tạm tính, chưa gồm phí giao</span><b>${money(totalOf(order.lines))}</b></p>
  <a class="btn" href="#shop">Tiếp tục xem hàng</a>`;
}

/* ---------- Tìm kiếm: gõ có dấu hoặc không dấu đều được ---------- */
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const index = PRODUCTS.map(p => { const all = [p.name, CATS.find(c => c.id === p.cat).name, ...p.colors.map(k => COLORS[k][0]), p.spec['Chất liệu']].join(' ').toLowerCase().normalize('NFC'); return { p, exact: all, loose: plain(all), name: plain(p.name) } });
const hasAll = (text, words) => words.every(w => text.split(/[\s,]+/).some(x => x.startsWith(w)));
function drawSearch() {
  const raw = $('#q').value.trim().toLowerCase().normalize('NFC'), words = plain(raw).split(/\s+/).filter(Boolean);
  const accented = raw !== plain(raw);
  const r = words.length
    ? index.filter(x => accented ? hasAll(x.exact, raw.split(/\s+/)) : hasAll(x.loose, words)).sort((a, b) => hasAll(b.name, words) - hasAll(a.name, words)).map(x => x.p)
    : PRODUCTS.filter(p => p.hot).sort(sorters.hot).slice(0, 4);
  $('#q-state').textContent = !words.length ? 'Gợi ý' : r.length ? `${r.length} sản phẩm` : 'Không tìm thấy sản phẩm. Thử từ ngắn hơn, ví dụ “bát” hoặc “đèn”.';
  $('#hits').innerHTML = r.map(p => `<a href="#product-${p.id}"><img src="${img(p, p.colors[0])}" alt=""><span><b>${esc(p.name)}</b><span>${money(p.price)}</span></span></a>`).join('');
}
$('#q').oninput = drawSearch;
$('#q').onkeydown = e => { if (e.key === 'Enter') { const a = $('#hits a'); if (a && $('#q').value.trim()) a.click() } };
$('#open-search').onclick = () => { $('#q').value = ''; drawSearch(); $('#search').showModal(); $('#q').focus() };

/* ---------- Hộp thoại và menu ---------- */
$$('dialog').forEach(d => d.onclick = e => { if (e.target === d || e.target.closest('[data-close],a')) d.close() });
const cats = open => { $('#cats').hidden = !open; $('#cats-btn').setAttribute('aria-expanded', open) };
$('#cats-btn').onclick = () => cats($('#cats').hidden);
addEventListener('click', e => { if (!e.target.closest('#cats-btn') && (!e.target.closest('#cats') || e.target.closest('#cats a'))) cats(false) });
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#cats').hidden) { cats(false); $('#cats-btn').focus() } });
$('#skip').onclick = e => { e.preventDefault(); $('#main').focus() };

/* ---------- Form liên hệ: giữ bản nháp, báo lỗi tại chỗ ---------- */
const fields = ['name', 'contact', 'text'];
const draft = store.get('hien-msg', {});
fields.forEach(k => { const f = $('#f-' + k); f.value = draft?.[k] ?? ''; f.oninput = () => { store.set('hien-msg', Object.fromEntries(fields.map(x => [x, $('#f-' + x).value]))); if (f.getAttribute('aria-invalid')) check(k) } });
const rules = {
  name: v => v ? '' : 'Vui lòng nhập họ tên.',
  contact: v => /^\S+@\S+\.\S+$/.test(v) || /^(\+?84|0)\d{9}$/.test(v.replace(/[\s.-]/g, '')) ? '' : 'Nhập số điện thoại 10 số hoặc email đầy đủ.',
  text: v => v ? '' : 'Vui lòng nhập nội dung.'
};
function check(k) { const f = $('#f-' + k), m = rules[k](f.value.trim()); $('#e-' + k).textContent = m; m ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); return !m }
$('#msg').onsubmit = e => {
  e.preventDefault();
  const bad = fields.filter(k => !check(k));
  $('#msg-ok').hidden = !!bad.length;
  if (bad.length) return $('#f-' + bad[0]).focus();
  $('#msg-ok').textContent = 'Nội dung hợp lệ. Đây là bản demo nên tin nhắn chưa được gửi đi.';
};

/* ---------- Điều hướng ---------- */
history.scrollRestoration = 'manual';
const pos = {}; let here = '', byClick = false, first = true;
addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || a.id === 'skip') return; byClick = true; if (a.hash === location.hash) scrollTo(0, 0) });
function route() {
  cats(false); hideToast();
  let h = location.hash.slice(1) || 'home', view = h, title = '';
  const p = h.startsWith('product-') && byId(h.slice(8));
  if (p) { view = 'product'; title = p.name; drawProduct(p) }
  else if (h === 'shop' || CATS.some(c => h === 'shop-' + c.id)) { view = 'shop'; cat = h.slice(5); drawShop(); title = $('#shop-title').textContent }
  else if (Object.hasOwn(POLICIES, h)) { view = 'policy'; title = POLICIES[h][0]; drawPolicy(h) }
  else if (h === 'about') title = 'Giới thiệu';
  else if (h === 'contact') title = 'Liên hệ';
  else if (h === 'checkout') title = 'Đặt hàng';
  else if (h === 'done' && order) { title = 'Đã ghi nhận đơn thử'; drawDone() }
  else view = h = 'home';
  $$('[data-view]').forEach(s => s.hidden = s.dataset.view !== view);
  $$('[data-nav]').forEach(a => a.dataset.nav === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.body.classList.toggle('pdpage', view === 'product');
  if (view !== 'product') { seen?.disconnect(); $('#product').innerHTML = '' }
  document.title = title ? `${title} | ${SHOP.name}` : 'Demo cửa hàng ' + SHOP.name;
  const y = byClick ? 0 : pos[h] || 0;
  $('#header').classList.remove('up'); last = y; scrollTo(0, y);
  if (!first) $('#main').focus({ preventScroll: true });
  here = h; byClick = first = false;
}
/* Điện thoại: cuộn xuống thì ẩn hàng menu thứ hai, cuộn lên thì hiện lại */
let last = 0;
addEventListener('scroll', () => { const y = scrollY; pos[here] = y; if (Math.abs(y - last) > 6) { $('#header').classList.toggle('up', y > last && y > 90); last = y } }, { passive: true });
addEventListener('hashchange', route);
drawCart(); route();
}
