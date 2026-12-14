'use strict';
// <sc-cart-row> — styleguide 3.6 / STR-07 / COM-08 / PRE-09: one line per product.
// compact = summary line: no stepper, no remove.
{
  const { h, t, icon, money, AppElement } = App.dom;
  const { cartLines, setQty, removeFromCart } = App.store;
  const { cartTotal, linePrice } = App.cart;
  const { estimateText } = App.qtyStepper;
  const { announceRemoval, say } = App.announcer;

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
            h('span', { class: 'row__meta' }, `× ${qty}`)),
          h('span', { class: 'row__price' }, price),
        ];
      }

      const remove = () => {
        const undo = removeFromCart(product.id);
        document.getElementById('screen-title')?.focus(); // the row is gone; keep focus in the screen
        announceRemoval(product, undo);
      };

      return [
        thumb,
        h('div', { class: 'row__main' },
          h('span', { class: 'row__name' }, product.name),
          h('span', { class: 'row__meta' }, `${product.brand} · ${product.format}`),
          soldOut && h('sc-status-tag', { kind: 'soldout', text: `${t('product.soldOut')} — ${t('cart.excluded')}` }),
          soldOut && h('p', { class: 'row__soldout-hint' }, 'Se nessuna alternativa viene selezionata, puoi procedere con la rimozione del prodotto.'),
          // 3.20: a sold-out line can be swapped for a similar product, compared side by side
          soldOut && customElements.get('sc-substitute-picker').optionsFor(product).length > 0 && h('button', {
            class: 'btn btn--soft row__substitute', type: 'button', id: `substitute-open-${product.id}`, 'aria-haspopup': 'dialog',
            onclick: () => document.querySelector('sc-substitute-picker').open(product.id, { mode: 'replace' }),
          }, icon('⇄ '), t('cart.substitute')),
          product.loose && !soldOut && h('span', { class: 'row__note' }, t('cart.looseNote'))
        ),
        h('sc-qty-stepper', {
          product, qty, idPrefix: `line-${product.id}`, disabled: soldOut, showEstimate: false,
          canRemove: true,
          'onremove': remove,
          'onqty-change': (e) => {
            const n = e.detail;
            if (n <= 0) {
              remove();
              return;
            }
            setQty(product.id, n);
            say(`${product.name}: ${n} ${product.loose ? (n === 1 ? product.type : product.typePlural) : ''}. ${t('cart.total')} ${money(cartTotal(cartLines()))}`);
          },
        }),
        h('span', { class: 'row__price' }, price),
        h('button', {
          class: 'btn btn--icon btn--remove', type: 'button', id: `remove-${product.id}`,
          'aria-label': t('cart.remove', { name: product.name }),
          onclick: remove,
        }, icon('×')),
      ];
    }
  });
}
