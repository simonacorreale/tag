'use strict';
// <sc-summary-screen> — STR-08 / COM-11: paid order (number, when, where, payment) and "Nuova spesa".
{
  const { h, t, money, AppElement } = App.dom;
  const { state, resetSession } = App.store;
  const { cartTotal } = App.cart;
  const { resetList } = App.listScreen;

  customElements.define('sc-summary-screen', class extends AppElement {
    render() {
      const order = state.lastOrder;
      if (!order) {
        location.replace('#/carrello'); // no order yet: back to the cart
        return null;
      }

      const { lines, booking, payment, address, number } = order;
      const subtotal = cartTotal(lines);
      this.className = 'screen screen--sheet';
      this.setAttribute('role', 'region');
      this.setAttribute('aria-labelledby', 'screen-title');

      const fact = (icon, label, value) => h('div', { class: 'summary-fact' },
        h('span', { class: 'summary-fact__icon', 'aria-hidden': 'true' }, icon),
        h('dt', {}, label), h('dd', {}, value));

      return [
        h('h1', { id: 'screen-title', tabindex: '-1' },
          h('span', { 'aria-hidden': 'true' }, '✓ '), t('summary.title')),
        h('p', { class: 'lead' }, t('summary.intro')),
        h('p', { class: 'summary-number' }, t('summary.number', { number })),
        h('dl', { class: 'summary-facts' },
          fact('🗓', t('summary.when'), App.checkout.slotText(booking)),
          fact('📍', t('summary.where'), address),
          fact(payment.method === 'card' ? '💳' : '🏠', t('summary.payment'),
            payment.method === 'card' ? t('summary.paidCard', payment) : t('summary.paidCod'))),
        h('ul', { class: 'rows' }, lines.map((line) => h('li', {}, h('sc-cart-row', { line, compact: true })))),
        lines.some((l) => l.product.loose) && h('sc-notice', { text: t('summary.looseNote') }),
        h('p', { class: 'summary-line' }, h('span', {}, t('summary.subtotal')), h('span', {}, money(subtotal))),
        h('p', { class: 'summary-line' }, h('span', {}, t('summary.deliveryFee')), h('span', {}, money(booking.fee))),
        h('p', { class: 'summary-total' }, h('span', {}, t('summary.total')), h('strong', {}, money(subtotal + booking.fee))),
        h('button', {
          class: 'btn btn--primary', type: 'button', id: 'new-order',
          onclick: () => { resetSession(); resetList(); location.hash = '#/lista'; },
        }, t('summary.newOrder')),
      ];
    }
  });
}
