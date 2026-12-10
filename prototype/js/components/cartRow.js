'use strict';
// <sc-cart-row> — styleguide 3.6 / STR-07 / COM-08 / PRE-09: one line per product.
// compact = summary line: no stepper, no remove.
{
  const { h, t, money, focusById, AppElement } = App.dom;
  const { cartLines, setQty, removeFromCart } = App.store;
  const { cartTotal, linePrice } = App.cart;
  const { estimateText } = App.qtyStepper;
  const { announce, say } = App.announcer;

  customElements.define('sc-cart-row', class extends AppElement {
    line = null; // { product, qty, soldOut }
    compact = false;

    render() {
      const { product, qty, soldOut } = this.line;
      const price = money(linePrice(product, qty));
      const thumb = h('span', { class: 'row__thumb', 'aria-hidden': 'true' }, product.image);
      this.className = `row${soldOut ? ' row--soldout' : ''}`;

      if (this.compact) {
        return [
          thumb,
          h('div', { class: 'row__main' },
            h('span', { class: 'row__name' }, product.name),
            h('span', { class: 'row__meta' }, product.loose ? estimateText(product, qty) : `× ${qty}`)),
          h('span', { class: 'row__price' }, `${product.loose ? '≈ ' : ''}${price}`),
        ];
      }

      const remove = () => {
        const undo = removeFromCart(product.id);
        document.getElementById('screen-title')?.focus(); // the row is gone; keep focus in the screen
        announce(t('cart.removed', { name: product.name }), {
          run: () => { undo(); focusById(`remove-${product.id}`); announce(t('cart.restored', { name: product.name })); },
        });
      };

      return [
        thumb,
        h('div', { class: 'row__main' },
          h('span', { class: 'row__name' }, product.name),
          h('span', { class: 'row__meta' }, `${product.brand} · ${product.format}`),
          soldOut && h('sc-status-tag', { kind: 'soldout', text: `${t('product.soldOut')} — ${t('cart.excluded')}` }),
          // 3.20: a sold-out line can be swapped for a similar product, compared side by side
          soldOut && customElements.get('sc-substitute-picker').optionsFor(product).length > 0 && h('button', {
            class: 'btn btn--soft row__substitute', type: 'button', id: `substitute-open-${product.id}`, 'aria-haspopup': 'dialog',
            onclick: () => document.querySelector('sc-substitute-picker').open(product.id, { mode: 'replace' }),
          }, h('span', { 'aria-hidden': 'true' }, '⇄ '), t('cart.substitute')),
          product.loose && !soldOut && h('span', { class: 'row__note' }, t('cart.looseNote'))
        ),
        h('sc-qty-stepper', {
          product, qty, idPrefix: `line-${product.id}`, disabled: soldOut,
          'onqty-change': (e) => {
            const n = e.detail;
            setQty(product.id, n);
            say(`${product.loose ? estimateText(product, n) : `${product.name}: ${n}`}. ${t('cart.total')} ${money(cartTotal(cartLines()))}`);
          },
        }),
        h('span', { class: 'row__price' },
          product.loose ? `≈ ${price}` : price,
          product.loose && h('span', { class: 'row__estimated' }, t('cart.estimated'))),
        h('button', {
          class: 'btn btn--icon btn--remove', type: 'button', id: `remove-${product.id}`,
          'aria-label': t('cart.remove', { name: product.name }),
          onclick: remove,
        }, h('span', { 'aria-hidden': 'true' }, '×')),
      ];
    }
  });
}
