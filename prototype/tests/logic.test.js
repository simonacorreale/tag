'use strict';
// Open tests/index.html in the browser: runs the spec's logic examples on the real data files.
{
const { groupResults, applyCriteria, transformList } = App.search;
const { estimateLoose, cartTotal } = App.cart;
const { products } = APP_DATA.catalog;
const { history } = APP_DATA.users.household;
const bought = new Set(history.map((h) => h.productId));
const byId = (id) => products.find((p) => p.id === id);
const names = (list) => list.map((p) => p.name);

function assert(ok, msg) { if (!ok) throw new Error(msg); }
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('COM-02: lista → carrello dallo storico, voce sconosciuta "da scegliere"', () => {
  const rows = transformList('latte\n pane \n\nlimoni', history);
  assert(same(rows.map((r) => [r.item, r.productId]), [['latte', 'p10'], ['pane', 'p16'], ['limoni', null]]), JSON.stringify(rows));
});

test('COM-03: "arancia" → Già comprati, Il prodotto, Contiene la parola', () => {
  const g = groupResults(products, 'arancia', bought);
  assert(same(names(g.bought), ['Arance Tarocco']), names(g.bought));
  assert(g.product.length >= 2 && g.product.every((p) => p.type === 'arancia'), names(g.product));
  assert(names(g.contains).includes("Succo d'arancia 100%"), 'succo');
  assert(names(g.contains).includes("Cioccolato fondente all'arancia"), 'cioccolato');
});

test('COM-04/05: "detersivo" (6) + formato 1,5 l + ordine €/l', () => {
  const all = Object.values(groupResults(products, 'detersivo', bought)).flat();
  assert(all.length === 6, `trovati ${all.length}`);
  const out = applyCriteria(all, { format: '1,5 l', sort: 'unitAsc' });
  assert(same(out.map((p) => p.unitPrice), [2.6, 3.0, 3.4]), out.map((p) => p.unitPrice));
  assert(applyCriteria(all, {}).length === 6, 'senza criteri tornano tutti');
});

test('COM-07: 3 mele × 180 g a 2,50 €/kg', () => {
  const r = estimateLoose({ avgWeightG: 180, unitPrice: 2.5 }, 3);
  assert(same(r, { grams: 540, price: 1.35 }), JSON.stringify(r));
});

test('COM-09: totale senza esauriti, sfusi a prezzo stimato', () => {
  const total = cartTotal([
    { product: byId('p10'), qty: 2, soldOut: false },
    { product: byId('p04'), qty: 3, soldOut: false },
    { product: { price: 3, loose: false }, qty: 1, soldOut: true },
  ]);
  assert(total === 3.75, total);
});

test('Dati: lo storico punta a prodotti esistenti, ogni sfuso ha un peso medio', () => {
  history.forEach((h) => assert(byId(h.productId), h.productId));
  products.filter((p) => p.loose).forEach((p) => assert(p.avgWeightG > 0, p.id));
  assert(products.some((p) => p.soldOut), 'serve almeno un esaurito');
});

test('Login simulato: un errore per passo, poi sessione con i dati dell’account', () => {
  const { state, checkEmail, login, logout } = App.store;
  state.data = APP_DATA;
  const { email, password, name } = APP_DATA.users.account;
  assert(checkEmail('') === 'emailEmpty' && checkEmail('a@b') === 'emailInvalid' && checkEmail('x@y.it') === 'emailUnknown', 'email');
  assert(login(email, '') === 'passwordEmpty' && login(email, 'no') === 'password' && !state.user, 'password');
  assert(login(email.toUpperCase(), password) === null && same(state.user, { name, email }), JSON.stringify(state.user));
  logout();
  assert(state.user === null, 'logout');
});

const list = document.getElementById('results');
let failed = 0;
for (const [name, fn] of tests) {
  const li = document.createElement('li');
  try { fn(); li.className = 'ok'; li.textContent = name; }
  catch (e) { failed++; li.className = 'ko'; li.textContent = `${name} — ${e.message}`; }
  list.append(li);
}
document.getElementById('summary').textContent = `${tests.length - failed}/${tests.length} superati`;
}
