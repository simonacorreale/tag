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
      return [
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
            disabled: !this.canConfirm,
            'aria-describedby': this.canConfirm ? null : 'confirm-reason',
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
          !this.canConfirm && h('p', { class: 'card__reason', id: 'confirm-reason' }, t('cart.confirmDisabled'))),
      ];
    }
  });
}
