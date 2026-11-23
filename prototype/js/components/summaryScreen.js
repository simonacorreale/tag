'use strict';
// <sc-summary-screen> — STR-08 / COM-11: confirmed order and "Nuova spesa".
{
  const { h, t, money, AppElement } = App.dom;
  const { state, resetSession } = App.store;
  const { cartTotal } = App.cart;
  const { resetList } = App.listScreen;

  customElements.define('sc-summary-screen', class extends AppElement {
    render() {
      const lines = state.lastOrder;
      if (!lines) {
        location.replace('#/carrello');
        return null;
      }

      this.className = 'screen screen--sheet';
      this.setAttribute('role', 'region');
      this.setAttribute('aria-labelledby', 'screen-title');

      return [
        h('h1', { id: 'screen-title', tabindex: '-1' },
          h('span', { 'aria-hidden': 'true' }, '✓ '), t('summary.title')),
        h('p', { class: 'lead' }, t('summary.intro')),
        h('ul', { class: 'rows' }, lines.map((line) => h('li', {}, h('sc-cart-row', { line, compact: true })))),
        lines.some((l) => l.product.loose) && h('sc-notice', { text: t('summary.looseNote') }),
        h('p', { class: 'summary-total' }, h('span', {}, t('summary.total')), h('strong', {}, money(cartTotal(lines)))),
        h('button', {
          class: 'btn btn--primary', type: 'button', id: 'new-order',
          onclick: () => { resetSession(); resetList(); location.hash = '#/lista'; },
        }, t('summary.newOrder')),
      ];
    }
  });
}
