'use strict';
// Client-side app state. Lives only in memory: a reload starts a new session.
window.App = window.App || {};
{
  const listeners = new Set();

  const state = {
    data: null,                  // { content, catalog, users, delivery } from data/*.js
    cart: new Map(),             // productId -> qty, in insertion order
    simulatedSoldOut: new Set(), // STR-10 / COM-10
    lastOrder: null,             // paid order shown in the summary: { number, lines, booking, payment, address }
    booking: null,               // delivery slot held during checkout: { key, offset, from, to, fee, express, heldUntil }
    user: null,                  // simulated session: { name, email } once logged in
    address: '',                 // delivery address shown in the header, changed from the address picker
    savedAddresses: [],          // copy of data/users.js savedAddresses, edited in the address picker (this session only)
  };

  const notify = () => listeners.forEach((fn) => fn());
  const getProduct = (id) => state.data.catalog.products.find((p) => p.id === id);
  const isSoldOut = (p) => p.soldOut || state.simulatedSoldOut.has(p.id);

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
      const missing = ['content', 'catalog', 'users', 'delivery'].filter((k) => !data[k]);
      if (missing.length) throw new Error(`Dati mancanti: ${missing.join(', ')}`);
      state.data = data;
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

    simulateSoldOut() {
      const line = cartLines().find((l) => !l.soldOut);
      if (!line) return null;
      state.simulatedSoldOut.add(line.product.id);
      notify();
      return line.product;
    },

    /** Holds a delivery slot (or express delivery) for holdMinutes while the customer pays. */
    bookSlot(slot) {
      state.booking = { ...slot, heldUntil: Date.now() + state.data.delivery.holdMinutes * 60 * 1000 };
      notify();
    },

    /** Simulated payment succeeded: freezes the order for the summary and empties the cart. */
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

    // Simulated login: checks against the test account in data/users.js. No real authentication (prototype only).
    /** Returns null when the email belongs to the account, otherwise an error key. */
    checkEmail(email) {
      if (!email) return 'emailEmpty';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'emailInvalid';
      return email.toLowerCase() === state.data.users.account.email.toLowerCase() ? null : 'emailUnknown';
    },

    /** Returns null on success (and starts the session), otherwise an error key. */
    login(email, password) {
      const { account } = state.data.users;
      const error = App.store.checkEmail(email)
        || (!password ? 'passwordEmpty' : password !== account.password ? 'password' : null);
      if (error) return error;
      state.user = { name: account.name, email: account.email }; // canonical casing, not what was typed
      notify();
      return null;
    },

    /** Ends the session and drops the household's cart and order with it. */
    logout() {
      state.user = null;
      App.store.resetSession(); // notifies
    },

    resetSession() {
      state.cart.clear();
      state.simulatedSoldOut.clear();
      state.lastOrder = null;
      state.booking = null;
      notify();
    },
  };
}
