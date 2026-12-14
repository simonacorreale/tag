'use strict';
// <sc-substitute-picker> — styleguide 3.20 (requested 2026-12-10): a sold-out product compared side by side with similar
// available products. mode 'replace' (cart row): the choice takes its place in the cart, same quantity, undoable.
// mode 'add' (sold-out card in the catalogue): the choice is added to the cart.
// Native <dialog> created once (never moved: that ends its modal state); it can open above the cart drawer.
{
  const { h, t, icon, money, toChildren, createDialog, searchHref, focusById, AppElement } = App.dom;
  const { state, getProduct, isSoldOut, boughtIds, replaceInCart, removeFromCart, addToCart } = App.store;
  const { substitutes, carriedQty } = App.cart;
  const { announce, announceRemoval } = App.announcer;

  const focus = (id) => focusById(id, { preventScroll: true });

  let productId = null;
  let mode = 'replace'; // replace | add | list
  let openerId = null;
  let listItem = null;
  let listCallback = null;
  let listRemoveCallback = null;

  customElements.define('sc-substitute-picker', class extends AppElement {
    connectedCallback() { // drawn only when opened; a link inside ("Cerca nel catalogo") navigates away and closes it
      window.addEventListener('hashchange', () => this.close(null));
    }

    /** Alternatives that exist right now for a product (the caller shows the button only when there are some). */
    static optionsFor(product) {
      return substitutes(product, state.data.catalog.products, { isSoldOut, bought: boughtIds() });
    }

    /** Alternatives matching a list keyword from the catalog. */
    static optionsForListItem(term) {
      const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const q = norm(term);
      if (!q) return [];
      const words = q.split(/\s+/).filter((w) => w.length > 2);
      const catalog = state.data?.catalog?.products || [];

      const scored = catalog
        .filter((p) => !isSoldOut(p))
        .map((p) => {
          const name = norm(p.name);
          const type = norm(p.type || '');
          const typePlural = norm(p.typePlural || '');
          const sub = norm(p.subcategory || '');
          const dept = norm(p.department || '');
          const all = `${name} ${type} ${typePlural} ${sub} ${dept}`;

          let score = 0;
          if (type === q || typePlural === q) score += 100;
          else if (sub === q) score += 80;
          else if (name.includes(q)) score += 60;
          else if (all.includes(q)) score += 40;
          else {
            for (const w of words) {
              if (type === w || typePlural === w) score += 30;
              else if (sub === w) score += 25;
              else if (name.includes(w)) score += 20;
              else if (all.includes(w)) score += 10;
            }
          }
          return { p, score };
        })
        .filter((item) => item.score > 0)
        .sort((a, b) => (b.score - a.score) || ((b.p.topSeller ? 1 : 0) - (a.p.topSeller ? 1 : 0)));

      const seen = new Set();
      const result = [];
      for (const item of scored) {
        if (!seen.has(item.p.name)) {
          seen.add(item.p.name);
          result.push(item.p);
          if (result.length >= 4) break;
        }
      }
      return result;
    }

    openForList(item, { onChoose, onRemove, opener = document.activeElement?.id } = {}) {
      productId = null;
      listItem = item;
      mode = 'list';
      listCallback = onChoose;
      listRemoveCallback = onRemove;
      openerId = opener;
      this.update();
      this.dialog.showModal();
      focus('substitute-close');
    }

    open(id, { mode: m = 'replace', opener = document.activeElement?.id } = {}) {
      productId = id; mode = m; openerId = opener;
      this.update();
      this.dialog.showModal();
      focus('substitute-close');
    }

    close(focusId = openerId) {
      if (!this.dialog?.open) return;
      openerId = focusId;
      this.dialog.close();
    }

    update() {
      if (!this.dialog) {
        this.dialog = createDialog({
          class: 'address-modal substitute-modal', 'aria-labelledby': 'substitute-title', 'aria-describedby': 'substitute-intro',
          onclose: () => { if (openerId && !focusById(openerId)) focus('cart-close'); },
        });
        this.append(this.dialog);
      }
      this.dialog.replaceChildren(...toChildren(this.render()));
    }

    choose(alt) {
      if (mode === 'list') {
        if (!addToCart(alt.id, 1)) return;
        const cb = listCallback;
        listCallback = null;
        this.close(openerId);
        if (cb) cb(alt);
        announce(t('product.added', { name: alt.name }));
        return;
      }
      const old = getProduct(productId);
      // same name (another brand or size): the message names the brand/format, or it would read "X replaced with X"
      const label = (p, other) => (p.name === other.name ? `${p.name} ${p.brand === other.brand ? p.format : p.brand}` : p.name);
      if (mode === 'add') {
        if (!addToCart(alt.id, 1)) return;
        this.close();
        announce(t('product.added', { name: alt.name }));
        return;
      }
      const undo = replaceInCart(old.id, alt.id, carriedQty(old, alt, state.cart.get(old.id) || 1));
      this.close(`remove-${alt.id}`); // focus lands on the new row in the cart
      announce(t('substitute.replaced', { old: label(old, alt), name: label(alt, old) }), {
        run: () => { undo(); focusById(`remove-${old.id}`); announce(t('substitute.restored', { name: old.name })); },
      });
    }

    render() {
      if (mode === 'list') {
        return this.renderListAlternatives();
      }
      const product = getProduct(productId);
      const options = this.constructor.optionsFor(product);
      const bought = boughtIds();
      const qty = state.cart.get(product.id) || 1;
      const cheapest = Math.min(...options.map((p) => p.unitPrice));

      const thumb = (p) => (p.photo
        ? h('img', { class: 'compare__img', src: p.photo, alt: '', loading: 'lazy' })
        : h('span', { class: 'compare__img compare__img--emoji', 'aria-hidden': 'true' }, p.image));
      const priceText = (p) => (p.loose ? t('product.perUnit', { price: money(p.price), unit: p.unit }) : money(p.price));
      const diff = (p) => {
        const d = Math.round((p.unitPrice - product.unitPrice) * 100) / 100;
        if (p.unit !== product.unit) return h('span', {});
        if (d === 0) return h('span', { class: 'compare__diff' }, t('substitute.diffSame', { unit: p.unit }));
        const key = d < 0 ? 'diffLess' : 'diffMore';
        return h('span', { class: `compare__diff compare__diff--${d < 0 ? 'less' : 'more'}` },
          icon(d < 0 ? '▼ ' : '▲ '), t(`substitute.${key}`, { diff: money(Math.abs(d)), unit: p.unit }));
      };

      // every column has the same 8 rows, so the values line up across products (CSS subgrid); tablets and phones: one row per product
      // empty spans keep the rows in step; loose products already show the price per kg
      const column = (p, original) => h('li', { class: `compare__col${original ? ' compare__col--original' : ''}`, 'aria-labelledby': `cmp-name-${p.id}` },
        h('div', { class: 'compare__head' },
          thumb(p),
          h('div', { class: 'compare__tags' },
            original
              ? h('sc-status-tag', { kind: 'soldout', text: t('substitute.soldOut') })
              : [
                  p.unitPrice === cheapest && options.length > 1 && h('span', { class: 'compare__tag compare__tag--cheap' }, icon('€'), t('substitute.cheapest')),
                  bought.has(p.id) && h('sc-status-tag', { kind: 'bought', text: t('substitute.bought') }),
                ])),
        h('p', { class: 'compare__eyebrow' }, original ? t(mode === 'add' ? 'substitute.originalAdd' : 'substitute.original')
          : p.name === product.name ? t(p.brand === product.brand ? 'substitute.sameProductSize' : 'substitute.sameProduct')
          : t(p.brand === product.brand ? 'substitute.sameBrand' : 'substitute.otherBrand')),
        h('h3', { class: 'compare__name', id: `cmp-name-${p.id}` }, p.name),
        h('p', { class: 'compare__meta' }, `${p.brand} · ${p.format}`),
        h('p', { class: 'compare__price' }, priceText(p)),
        p.loose ? h('span', {}) : h('p', { class: 'compare__unit' }, t('substitute.pricePerUnit', { price: money(p.unitPrice), unit: p.unit })),
        original ? h('span', {}) : diff(p),
        original
          ? h('span', {})
          : h('div', { class: 'compare__action' },
              mode === 'replace' && h('p', { class: 'compare__qty' },
                product.loose === p.loose ? t('substitute.qtyCarried', { qty }) : t('substitute.qtyReset')),
              h('button', {
                class: 'btn btn--primary', type: 'button', id: `substitute-${p.id}`,
                'aria-label': t(mode === 'add' ? 'substitute.addLabel' : 'substitute.chooseLabel', { old: product.name, name: p.name }),
                onclick: () => this.choose(p),
              }, t(mode === 'add' ? 'substitute.add' : 'substitute.choose'))));

      const removeOriginal = () => {
        const undo = removeFromCart(product.id);
        this.close('cart-close');
        announceRemoval(product, undo);
      };

      return [
        h('div', { class: 'address-modal__head' },
          h('h2', { id: 'substitute-title' }, t(mode === 'add' ? 'substitute.titleAdd' : 'substitute.titleReplace', { name: product.name })),
          h('button', {
            class: 'btn btn--icon address-modal__round', type: 'button', id: 'substitute-close', 'aria-label': t('substitute.close'),
            onclick: () => this.close(),
          }, icon('✕'))),
        h('div', { class: 'address-modal__scroll' },
          h('p', { class: 'lead', id: 'substitute-intro' }, t('substitute.intro')),
          options.length
            ? h('ul', { class: 'compare', 'aria-label': t('substitute.compareLabel', { name: product.name }) },
                column(product, true), options.map((p) => column(p, false)))
            : h('div', { class: 'address-modal__empty' },
                h('p', {}, t('substitute.none')),
                h('p', { class: 'hint', style: 'margin: var(--space-2) 0 var(--space-3);' },
                  'Se nessuna alternativa viene selezionata, procedere con la rimozione del prodotto.'),
                h('a', { class: 'btn btn--outline', href: searchHref(product.type) }, t('substitute.search', { q: product.type })),
                h('button', {
                  class: 'btn btn--remove-action',
                  type: 'button',
                  style: 'margin-top: var(--space-3);',
                  onclick: removeOriginal,
                }, 'Procedi con la rimozione del prodotto'))),
        mode === 'replace' && h('div', { class: 'address-modal__foot substitute-modal__foot' },
          h('p', { class: 'substitute-modal__foot-hint' }, 'Se nessuna alternativa viene selezionata:'),
          h('button', { class: 'btn btn--remove-action', type: 'button', id: 'substitute-remove', onclick: removeOriginal }, 'Procedi con la rimozione del prodotto')),
      ];
    }

    renderListAlternatives() {
      const options = this.constructor.optionsForListItem(listItem);
      const bought = boughtIds();
      const cheapest = options.length ? Math.min(...options.map((p) => p.unitPrice)) : null;

      const thumb = (p) => (p.photo
        ? h('img', { class: 'compare__img', src: p.photo, alt: '', loading: 'lazy' })
        : h('span', { class: 'compare__img compare__img--emoji', 'aria-hidden': 'true' }, p.image));
      const priceText = (p) => (p.loose ? t('product.perUnit', { price: money(p.price), unit: p.unit }) : money(p.price));

      const column = (p) => h('li', { class: 'compare__col', 'aria-labelledby': `cmp-name-${p.id}` },
        h('div', { class: 'compare__head' },
          thumb(p),
          h('div', { class: 'compare__tags' }, [
            p.unitPrice === cheapest && options.length > 1 && h('span', { class: 'compare__tag compare__tag--cheap' }, icon('€'), t('substitute.cheapest')),
            bought.has(p.id) && h('sc-status-tag', { kind: 'bought', text: t('substitute.bought') }),
          ])),
        h('p', { class: 'compare__eyebrow' }, bought.has(p.id) ? 'Già comprato' : (p.brand || 'Alternativa')),
        h('h3', { class: 'compare__name', id: `cmp-name-${p.id}` }, p.name),
        h('p', { class: 'compare__meta' }, `${p.brand} · ${p.format}`),
        h('p', { class: 'compare__price' }, priceText(p)),
        p.loose ? h('span', {}) : h('p', { class: 'compare__unit' }, t('substitute.pricePerUnit', { price: money(p.unitPrice), unit: p.unit })),
        h('span', {}),
        h('div', { class: 'compare__action' },
          h('button', {
            class: 'btn btn--primary', type: 'button', id: `substitute-${p.id}`,
            'aria-label': `Aggiungi ${p.name} al carrello`,
            onclick: () => this.choose(p),
          }, 'Aggiungi')));

      const removeOriginal = () => {
        const cb = listRemoveCallback;
        listRemoveCallback = null;
        this.close(openerId);
        if (cb) cb();
      };

      return [
        h('div', { class: 'address-modal__head' },
          h('h2', { id: 'substitute-title' }, `Alternative per «${listItem}»`),
          h('button', {
            class: 'btn btn--icon address-modal__round', type: 'button', id: 'substitute-close', 'aria-label': t('substitute.close'),
            onclick: () => this.close(openerId),
          }, icon('✕'))),
        h('div', { class: 'address-modal__scroll' },
          h('p', { class: 'lead', id: 'substitute-intro' },
            'Confronta le opzioni disponibili e aggiungine una al carrello per completare la tua lista:'),
          options.length
            ? h('ul', { class: 'compare', 'aria-label': `Alternative per ${listItem}` },
                options.map((p) => column(p)))
            : h('div', { class: 'address-modal__empty' },
                h('p', {}, `Nessun prodotto trovato per «${listItem}».`),
                h('p', { class: 'hint', style: 'margin: var(--space-2) 0 var(--space-3);' },
                  'Se nessuna alternativa viene selezionata, puoi procedere con la rimozione del prodotto.'),
                h('button', {
                  class: 'btn btn--remove-action',
                  type: 'button',
                  style: 'margin-top: var(--space-3);',
                  onclick: removeOriginal,
                }, 'Procedi con la rimozione del prodotto'))),
        h('div', { class: 'address-modal__foot substitute-modal__foot' },
          h('p', { class: 'substitute-modal__foot-hint' }, 'Se nessuna alternativa viene selezionata:'),
          h('button', { class: 'btn btn--remove-action', type: 'button', id: 'substitute-remove', onclick: removeOriginal }, 'Procedi con la rimozione del prodotto')),
      ];
    }
  });
}
