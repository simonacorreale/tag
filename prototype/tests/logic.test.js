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

  test('COM-04/05: "detersivo" (10) + formato 1,5 l + ordine €/l', () => {
    const all = Object.values(groupResults(products, 'detersivo', bought)).flat();
    assert(all.length === 10, `trovati ${all.length}`);
    const out = applyCriteria(all, { format: '1,5 l', sort: 'unitAsc' });
    assert(same(out.map((p) => p.unitPrice), [2.6, 3.0, 3.4]), out.map((p) => p.unitPrice));
    assert(applyCriteria(all, {}).length === 10, 'senza criteri tornano tutti');
    assert(applyCriteria(products, { loose: true }).every((p) => p.loose) && applyCriteria(products, { loose: true }).length > 0, 'solo sfusi');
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

  test('Reparti: ogni prodotto ha reparto e sottocategoria esistenti, nessuna voce è vuota, le promozioni scontano', () => {
    const { inDepartment, discount } = App.search;
    const { departments } = APP_DATA.catalog;
    assert(departments.length === 15 && departments[0].id === 'promozioni' && departments[1].id === 'top-seller', 'ordine dei reparti');
    assert(new Set(products.map((p) => p.id)).size === products.length, 'id doppi');
    products.forEach((p) => {
      const dept = departments.find((d) => d.id === p.department && !d.only);
      assert(dept?.subcategories.some((s) => s.id === p.subcategory), `${p.id}: ${p.department}/${p.subcategory}`);
      if (p.variantOf) {
        const base = byId(p.variantOf);
        assert(base && p.name === base.name && p.format === base.format && p.brand !== base.brand, `${p.id}: variante`);
      }
      if (p.oldPrice) assert(discount(p) > 0, `${p.id}: sconto`);
    });
    departments.forEach((d) => {
      assert(products.some((p) => inDepartment(p, d)), `vuoto: ${d.id}`);
      (d.subcategories ?? []).forEach((s) => assert(products.filter((p) => inDepartment(p, d, s.id)).length > 1, `meno di 2 prodotti: ${d.id}/${s.id}`));
    });
  });

  test('Accesso: un errore per campo, poi sessione con i dati dell’account', () => {
    const { state, login, logout } = App.store;
    state.data = APP_DATA;
    state.accounts = [APP_DATA.users.account];
    const { email, password, name } = APP_DATA.users.account;
    assert(same(login({ email: '', password: '' }), { email: 'emailEmpty', password: 'passwordEmpty' }), 'campi vuoti');
    assert(login({ email: 'a@b', password }).email === 'emailInvalid' && login({ email: 'x@y.it', password }).email === 'emailUnknown', 'email');
    assert(login({ email, password: 'no' }).password === 'passwordWrong' && !state.user, 'password');
    assert(same(login({ email: ` ${email.toUpperCase()} `, password }), {}) && same(state.user, { name, email }), JSON.stringify(state.user));
    logout();
    assert(state.user === null, 'uscita');
  });

  test('Registrazione: controlla i campi, rifiuta un’email già usata, poi permette di rientrare', () => {
    const { state, register, login, logout } = App.store;
    state.data = APP_DATA;
    state.accounts = [APP_DATA.users.account];
    assert(same(register({ name: ' ', email: 'x', password: 'corta' }), { name: 'nameEmpty', email: 'emailInvalid', password: 'passwordShort' }), 'errori');
    assert(register({ name: 'Eva', email: APP_DATA.users.account.email, password: 'lunghissima' }).email === 'emailTaken', 'email già usata');
    const eva = { name: 'Eva', email: 'eva@esempio.it', password: 'lunghissima' };
    assert(same(register(eva), {}) && state.user.name === 'Eva', 'creazione');
    logout();
    assert(same(login(eva), {}) && state.user.email === eva.email, 'rientro');
    logout();
  });

  test('Prenotazione: fasce passate, complete, ultimi posti e prezzo minimo del giorno', () => {
    const { slotsFor, dayFrom, expressAvailable } = App.delivery;
    const cfg = APP_DATA.delivery;
    const at = (h, m = 0) => new Date(2026, 11, 10, h, m);
    const today = slotsFor(0, at(9, 0), cfg); // 9:00 + 90 min di preavviso: le fasce delle 8 e delle 10 sono passate
    assert(today[0].status === 'past' && today[1].status === 'past' && today[2].status === 'open', today.map((s) => s.status).join());
    assert(today.find((s) => s.from === '18:00').status === 'full' && today.find((s) => s.from === '20:00').status === 'few', 'stati');
    assert(dayFrom(0, at(9), cfg) === 1.9, 'fascia verde più economica');
    assert(dayFrom(5, at(9), cfg) === null, 'giorno tutto completo');
    assert(dayFrom(0, at(21, 30), cfg) === null, 'sera: oggi non resta nulla');
    assert(expressAvailable(at(12), cfg) && !expressAvailable(at(22), cfg), 'consegna rapida solo negli orari');
  });

  test('Pagamento: controllo del numero, scadenza, CVC, esito delle carte di prova', () => {
    const { isCompleteCardNumber, validateCard, cardResult, formatCardNumber, formatExpiry, cardBrand } = App.delivery;
    const cfg = APP_DATA.delivery;
    const now = new Date(2026, 11, 10);
    assert(isCompleteCardNumber('1234 5678 9012 3456') && isCompleteCardNumber('3712 3456 7890 1234'), '16 cifre qualsiasi');
    assert(!isCompleteCardNumber('1234 5678 9012 345') && isCompleteCardNumber('371234567890123'), '15 cifre solo American Express');
    assert(validateCard({ number: '1234', expiry: '12/28', cvc: '123', name: 'Giulia Rossi' }, now).number === 'numberInvalid', 'numero incompleto');
    assert(formatCardNumber('4242424242424242') === '4242 4242 4242 4242' && formatExpiry('1228') === '12/28', 'formato');
    assert(cardBrand('4242') === 'Visa' && cardBrand('5555') === 'Mastercard', 'circuito');
    const ok = { number: '4242 4242 4242 4242', expiry: '12/28', cvc: '123', name: 'Giulia Rossi' };
    assert(same(validateCard(ok, now), {}), JSON.stringify(validateCard(ok, now)));
    assert(validateCard({ ...ok, expiry: '12/26' }, now).expiry === undefined, 'valida fino a fine mese');
    assert(validateCard({ ...ok, expiry: '11/26' }, now).expiry === 'expiryPast', 'scaduta');
    assert(validateCard({ ...ok, expiry: '13/28' }, now).expiry === 'expiryInvalid', 'mese 13');
    assert(same(Object.keys(validateCard({ number: '', expiry: '', cvc: '', name: ' ' }, now)), ['number', 'expiry', 'cvc', 'name']), 'tutti vuoti');
    assert(cardResult('4000000000000002', cfg) === 'declined' && cardResult('5555555555554444', cfg) === 'ok', 'esiti');
  });

  test('Sostituti: stesso tipo e disponibili; prima lo stesso prodotto di altra marca, poi parole in comune', () => {
    const { substitutes, carriedQty } = App.cart;
    const soldOut = (p) => p.soldOut;
    const subs = (id) => substitutes(byId(id), products, { isSoldOut: soldOut, bought }).map((p) => p.id);
    const wash = subs('p26'); // detersivo lavatrice: prima gli altri "lavatrice liquido", mai i pavimenti (esaurito)
    assert(same([...wash].sort(), ['p27', 'p28', 'p29']), wash.join()); // niente piatti né pavimenti (esaurito)
    assert(wash.at(-1) === 'p29', `prima le altre marche, poi Bianco Puro 3 l: ${wash.join()}`);
    assert(subs('p10').every((id) => byId(id).type === 'latte') && !subs('p10').includes('p12'), 'latte: solo latte disponibile');
    assert(subs('p01').length === 2 && subs('p01').every((id) => byId(id).variantOf === 'p01'), 'arance: lo stesso prodotto di altre marche');
    assert(same(subs('p33').sort(), ['p33-b', 'p33-c']), 'lime: solo le altre marche');
    assert(carriedQty(byId('p01'), byId('p02'), 5) === 5 && carriedQty(byId('p07'), byId('p08'), 5) === 1, 'quantità');
  });

  test('Sostituzione nel carrello: stessa posizione, somma se già presente, annullabile', () => {
    const { state, replaceInCart } = App.store;
    state.data = APP_DATA;
    state.cart = new Map([['p01', 2], ['p10', 1], ['p18', 3]]);
    const undo = replaceInCart('p10', 'p11', 1);
    assert(same([...state.cart], [['p01', 2], ['p11', 1], ['p18', 3]]), JSON.stringify([...state.cart]));
    undo();
    assert(same([...state.cart], [['p01', 2], ['p10', 1], ['p18', 3]]), 'annulla');
    replaceInCart('p01', 'p18', 2);
    assert(same([...state.cart], [['p18', 5], ['p10', 1]]), JSON.stringify([...state.cart]));
    state.cart = new Map();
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
