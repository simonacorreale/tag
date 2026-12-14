'use strict';
// <sc-product-card> — styleguide 3.2 / STR-05 / PRE-04 / PRE-05 / PRE-06: same structure for every product.
// variant 'catalog' (default): name → price → details. variant 'shop' (home shelves, reference 06):
// price → name → description, outline button, availability line, status badge top right.
{
  const { h, t, icon, money, focusById, AppElement } = App.dom;
  const { estimateText } = App.qtyStepper;
  const { state, addToCart, isSoldOut } = App.store;
  const { announce, say } = App.announcer;
  const { discount } = App.search;

  // pieces chosen on a loose card before adding; survives re-renders
  const pendingPieces = new Map();
  // photos listed in the catalogue but not in assets yet: shown as the emoji, and not requested again on re-render
  const missingPhotos = new Set();

  customElements.define('sc-product-card', class extends AppElement {
    product = null;
    bought = false;
    scope = ''; // id prefix, so the same product can appear in two shelves of one page
    variant = 'catalog';

    render() {
      const { product, bought } = this;
      const shop = this.variant === 'shop';
      const soldOut = isSoldOut(product);
      const inCart = state.cart.get(product.id);
      const pieces = pendingPieces.get(product.id) ?? 1;
      const key = `${this.scope}${product.id}`;
      const reasonId = `reason-${key}`;
      const perUnit = (price) => t('product.perUnit', { price: money(price), unit: product.unit });

      const priceText = (price) => (product.loose ? perUnit(price) : money(price));

      this.className = `card${shop ? ' card--shop' : ''}${soldOut ? ' card--soldout' : ''}`;
      this.setAttribute('role', 'article');
      this.setAttribute('aria-labelledby', `name-${key}`);

      const add = () => {
        if (!addToCart(product.id, product.loose ? pieces : 1)) return;
        announce(t('product.added', { name: product.name }));
      };

      const name = h('h3', { class: 'card__name', id: `name-${key}` }, product.name);
      const price = h('p', { class: 'card__price' }, priceText(product.price),
        product.oldPrice && [' ', h('s', { class: 'card__old-price' }, h('span', { class: 'visually-hidden' }, `${t('product.oldPrice')} `), priceText(product.oldPrice))]);
      const meta = h('p', { class: 'card__meta' }, `${product.brand} · ${product.format}`);
      const pieceEst = product.loose ? App.cart.estimateLoose(product, 1) : null;
      const unit = h('p', { class: 'card__unit' },
        product.loose
          ? `≈ ${money(pieceEst.price)} al pezzo (circa ${pieceEst.grams} g)`
          : perUnit(product.unitPrice));
      const stepper = product.loose && !soldOut && h('sc-qty-stepper', {
        product, qty: pieces, idPrefix: `card-${key}`,
        // a local choice needs no global re-render: only this card updates
        'onqty-change': (e) => {
          const n = e.detail;
          pendingPieces.set(product.id, n);
          this.update();
          focusById(`card-${key}-${n > pieces ? 'inc' : 'dec'}`);
          say(estimateText(product, n));
        },
      });

      return [
        product.photo && !missingPhotos.has(product.photo) // real photo when there is one, the emoji otherwise
          ? h('div', { class: 'card__image card__image--photo' },
              h('img', {
                src: product.photo, alt: product.name, loading: 'lazy', decoding: 'async',
                onerror: (e) => { // file not added yet: swap in the emoji in place
                  missingPhotos.add(product.photo);
                  const box = e.target.parentElement;
                  box.className = 'card__image';
                  box.setAttribute('role', 'img');
                  box.setAttribute('aria-label', product.name);
                  box.replaceChildren(product.image);
                },
              }))
          : h('div', { class: 'card__image', role: 'img', 'aria-label': product.name }, product.image),
        h('div', { class: 'card__body' },
          h('div', { class: 'card__tags' },
            product.oldPrice && h('sc-status-tag', { kind: 'promo', text: t('product.promo', { n: discount(product) }) }),
            bought && h('sc-status-tag', { kind: 'bought', text: t('product.bought') }),
            soldOut && h('sc-status-tag', { kind: 'soldout', text: t('product.soldOut') })
          ),
          shop ? [price, name, meta, product.loose && unit] : [name, meta, price, unit],
          stepper,
          h('div', { class: 'card__actions' },
            h('button', {
              class: 'btn btn--primary', type: 'button', id: `add-${key}`,
              disabled: soldOut,
              'aria-describedby': soldOut ? reasonId : null,
              onclick: add,
            }, t('product.add')),
            soldOut && h('p', { class: 'card__reason', id: reasonId }, t('product.soldOutReason')),
            soldOut && customElements.get('sc-substitute-picker').optionsFor(product).length > 0 && h('button', {
              class: 'btn btn--soft', type: 'button', id: `alternatives-${key}`, 'aria-haspopup': 'dialog',
              onclick: () => document.querySelector('sc-substitute-picker').open(product.id, { mode: 'add' }),
            }, icon('⇄ '), t('product.alternatives')),
            shop && !soldOut && h('p', { class: 'card__availability' }, t('product.available')),
            inCart && !soldOut && h('p', { class: 'card__incart' }, t('product.inCart', { qty: inCart }))
          )
        ),
      ];
    }
  });
}
