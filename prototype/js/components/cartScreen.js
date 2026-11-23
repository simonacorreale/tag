'use strict';
// <sc-cart-screen> — STR-07 / COM-09: quick review before confirming.
{
  const { h, t, AppElement } = App.dom;
  const { state, cartLines } = App.store;
  const { cartTotal } = App.cart;

  customElements.define('sc-cart-screen', class extends AppElement {
    render() {
      const lines = cartLines();
      this.className = 'screen';
      this.setAttribute('role', 'region');
      this.setAttribute('aria-labelledby', 'screen-title');

      const header = [
        h('h1', { id: 'screen-title', tabindex: '-1' }, t('cart.title')),
        h('p', { class: 'lead' }, t('cart.intro')),
      ];

      if (lines.length === 0) {
        return [
          header,
          h('sc-empty-state', { text: t('cart.empty'), actionLabel: t('cart.emptyAction'), actionHref: '#/lista' }),
          h('sc-test-tool'),
        ];
      }

      return [
        header,
        lines.some((l) => l.soldOut) && h('sc-notice', { kind: 'warning', text: t('cart.soldOutWarning') }),
        state.data.catalog.departments
          .map((d) => ({ d, items: lines.filter((l) => l.product.department === d.id) }))
          .filter(({ items }) => items.length)
          .map(({ d, items }) =>
            h('section', { class: 'dept', 'aria-labelledby': `dept-${d.id}` },
              h('h2', { class: 'dept__title', id: `dept-${d.id}` }, d.name),
              h('ul', { class: 'rows' }, items.map((line) => h('li', {}, h('sc-cart-row', { line })))))),
        h('sc-test-tool'),
        h('sc-total-bar', { total: cartTotal(lines), canConfirm: lines.some((l) => !l.soldOut) }),
      ];
    }
  });
}
