'use strict';
// <sc-total-bar> — styleguide 3.7 / COM-09 / COM-11 / PRE-09: total always visible, confirm action.
{
  const { h, t, money, AppElement } = App.dom;
  const { state } = App.store;

  customElements.define('sc-total-bar', class extends AppElement {
    total = 0;
    canConfirm = true;

    render() {
      this.className = 'totalbar';
      const minOrder = state.data?.delivery?.minOrder ?? 15;
      const minReached = this.total >= minOrder;
      const missing = Math.max(0, Math.round((minOrder - this.total) * 100) / 100);
      const isAllowed = this.canConfirm && minReached;
      const percent = Math.min(100, Math.max(0, Math.round((this.total / minOrder) * 100)));

      let reason = null;
      if (!this.canConfirm) {
        reason = t('cart.confirmDisabled');
      } else if (!minReached) {
        reason = t('cart.minOrderReason', { minOrder: money(minOrder), missing: money(missing) });
      }

      return [
        h('div', { class: `cart-min-order ${minReached ? 'cart-min-order--reached' : 'cart-min-order--warning'}` },
          h('div', { class: 'cart-min-order__header' },
            h('span', { class: 'cart-min-order__badge' }, minReached ? '✓ Minimo raggiunto' : 'ⓘ Minimo d\'ordine: ' + money(minOrder)),
            h('span', { class: 'cart-min-order__progress-text' }, `${money(this.total)} / ${money(minOrder)}`)),
          h('div', { class: 'cart-min-order__track', 'aria-hidden': 'true' },
            h('div', { class: 'cart-min-order__fill', style: `width: ${percent}%` })),
          !minReached && h('p', { class: 'cart-min-order__msg' },
            `Aggiungi ancora `,
            h('strong', {}, money(missing)),
            ` per poter completare la spesa.`)),
        h('p', { class: 'totalbar__total' },
          h('span', {}, t('cart.total')),
          h('strong', {}, money(this.total))),
        h('div', { class: 'totalbar__action' },
          h('a', {
            class: 'btn totalbar__btn totalbar__btn--secondary',
            href: '#/lista',
            id: 'totalbar-create-list',
            onclick: () => {
              const drawer = this.closest('sc-cart-drawer') || document.querySelector('sc-cart-drawer');
              if (drawer && typeof drawer.close === 'function') drawer.close();
            },
          }, 'Crea la tua lista'),
          h('button', {
            class: 'btn btn--primary totalbar__btn', type: 'button', id: 'confirm',
            disabled: !isAllowed,
            'aria-describedby': isAllowed ? null : 'confirm-reason',
            onclick: () => {
              const proceed = () => {
                const drawer = this.closest('sc-cart-drawer') || document.querySelector('sc-cart-drawer');
                if (drawer && typeof drawer.close === 'function') drawer.close();
                if (state && !state.user) {
                  location.hash = '#/accedi?modo=registrazione&next=%23%2Fcassa';
                } else {
                  location.hash = '#/cassa';
                }
              };
              if (App.cart?.confirmSoldOutIfNeeded) {
                App.cart.confirmSoldOutIfNeeded(proceed, 'confirm');
              } else {
                proceed();
              }
            },
          }, t('cart.confirm')),
          reason && h('p', { class: 'card__reason', id: 'confirm-reason' }, reason)),
      ];
    }
  });
}
