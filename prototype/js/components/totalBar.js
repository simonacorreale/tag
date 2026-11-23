'use strict';
// <sc-total-bar> — styleguide 3.7 / COM-09 / COM-11 / PRE-09: total always visible, confirm action.
{
  const { h, t, money, AppElement } = App.dom;
  const { confirmOrder } = App.store;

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
          h('button', {
            class: 'btn btn--primary', type: 'button', id: 'confirm',
            disabled: !this.canConfirm,
            'aria-describedby': this.canConfirm ? null : 'confirm-reason',
            onclick: () => { confirmOrder(); location.hash = '#/riepilogo'; },
          }, t('cart.confirm')),
          !this.canConfirm && h('p', { class: 'card__reason', id: 'confirm-reason' }, t('cart.confirmDisabled'))),
      ];
    }
  });
}
