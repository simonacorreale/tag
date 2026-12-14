'use strict';
// Client-side app state. Lives only in memory: a reload starts a new session.
window.App = window.App || {};
{
  const MIN_PASSWORD = 8;
  const listeners = new Set();

  const state = {
    data: null,                  // { content, catalog, users, delivery, scenario } from data/*.js
    cart: new Map(),             // productId -> qty, in insertion order
    sessionSoldOut: new Set(),   // products that sold out during the session (COM-10)
    lastOrder: null,             // paid order shown in the summary: { number, lines, booking, payment, address }
    booking: null,               // delivery slot held during checkout: { key, offset, from, to, fee, express, heldUntil }
    accounts: [],                // { name, email, password }: the one in data/users.js plus those created in this session
    user: null,                  // { name, email } once logged in
    address: '',                 // delivery address shown in the header, changed from the address picker
    savedAddresses: [],          // copy of data/users.js savedAddresses, edited in the address picker (this session only)
  };

  const notify = () => listeners.forEach((fn) => fn());
  const getProduct = (id) => state.data.catalog.products.find((p) => p.id === id);
  const isSoldOut = (p) => p.soldOut || state.sessionSoldOut.has(p.id);

  // accounts live in memory only: no real authentication (prototype)
  const sameEmail = (a, b) => a.toLowerCase() === b.toLowerCase();
  const findAccount = (email) => state.accounts.find((a) => sameEmail(a.email, email));
  const emailError = (email) => {
    if (!email) return 'emailEmpty';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? null : 'emailInvalid';
  };
  /** Keeps only the fields that have an error. */
  const onlyErrors = (errors) => Object.fromEntries(Object.entries(errors).filter(([, error]) => error));

  function startSession({ name, email }) {
    state.user = { name, email };
    notify();
  }

  function cartLines() {
    return [...state.cart].map(([id, qty]) => {
      const product = getProduct(id);
      return { product, qty, soldOut: isSoldOut(product) };
    });
  }

  App.store = {
    state,
    notify,
    getProduct,
    isSoldOut,
    cartLines,
    subscribe: (fn) => listeners.add(fn),
    boughtIds: () => new Set(state.data.users.household.history.map((h) => h.productId)),
    cartCount: () => state.cart.size,

    /** Data files register themselves in window.APP_DATA; a missing one is a load error. */
    loadData() {
      const data = window.APP_DATA || {};
      const missing = ['content', 'catalog', 'users', 'delivery', 'scenario'].filter((k) => !data[k]);
      if (missing.length) throw new Error(`Dati mancanti: ${missing.join(', ')}`);
      state.data = data;
      state.accounts = [data.users.account];
      state.address = data.users.household.address;
      state.savedAddresses = data.users.household.savedAddresses.map((a) => ({ ...a }));
    },

    setAddress(address) {
      state.address = address;
      notify();
    },

    /** Adds (index null) or replaces a saved address; keeps the delivery address in step when the edited one is in use. */
    saveAddress(index, entry) {
      if (index == null) state.savedAddresses.unshift(entry);
      else {
        const was = App.store.addressText(state.savedAddresses[index]);
        state.savedAddresses[index] = entry;
        if (state.address === was) state.address = App.store.addressText(entry);
      }
      notify();
    },

    addressText: (a) => `${a.street}, ${a.number}`,

    addToCart(id, qty = 1) {
      if (isSoldOut(getProduct(id))) return false; // COM-06
      state.cart.set(id, (state.cart.get(id) || 0) + qty);
      notify();
      return true;
    },

    setQty(id, qty) {
      if (qty < 1) return;
      state.cart.set(id, qty);
      notify();
    },

    /** Returns a restore function for the undo action (COM-08). */
    removeFromCart(id) {
      const entries = [...state.cart];
      state.cart.delete(id);
      notify();
      return () => {
        state.cart = new Map(entries); // keeps the original row position
        notify();
      };
    },

    /** Puts newId in place of oldId, at the same row position; returns a restore function for the undo action. */
    replaceInCart(oldId, newId, qty) {
      const entries = [...state.cart];
      const next = new Map();
      for (const [id, n] of entries) {
        if (id === oldId) next.set(newId, (state.cart.get(newId) || 0) + qty);
        else if (id !== newId) next.set(id, n);
        else if (!state.cart.has(oldId)) next.set(id, n);
      }
      state.cart = next;
      notify();
      return () => {
        state.cart = new Map(entries);
        notify();
      };
    },

    /** Removes all sold-out products from the cart. */
    removeSoldOut() {
      for (const [id] of state.cart) {
        if (isSoldOut(getProduct(id))) {
          state.cart.delete(id);
        }
      }
      notify();
    },

    markSoldOut(id) {
      state.sessionSoldOut.add(id);
      notify();
    },

    /** Holds a delivery slot (or express delivery) for holdMinutes while the customer pays. */
    bookSlot(slot) {
      const holdMs = (state.data?.delivery?.holdMinutes || 20) * 60 * 1000;
      state.booking = { ...slot, heldUntil: slot.heldUntil || (Date.now() + holdMs) };
      state.bookingExpired = false;
      notify();
    },

    /** Payment accepted: freezes the order for the summary and empties the cart. */
    placeOrder(payment) {
      state.lastOrder = {
        number: `AZ-${String(Math.floor(Math.random() * 90000) + 10000)}`,
        lines: cartLines().filter((l) => !l.soldOut),
        booking: state.booking,
        payment,
        address: state.address,
      };
      state.booking = null;
      state.cart.clear();
      notify();
    },

    /** Starts the session, or returns the errors as { field: errorKey }; empty object on success. */
    login({ email, password }) {
      const address = email.trim();
      const errors = onlyErrors({ email: emailError(address), password: password ? null : 'passwordEmpty' });
      if (Object.keys(errors).length) return errors;
      const account = findAccount(address);
      if (!account) return { email: 'emailUnknown' };
      if (account.password !== password) return { password: 'passwordWrong' };
      startSession(account); // canonical casing, not what was typed
      return {};
    },

    /** Creates an account and starts its session; same return value as login(). */
    register({ name, email, password }) {
      const account = { name: name.trim(), email: email.trim(), password };
      const errors = onlyErrors({
        name: account.name ? null : 'nameEmpty',
        email: emailError(account.email) ?? (findAccount(account.email) ? 'emailTaken' : null),
        password: !password ? 'passwordEmpty' : password.length < MIN_PASSWORD ? 'passwordShort' : null,
      });
      if (Object.keys(errors).length) return errors;
      state.accounts.push(account);
      startSession(account);
      return {};
    },

    /** Ends the session and drops the household's cart and order with it. */
    logout() {
      state.user = null;
      App.store.resetSession(); // notifies
    },

    resetSession() {
      state.cart.clear();
      state.sessionSoldOut.clear();
      state.lastOrder = null;
      state.booking = null;
      notify();
    },
  };
}
