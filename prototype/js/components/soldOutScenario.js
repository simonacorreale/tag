'use strict';
// RQ-14 / COM-10: after a few interactions with the cart, one of its products sells out on its own, as it can in a real service.
// When and how: data/scenario.js. It happens once per order and never interrupts typing, an open dialog, the login or the checkout.
{
  const { t } = App.dom;
  const { state, subscribe, cartLines, markSoldOut } = App.store;
  const { announce } = App.announcer;

  let actions = 0;
  let lastCart = '[]';
  let counted = false; // changes made by one gesture (a whole list turned into a cart) count once
  let timer = null;

  const isOver = () => state.sessionSoldOut.size > 0;

  const isBusy = () =>
    /^#\/(accedi|cassa|riepilogo)/.test(location.hash)
    || Boolean(document.activeElement?.matches('input, textarea, select'))
    || Boolean(document.querySelector('dialog[open]:not(.cart-drawer)'));

  /** The oldest product in the cart that has alternatives, so the substitution can be tried too. */
  function pickProduct() {
    const products = cartLines().filter((l) => !l.soldOut).map((l) => l.product);
    if (products.length < state.data.scenario.soldOut.minProducts) return null;
    const { optionsFor } = customElements.get('sc-substitute-picker');
    return products.find((p) => optionsFor(p).length > 0) ?? products[0];
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const product = isOver() ? null : pickProduct();
      if (!product) return; // the next interaction tries again
      if (isBusy()) { schedule(); return; }
      markSoldOut(product.id);
      const drawer = document.querySelector('sc-cart-drawer');
      announce(t('cart.soldOutNow', { name: product.name }),
        drawer.isOpen ? undefined : { label: t('cart.soldOutOpen'), run: () => drawer.open('nav-cart-pill') });
    }, state.data.scenario.soldOut.delayMs);
  }

  function countAction() {
    if (counted || isOver()) return;
    counted = true;
    queueMicrotask(() => { counted = false; });
    actions += 1;
    const { afterActions } = state.data.scenario.soldOut;
    if (afterActions > 0 && actions >= afterActions) schedule(); // 0 turns the scenario off
  }

  subscribe(() => {
    const cart = JSON.stringify([...state.cart]);
    if (cart === lastCart) return;
    lastCart = cart;
    if (state.cart.size === 0) { actions = 0; clearTimeout(timer); return; }
    countAction();
  });
  document.addEventListener('app:cart-open', countAction);
}
