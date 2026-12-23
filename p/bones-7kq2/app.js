{
const $ = s => document.querySelector(s), money = n => '$' + n;
const byKey = k => ITEMS.find(x => x.k === k);
const pic = (x, cls = '') => `<img src="img/${x.i}.webp" alt="${x.a}" loading="lazy" width="900" height="900" class="${cls}">`;
let bag = [];

// stones
const tabs = $('#tabs');
tabs.innerHTML = STONES.map((s, i) => `<button type="button" role="tab" id="t${i}" aria-controls="match" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${s.n}</button>`).join('');
const pickStone = (i, focus) => {
  const s = STONES[i], x = byKey(s.k);
  [...tabs.children].forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
  const on = tabs.children[i];
  if (focus) on.focus({preventScroll: true});
  if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({left: on.offsetLeft - 20, behavior: 'smooth'});
  $('#stones').style.setProperty('--tone', s.c);
  $('#match').setAttribute('aria-labelledby', 't' + i);
  $('#match').innerHTML = `${pic(s.i ? {...x, i: s.i} : x)}<p>${s.s}</p><h3>${x.n}</h3><div class="row"><button class="btn" type="button" data-add="${x.k}">Add to bag, ${money(x.p)}</button><button class="link" type="button" data-open="${x.k}">See details</button></div>`;
  Gem.set(i);
};
tabs.addEventListener('click', e => { const i = [...tabs.children].indexOf(e.target.closest('button')); if (i >= 0) pickStone(i); });
tabs.addEventListener('keydown', e => {
  const n = STONES.length, c = [...tabs.children].indexOf(document.activeElement);
  const to = {ArrowDown: c + 1, ArrowRight: c + 1, ArrowUp: c - 1, ArrowLeft: c - 1, Home: 0, End: n - 1}[e.key];
  if (to !== undefined) { e.preventDefault(); pickStone((to + n) % n, true); }
});
pickStone(0);

// grid
const FILTERS = [['All', () => true], ['Necklaces', x => x.t.includes('Necklaces')], ['Pendants', x => x.t.includes('Pendants')], ['Earrings', x => x.t.includes('Earrings')], ['Rings', x => x.t.includes('Rings')], ['Vintage', x => x.t.includes('Vintage')], ['$75 and under', x => x.p <= 75]];
$('#filters').innerHTML = FILTERS.map((f, i) => `<button type="button" aria-pressed="${!i}">${f[0]}</button>`).join('');
const showGrid = i => {
  const list = ITEMS.filter(x => (i ? true : !x.hide) && FILTERS[i][1](x));
  $('#count').textContent = i ? `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}` : `${list.length} pieces from the shop`;
  $('#grid').innerHTML = list.map(x => `<li class="card${x.big && !i ? ' big' : ''}"><button class="open" type="button" data-open="${x.k}"><span class="ph">${pic(x)}${x.i2 ? `<img class="alt" src="img/${x.i2}.webp" alt="" loading="lazy">` : ''}</span><span class="nm">${x.n}</span></button><div class="ft"><span class="pr">${money(x.p)}</span><button class="add" type="button" data-add="${x.k}" aria-label="Add to bag: ${x.n}">Add to bag</button></div></li>`).join('');
};
$('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const all = [...$('#filters').children]; all.forEach(o => o.setAttribute('aria-pressed', o === b)); showGrid(all.indexOf(b)); });
showGrid(0);

// pendant versions
const duo = [{k: 'bar0', n: 'Five-stone bar pendant, Diamond', p: 125, i: 'bar-pendant', a: 'Bar pendant with a sparkling frame'}, {k: 'bar1', n: 'Five-stone bar pendant, Gemstone', p: 100, i: 'bar-pendant-2', a: 'Bar pendant with a plain gold frame'}];
let ver = 0;
$('.switch').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ver = +b.dataset.v; [...$('.switch').children].forEach(o => o.setAttribute('aria-pressed', o === b)); $('.duo').classList.toggle('two', !!ver); $('#duoP').textContent = money(duo[ver].p); });
$('#duoAdd').addEventListener('click', () => add(duo[ver]));

// bag and quick view
const dlg = d => { if (!d.open) d.showModal(); };
const drawBag = () => {
  const total = bag.reduce((s, x) => s + x.p, 0);
  $('#bagCount').textContent = bag.length;
  $('#bagOpen').setAttribute('aria-label', `Bag, ${bag.length} ${bag.length === 1 ? 'item' : 'items'}`);
  $('#bagBody').innerHTML = bag.length ? bag.map((x, i) => `<div class="li">${pic(x)}<div><b>${x.n}</b><button type="button" data-out="${i}" aria-label="Remove ${x.n}">Remove</button></div><span class="pr">${money(x.p)}</span></div>`).join('') + `<p class="tot"><span>Total</span><span class="pr">${money(total)}</span></p><p>${total > 100 ? 'Your order ships free.' : `Add ${money(101 - total)} more to get free shipping.`}</p><button class="btn" type="button" id="pay">Check out</button><p class="note" id="payNote" role="status"></p>` : '<p>Nothing in here yet. Pick a stone you like and start there.</p><button class="btn" type="button" data-close data-go="#finds">Shop the jewelry</button>';
};
const add = x => { if (!bag.some(b => b.k === x.k)) bag.push(x); drawBag(); $('#view').close(); dlg($('#bag')); };
const view = x => {
  $('#viewBody').innerHTML = `${pic(x)}<div class="vt"><h2 id="vName">${x.n}</h2><p class="price">${money(x.p)}</p><p>${x.d}</p><button class="btn" type="button" data-add="${x.k}">Add to bag</button><p>Ships within two business days, with tracking and insurance. 30-day returns.</p></div>`;
  dlg($('#view'));
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add],[data-open],[data-out],[data-close],#pay');
  if (e.target.matches('dialog')) { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close(); return; }
  if (!b) return;
  if (b.dataset.add) add(byKey(b.dataset.add));
  else if (b.dataset.open) view(byKey(b.dataset.open));
  else if (b.dataset.out) { bag.splice(+b.dataset.out, 1); drawBag(); $('#bag .x').focus(); }
  else if (b.id === 'pay') $('#payNote').textContent = 'This is a concept, so checkout is off. On the real site this goes to your Shopify checkout.';
  else { b.closest('dialog').close(); if (b.dataset.go) $(b.dataset.go).scrollIntoView(); }
});
$('#bagOpen').addEventListener('click', () => dlg($('#bag')));
drawBag();

$('#news').addEventListener('submit', e => { e.preventDefault(); $('#newsMsg').textContent = 'This is a concept, so your email was not saved.'; });
}
