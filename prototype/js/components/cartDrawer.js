'use strict';
// <sc-cart-drawer> — STR-07 / COM-09, styleguide 3.17: the cart opens as a side drawer over any screen, logged in or not.
// Header: title + count + ✕ · scrolling rows by department, sold-out notice, test tool · sticky total bar with "Conferma l'ordine".
// A native <dialog> created once (never moved: that would end its modal state); redrawn on every store change while open.
{
  const { h, t, focusById, AppElement } = App.dom;
  const { state, cartLines, cartCount, subscribe } = App.store;
  const { cartTotal } = App.cart;

  // preventScroll: the <dialog> sits at the end of <body>
  const focus = (id) => document.getElementById(id)?.focus({ preventScroll: true });
  // toasts (with "Annulla") and screen-reader status must live inside the modal, or they are inert under it
  const LIVE_REGIONS = ['toast', 'sr-status'];

  let openerId = null;

  customElements.define('sc-cart-drawer', class extends AppElement {
    connectedCallback() {
      subscribe(() => { if (this.dialog?.open) this.update(); });
      // navigating (e.g. "Conferma l'ordine" → riepilogo) closes it; the new screen's title takes the focus, not the opener
      window.addEventListener('hashchange', () => { if (this.dialog?.open) { openerId = null; this.close(); } });
    }

    /** Called by the header pill, the nav and the footer; opener gets the focus back on close. */
    open(opener = document.activeElement?.id) {
      openerId = opener || 'nav-cart-pill';
      this.update();
      LIVE_REGIONS.forEach((id) => this.dialog.append(document.getElementById(id)));
      this.dialog.showModal();
      focus('cart-close');
    }

    close() { if (this.dialog?.open) this.dialog.close(); }

    update() {
      if (!this.dialog) {
        this.dialog = h('dialog', {
          class: 'cart-drawer', 'aria-labelledby': 'cart-title',
          onclose: () => {
            LIVE_REGIONS.forEach((id) => document.body.append(document.getElementById(id)));
            focus(openerId);
          },
          onclick: (e) => { if (e.target === e.currentTarget) this.close(); }, // click on the backdrop
        });
        this.append(this.dialog);
      }
      const keepId = this.dialog.contains(document.activeElement) ? document.activeElement.id : null;
      const scroll = this.querySelector('.cart-drawer__scroll')?.scrollTop ?? 0;
      const regions = LIVE_REGIONS.map((id) => this.dialog.querySelector(`#${id}`)).filter(Boolean);
      this.dialog.replaceChildren(...[this.render()].flat().filter(Boolean), ...regions);
      this.querySelector('.cart-drawer__scroll').scrollTop = scroll;
      if (keepId && !focusById(keepId)) focus('cart-close'); // a removed row hands focus to the header
    }

    render() {
      const lines = cartLines();
      const count = cartCount();

      const head = h('div', { class: 'cart-drawer__head' },
        h('div', {},
          h('h2', { id: 'cart-title' }, t('cart.title')),
          h('p', { class: 'cart-drawer__count' }, t('cart.count', { count }))),
        h('button', {
          class: 'btn btn--icon cart-drawer__close', type: 'button', id: 'cart-close', 'aria-label': t('cart.close'),
          onclick: () => this.close(),
        }, h('span', { 'aria-hidden': 'true' }, '✕')));

      if (lines.length === 0) {
        return [head, h('div', { class: 'cart-drawer__scroll' },
          h('sc-empty-state', { text: t('cart.empty'), actionLabel: t('cart.emptyAction'), actionHref: '#/lista' }),
          h('sc-test-tool'))];
      }

      return [
        head,
        h('div', { class: 'cart-drawer__scroll' },
          h('p', { class: 'lead' }, t('cart.intro')),
          lines.some((l) => l.soldOut) && h('sc-notice', { kind: 'warning', text: t('cart.soldOutWarning') }),
          state.data.catalog.departments
            .map((d) => ({ d, items: lines.filter((l) => l.product.department === d.id) }))
            .filter(({ items }) => items.length)
            .map(({ d, items }) =>
              h('section', { class: 'dept', 'aria-labelledby': `dept-${d.id}` },
                h('h3', { class: 'dept__title', id: `dept-${d.id}` }, d.name),
                h('ul', { class: 'rows' }, items.map((line) => h('li', {}, h('sc-cart-row', { line })))))),
          h('sc-test-tool')),
        h('sc-total-bar', { total: cartTotal(lines), canConfirm: lines.some((l) => !l.soldOut) }),
      ];
    }
  });
}
