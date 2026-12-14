'use strict';
// <sc-sold-out-dialog> — Confirmation dialog when proceeding to checkout/payment with sold-out items in cart.
{
  const { h, t, icon, toChildren, createDialog, focusById, AppElement } = App.dom;
  const { cartLines } = App.store;

  const focus = (id) => focusById(id, { preventScroll: true });

  let openerId = null;
  let confirmCallback = null;

  customElements.define('sc-sold-out-dialog', class extends AppElement {
    connectedCallback() {
      window.addEventListener('hashchange', () => this.close(null));
    }

    open({ onConfirm, opener = document.activeElement?.id } = {}) {
      openerId = opener;
      confirmCallback = onConfirm;
      this.update();
      this.dialog.showModal();
      focus('sold-out-close');
    }

    close(focusId = openerId) {
      if (!this.dialog?.open) return;
      openerId = focusId;
      this.dialog.close();
      if (openerId) focus(openerId);
    }

    update() {
      if (!this.dialog) {
        this.dialog = createDialog({
          class: 'address-modal sold-out-modal',
          'aria-labelledby': 'sold-out-title',
          'aria-describedby': 'sold-out-msg',
          onclose: () => { if (openerId) focus(openerId); },
        });
        this.append(this.dialog);
      }
      this.dialog.replaceChildren(...toChildren(this.render()));
    }

    render() {
      const getLines = App.store?.cartLines || cartLines;
      const lines = typeof getLines === 'function' ? getLines() : [];
      const soldOutItems = lines.filter((l) => l.soldOut);

      return [
        h('div', { class: 'address-modal__head sold-out-modal__head' },
          h('div', { class: 'sold-out-modal__title-group' },
            h('span', { class: 'sold-out-modal__badge-icon', 'aria-hidden': 'true' }, '⚠️'),
            h('h2', { id: 'sold-out-title' }, t('cart.soldOutConfirm.title'))),
          h('button', {
            class: 'btn btn--icon address-modal__round', type: 'button', id: 'sold-out-close',
            'aria-label': t('cart.close'),
            onclick: () => this.close(),
          }, icon('✕'))),

        h('div', { class: 'address-modal__scroll sold-out-modal__scroll' },
          h('p', { class: 'sold-out-modal__msg', id: 'sold-out-msg' },
            t('cart.soldOutConfirm.message')),
          h('p', { class: 'sold-out-modal__note' },
            t('cart.soldOutConfirm.note')),
          soldOutItems.length > 0 && h('div', { class: 'sold-out-modal__items' },
            h('p', { class: 'sold-out-modal__items-title' }, 'Articoli esauriti esclusi dal totale:'),
            h('ul', { class: 'sold-out-modal__list' },
              soldOutItems.map((l) =>
                h('li', { class: 'sold-out-modal__item' },
                  h('div', { class: 'sold-out-modal__item-main' },
                    h('span', { class: 'sold-out-modal__item-name' }, l.product.name),
                    (l.product.brand || l.product.format) && h('span', { class: 'sold-out-modal__item-detail' },
                      [l.product.brand, l.product.format].filter(Boolean).join(' · '))),
                  h('span', { class: 'status-tag status-tag--soldout' }, 'Esaurito')))))),

        h('div', { class: 'address-modal__foot sold-out-modal__foot' },
          h('button', {
            class: 'btn btn--primary sold-out-modal__btn sold-out-modal__btn--confirm',
            type: 'button',
            id: 'sold-out-confirm',
            onclick: () => {
              if (App.store?.removeSoldOut) {
                App.store.removeSoldOut();
              } else {
                const getLines = App.store?.cartLines || cartLines;
                const lines = typeof getLines === 'function' ? getLines() : [];
                for (const l of lines) {
                  if (l.soldOut) App.store?.removeFromCart(l.product.id);
                }
              }
              const cb = confirmCallback;
              confirmCallback = null;
              this.close(null);
              if (typeof cb === 'function') cb();
            },
          }, t('cart.soldOutConfirm.confirm')),
          h('button', {
            class: 'btn sold-out-modal__btn sold-out-modal__btn--cancel',
            type: 'button',
            id: 'sold-out-cancel',
            onclick: () => this.close(),
          }, t('cart.soldOutConfirm.cancel'))),
      ];
    }
  });

  App.cart = App.cart || {};
  App.cart.confirmSoldOutIfNeeded = function(onConfirm, opener) {
    const getLines = App.store?.cartLines || cartLines;
    const lines = typeof getLines === 'function' ? getLines() : [];
    if (lines.some((l) => l.soldOut)) {
      const dialog = document.querySelector('sc-sold-out-dialog');
      if (dialog && typeof dialog.open === 'function') {
        dialog.open({ onConfirm, opener });
        return true;
      }
    }
    if (typeof onConfirm === 'function') onConfirm();
    return false;
  };
}
