'use strict';
// <sc-list-screen> — STR-02 / COM-02: the list turns into a cart using the household history.
{
  const { h, t, rerender, focusById, AppElement } = App.dom;
  const { state, addToCart, getProduct } = App.store;
  const { transformList } = App.search;
  const { announce } = App.announcer;

  let draft = '';
  let lastGeneratedDraft = '';
  let results = null;
  let error = false;
  let addedProductIds = []; // keeps track of { id, qty } added by the list session

  customElements.define('sc-list-screen', class extends AppElement {
    render() {
      const { history } = state.data.users.household;

      const submit = (e) => {
        e?.preventDefault?.();
        // If regenerating, roll back previous additions from this list session
        if (addedProductIds.length > 0) {
          addedProductIds.forEach(({ id, qty }) => {
            const current = state.cart.get(id);
            if (current != null) {
              if (current <= qty) state.cart.delete(id);
              else state.cart.set(id, current - qty);
            }
          });
          addedProductIds = [];
        }

        const rows = transformList(draft, history);
        error = rows.length === 0;
        if (error) {
          return rerender('list-input');
        }

        lastGeneratedDraft = draft;

        results = rows.map((r) => {
          // sold-out history products can't be added: the item stays "da scegliere"
          const added = r.productId && addToCart(r.productId, r.qty);
          if (added) addedProductIds.push({ id: r.productId, qty: r.qty });
          return added ? { ...r, product: getProduct(r.productId) } : { item: r.item, product: null };
        });
        const addedCount = results.filter((r) => r.product).length;
        const toChooseCount = results.length - addedCount;
        rerender('list-results-title'); // addToCart re-rendered before results existed
        announce(t('list.done', { added: addedCount, toChoose: toChooseCount }));
      };

      const hasChanged = Boolean(results) && draft.trim() !== lastGeneratedDraft.trim() && draft.trim().length > 0;

      const textarea = h('textarea', {
        id: 'list-input', name: 'list', rows: 8,
        placeholder: 'pane\npasta\nlatte\nmele...',
        'aria-describedby': error ? 'list-hint list-error' : 'list-hint',
        'aria-invalid': error ? 'true' : null,
        oninput: (e) => {
          draft = e.target.value;
          if (error && draft.trim()) {
            error = false;
            this.update();
            return;
          }
          if (results) {
            const btn = document.getElementById('list-regenerate');
            const changed = draft.trim() !== lastGeneratedDraft.trim() && draft.trim().length > 0;
            if (btn) {
              btn.disabled = !changed;
            }
          }
        },
      });
      textarea.value = draft;

      this.setRegion('screen');

      const header = [
        h('h1', { id: 'screen-title', tabindex: '-1' }, t('list.title')),
        h('p', { class: 'lead' }, t('list.intro')),
      ];

      const addedCount = results ? results.filter((r) => r.product).length : 0;
      const toChooseCount = results ? results.length - addedCount : 0;

      const mainContent = results
        ? h('section', {
            class: 'list-results',
            'aria-labelledby': 'list-results-title',
            'onlist-remove-item': (e) => {
              const itemToRemove = e.detail?.item;
              if (!itemToRemove) return;
              results = results.filter((r) => r.item !== itemToRemove);
              const lines = draft.split('\n');
              const idx = lines.findIndex((l) => l.trim().toLowerCase() === itemToRemove.trim().toLowerCase());
              if (idx !== -1) {
                lines.splice(idx, 1);
                draft = lines.join('\n');
                lastGeneratedDraft = draft;
              }
              if (results.length === 0) {
                results = null;
                lastGeneratedDraft = '';
                addedProductIds = [];
              }
              this.update();
              announce(`Voce «${itemToRemove}» rimossa dalla lista.`);
            },
            'onlist-item-resolved': (e) => {
              const { item, product } = e.detail || {};
              if (!item || !product) return;
              const r = results?.find((res) => res.item === item);
              if (r) {
                r.productId = product.id;
                r.product = product;
                r.qty = 1;
                addToCart(product.id, 1);
                addedProductIds.push({ id: product.id, qty: 1 });
              }
              this.update();
            },
          },
            h('div', { class: 'list-results__head' },
              h('h2', { id: 'list-results-title', tabindex: '-1' }, t('list.resultsTitle')),
              h('span', { class: 'list-results__summary' },
                `${addedCount} ${addedCount === 1 ? 'prodotto aggiunto' : 'prodotti aggiunti'} · ${toChooseCount} da scegliere`)
            ),
            h('ul', { class: 'rows' }, results.map((r) => h('li', {}, h('sc-list-row', { result: r })))),
            h('div', { class: 'list-results__actions' },
              !state.user && h('sc-notice', {
                kind: 'info',
                text: 'Lista compilata! Accedi o registrati per salvare la tua spesa nel profilo e confermare la consegna.',
              }),
              h('div', { class: 'list-results__btn-group' },
                h('button', {
                  class: 'btn btn--primary list-results__add-cart-btn',
                  type: 'button',
                  id: 'list-add-to-cart',
                  'data-testid': 'list-add-to-cart-btn',
                  disabled: addedCount === 0,
                  onclick: () => {
                    if (results) {
                      results.forEach((r) => {
                        if (r.productId && r.product) {
                          if (!state.cart.has(r.productId)) {
                            addToCart(r.productId, r.qty || 1);
                            addedProductIds.push({ id: r.productId, qty: r.qty || 1 });
                          }
                        }
                      });
                    }
                    if (!state.user) {
                      location.hash = '#/accedi?modo=registrazione&next=%23%2Flista';
                      return;
                    }
                    const drawer = document.querySelector('sc-cart-drawer');
                    if (drawer) {
                      drawer.open('list-add-to-cart');
                    }
                    announce('Prodotti aggiunti al carrello.');
                  },
                }, !state.user ? 'Aggiungi al carrello e accedi' : t('list.addToCart')),
                !state.user && h('button', {
                  class: 'btn btn--soft list-results__guest-btn',
                  type: 'button',
                  id: 'list-view-cart',
                  disabled: addedCount === 0,
                  onclick: () => {
                    if (results) {
                      results.forEach((r) => {
                        if (r.productId && r.product) {
                          if (!state.cart.has(r.productId)) {
                            addToCart(r.productId, r.qty || 1);
                            addedProductIds.push({ id: r.productId, qty: r.qty || 1 });
                          }
                        }
                      });
                    }
                    const drawer = document.querySelector('sc-cart-drawer');
                    if (drawer) {
                      drawer.open('list-view-cart');
                    }
                    announce('Prodotti aggiunti al carrello.');
                  },
                }, 'Vedi carrello')
              )
            )
          )
        : h('section', { class: 'list-guide', 'aria-labelledby': 'guide-title' },
            h('h2', { class: 'list-guide__title', id: 'guide-title' }, 'Come funziona la tua lista'),
            h('ol', { class: 'list-guide__list' },
              h('li', { class: 'list-guide__item' },
                h('span', { class: 'list-guide__step' }, '1'),
                h('div', {},
                  h('strong', {}, 'Scrivi la tua spesa: '),
                  'inserisci cosa ti serve nel campo a destra, una voce per riga (es. pane, latte, mele).')
              ),
              h('li', { class: 'list-guide__item' },
                h('span', { class: 'list-guide__step' }, '2'),
                h('div', {},
                  h('strong', {}, 'Clicca su «Genera lista»: '),
                  'Azzicco riconosce in automatico i prodotti dal tuo storico acquisti.')
              ),
              h('li', { class: 'list-guide__item' },
                h('span', { class: 'list-guide__step' }, '3'),
                h('div', {},
                  h('strong', {}, 'Prodotti nel carrello: '),
                  'i prodotti già comprati vengono inseriti subito nel carrello; quelli nuovi rimangono da scegliere.')
              ),
              h('li', { class: 'list-guide__item' },
                h('span', { class: 'list-guide__step' }, '4'),
                h('div', {},
                  h('strong', {}, 'Rigenera la lista: '),
                  'modifica le voci scritte nel campo e clicca su «Rigenera» per aggiornare il carrello.')
              )
            )
          );

      const formContent = h('form', { class: 'list-form', onsubmit: submit, novalidate: true },
        h('label', { for: 'list-input' }, t('list.fieldLabel')),
        h('p', { class: 'hint', id: 'list-hint' }, t('list.fieldHint')),
        textarea,
        error && h('p', { class: 'field-error', id: 'list-error', role: 'alert' }, t('list.empty')),
        results
          ? h('button', {
              class: 'btn btn--primary',
              type: 'submit',
              id: 'list-regenerate',
              disabled: !hasChanged,
            }, t('list.regenerate'))
          : h('button', {
              class: 'btn btn--primary',
              type: 'submit',
              id: 'list-submit',
            }, t('list.submit'))
      );

      return [
        header,
        h('div', { class: 'list-layout' },
          h('div', { class: 'list-main' }, mainContent),
          formContent
        ),
      ];
    }
  });

  function resetList() {
    draft = '';
    lastGeneratedDraft = '';
    results = null;
    error = false;
    addedProductIds = [];
  }

  App.listScreen = { resetList };
}
