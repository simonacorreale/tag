'use strict';
// <sc-qty-stepper> — styleguide 3.3 / STR-06 / COM-07 / PRE-08: − qty + with, for loose produce, "circa N <pezzi>, X g · ≈ €".
{
  const { h, t, money, AppElement } = App.dom;
  const { estimateLoose } = App.cart;

  function estimateText(product, qty) {
    const { grams, price } = estimateLoose(product, qty);
    const piece = qty === 1 ? product.type : product.typePlural;
    return `${t('qty.estimate', { n: qty, piece, g: grams })} · ${t('qty.estimatePrice', { price: money(price) })}`;
  }

  /** Emits 'qty-change' with the new quantity (>= 1). idPrefix keeps button ids stable so focus can be restored. */
  customElements.define('sc-qty-stepper', class extends AppElement {
    product = null;
    qty = 1;
    idPrefix = '';
    disabled = false;
    showEstimate = true;

    render() {
      const { product, qty, idPrefix, disabled, showEstimate } = this;
      const loose = product.loose;
      this.className = 'stepper';
      return [
        h('div', { class: 'stepper__controls' },
          h('button', {
            class: 'btn btn--icon', type: 'button', id: `${idPrefix}-dec`,
            'aria-label': t(loose ? 'qty.decrease' : 'qty.decreaseItem', { name: product.name }),
            disabled: disabled || qty <= 1,
            onclick: () => this.emit('qty-change', qty - 1),
          }, '−'),
          h('span', { class: 'stepper__value' },
            String(qty),
            loose && h('span', { class: 'stepper__unit' }, ` ${t('qty.pieces')}`)
          ),
          h('button', {
            class: 'btn btn--icon', type: 'button', id: `${idPrefix}-inc`,
            'aria-label': t(loose ? 'qty.increase' : 'qty.increaseItem', { name: product.name }),
            disabled,
            onclick: () => this.emit('qty-change', qty + 1),
          }, '+')
        ),
        loose && showEstimate && h('p', { class: 'stepper__estimate' }, estimateText(product, qty)),
      ];
    }
  });

  App.qtyStepper = { estimateText };
}
