'use strict';
// <sc-catalog-screen> — STR-03 / STR-04 / COM-03 / COM-04 / COM-05: grouped search and criteria.
{
  const { h, t, icon, uiIcon, money, searchHref, departmentHref, rerender, AppElement } = App.dom;
  const { state, boughtIds, cartLines, cartCount } = App.store;
  const { cartTotal } = App.cart;
  const { groupResults, applyCriteria, inDepartment, getFormatCategory, FORMAT_CATEGORIES } = App.search;
  const { say } = App.announcer;

  const GROUPS = ['bought', 'product', 'contains'];
  const PAGE = 48; // cards shown in a group before "Mostra altri"
  let shown = PAGE;
  let lastQuery = null;
  let criteria = { brand: '', format: '', sort: '' };
  let panelOpen = window.matchMedia('(min-width: 48rem)').matches;

  customElements.define('sc-catalog-screen', class extends AppElement {
    params = {};

    render() {
      const q = this.params.q ?? '';
      const { departments } = state.data.catalog;
      const dept = departments.find((d) => d.id === this.params.reparto);
      const sub = dept?.subcategories?.find((s) => s.id === this.params.sotto);
      const query = [q, dept?.id, sub?.id].join('|');
      if (query !== lastQuery) {
        criteria = { brand: '', format: '', sort: '' }; // new search, department or subcategory: fresh criteria
        lastQuery = query;
        shown = PAGE;
      }
      const products = state.data.catalog.products.filter((p) => !dept || inDepartment(p, dept, sub?.id));
      const bought = boughtIds();
      // "solo sfusi" lives in the address, so links and the back button can carry it
      const canFilterLoose = !q && Boolean(dept?.subcategories) && products.some((p) => p.loose);
      const loose = canFilterLoose && this.params.sfusi === '1';
      const apply = (list) => applyCriteria(list, { ...criteria, loose });

      // without a query the catalog shows everything (or the chosen department) in one group
      const raw = q ? groupResults(products, q, bought) : { all: products };
      const all = Object.values(raw).flat();
      const filtered = Object.fromEntries(Object.entries(raw).map(([k, list]) => [k, apply(list)]));
      const count = Object.values(filtered).flat().length;

      const setCriterion = (key, value, focusId) => {
        criteria = { ...criteria, [key]: value };
        rerender(focusId);
        say(t('catalog.resultsCount', { n: Object.values(raw).flatMap(apply).length }));
      };
      const toggleLoose = () => {
        history.replaceState(null, '', `${departmentHref(dept.id, sub?.id)}${loose ? '' : '&sfusi=1'}`);
        rerender('filter-loose');
        say(t('catalog.resultsCount', { n: applyCriteria(all, { ...criteria, loose: !loose }).length }));
      };
      const options = (key) => [...new Set(all.map((p) => p[key]))].sort();

      const formatOptions = () => {
        const available = new Set(all.map(getFormatCategory));
        return Object.entries(FORMAT_CATEGORIES)
          .filter(([cat]) => available.has(cat));
      };

      const chipLabel = (key, value) => {
        if (key === 'sort') {
          if (value === 'priceAsc') return t('catalog.criteria.sortPriceAsc');
          if (value === 'priceDesc') return t('catalog.criteria.sortPriceDesc');
          if (value === 'unitAsc') return t('catalog.criteria.sortUnitAsc');
          return `${t('catalog.criteria.sort')}: ${value}`;
        }
        if (key === 'format') {
          const catLabel = FORMAT_CATEGORIES[value];
          return `${t('catalog.criteria.format')}: ${catLabel ?? value}`;
        }
        return `${t(`catalog.criteria.${key}`)}: ${value}`;
      };

      const chips = Object.entries(criteria).filter(([, v]) => v).map(([key, value]) =>
        h('li', {}, h('sc-chip', {
          label: chipLabel(key, value),
          removeLabel: t('catalog.criteria.remove'),
          chipId: `chip-${key}`,
          'onchip-remove': () => setCriterion(key, '', `crit-${key}`),
        })));

      const groupTitle = (key) => (key === 'all' ? sub?.name ?? dept?.name ?? t('catalog.browseAll') : t(`catalog.groups.${key}`));
      const order = q ? GROUPS : ['all'];

      this.setRegion('screen screen--catalog');

      const mainContent = h('div', { class: 'catalog-main' },
        h('h1', { id: 'screen-title', tabindex: '-1' }, t('catalog.title')),
        h('sc-search-bar', {
          query: q,
          'onsearch-submit': (e) => (location.hash = searchHref(e.detail)),
        }),
        h('sc-category-nav', {
          departments, label: t('catalog.departmentsLabel'), allLabel: t('catalog.allDepartments'),
          active: q ? null : dept?.id ?? '',
        }),
        !q && dept?.subcategories && h('nav', { 'aria-label': t('catalog.subcategoriesLabel', { name: dept.name }) },
          h('ul', { class: 'subcategories' }, [{ id: '', name: t('catalog.allSubcategories') }, ...dept.subcategories].map(({ id, name }) =>
            h('li', {}, h('a', {
              class: 'subcategory', href: departmentHref(dept.id, id), 'aria-current': (sub?.id ?? '') === id ? 'page' : null,
            }, name))))),
        canFilterLoose && h('div', { class: 'quick-filter' },
          h('button', { class: 'quick-filter__toggle', type: 'button', id: 'filter-loose', 'aria-pressed': String(loose), onclick: toggleLoose },
            icon(loose ? '✓' : uiIcon('sfusi')), t('catalog.looseFilter')),
          loose && h('p', { class: 'quick-filter__note' }, t('catalog.looseNote'))),
        all.length > 0 && h('sc-criteria-panel', {
          criteria, brands: options('brand'), formats: formatOptions(), open: panelOpen,
          'oncriteria-change': (e) => setCriterion(e.detail.key, e.detail.value, `crit-${e.detail.key}`),
          'onpanel-toggle': (e) => (panelOpen = e.detail),
        }),
        h('div', { class: 'results-bar' },
          h('p', { class: 'results-count' }, t('catalog.resultsCount', { n: count })),
          chips.length > 0 && h('ul', { class: 'chips', 'aria-label': t('catalog.criteria.active') }, chips)
        ),
        all.length === 0 && h('sc-empty-state', { text: t('catalog.noResults', { q }) }),
        all.length > 0 && count === 0 && h('sc-empty-state', { text: t('catalog.noResultsFiltered') }),
        order.filter((k) => filtered[k].length).map((key) => // RQ-01 CA2: empty groups are hidden
          h('section', { class: 'group', 'aria-labelledby': `group-${key}` },
            h('h2', { class: 'group__title', id: `group-${key}` }, groupTitle(key),
              h('span', { class: 'group__count' }, ` (${filtered[key].length})`)),
            h('div', { class: 'grid' }, filtered[key].slice(0, shown).map((p) => h('sc-product-card', { product: p, bought: bought.has(p.id) }))),
            filtered[key].length > shown && h('button', {
              class: 'btn group__more', type: 'button', id: `more-${key}`,
              onclick: () => { const next = filtered[key][shown]; shown += PAGE; rerender(`add-${next.id}`); },
            }, t('catalog.showMore', { n: Math.min(PAGE, filtered[key].length - shown) }))
          ))
      );

      const cartItemsCount = cartCount();
      const cartTotalFormatted = money(cartTotal(cartLines()));

      return [
        h('div', { class: 'catalog-layout' },
          mainContent,
          h('aside', { class: 'catalog-sidebar', 'aria-label': 'Carrello della spesa' },
            this.renderSideCart())),
        this.renderMobileFab(cartItemsCount, cartTotalFormatted)
      ];
    }

    renderMobileFab(count, total) {
      return h('button', {
        class: 'catalog-fab',
        type: 'button',
        id: 'catalog-fab-cart',
        'aria-label': `Carrello della spesa: ${count} prodotti, totale ${total}`,
        'aria-haspopup': 'dialog',
        onclick: () => {
          document.querySelector('sc-cart-drawer')?.open('catalog-fab-cart');
        },
      },
        h('span', { class: 'catalog-fab__icon-wrap', 'aria-hidden': 'true' },
          icon(uiIcon('carrello'))),
        h('span', { class: 'catalog-fab__label' }, 'Carrello'),
        h('span', { class: 'catalog-fab__badge' }, String(count)));
    }

    renderSideCart() {
      const lines = cartLines();
      const count = cartCount();
      const total = cartTotal(lines);
      const isEmpty = lines.length === 0;

      const minOrder = state.data?.delivery?.minOrder ?? 15;
      const minReached = total >= minOrder;
      const missing = Math.max(0, Math.round((minOrder - total) * 100) / 100);
      const percent = Math.min(100, Math.max(0, Math.round((total / minOrder) * 100)));
      const hasAvailable = lines.some((l) => !l.soldOut);
      const canCheckout = hasAvailable && minReached;

      const basketIcon = () => h('svg', {
        class: 'sidecart__basket-icon',
        viewBox: '0 0 48 48',
        width: '56',
        height: '56',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2.5',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
      },
        h('path', { d: 'M18 14V8a6 6 0 0 1 12 0v6' }),
        h('path', { d: 'M6 14h36l-4 24H10L6 14z' }),
        h('line', { x1: '6', y1: '22', x2: '42', y2: '22' }),
        h('line', { x1: '8', y1: '30', x2: '40', y2: '30' }),
        h('line', { x1: '16', y1: '14', x2: '18', y2: '38' }),
        h('line', { x1: '24', y1: '14', x2: '24', y2: '38' }),
        h('line', { x1: '32', y1: '14', x2: '30', y2: '38' }));

      if (isEmpty) {
        return h('div', { class: 'sidecart sidecart--empty' },
          h('div', { class: 'sidecart__empty-state' },
            basketIcon(),
            h('p', { class: 'sidecart__empty-text' }, 'Il carrello è vuoto'),
            h('p', { class: 'sidecart__empty-hint' }, 'Ricorda che puoi anche procedere con la scrittura della tua lista della spesa a mano libera.'),
            h('div', { class: 'cart-min-order cart-min-order--empty-info' },
              h('span', { class: 'cart-min-order__icon' }, 'ⓘ'),
              h('span', {}, `Minimo d'ordine per la consegna: ${money(minOrder)}`))),
          h('div', { class: 'sidecart__actions sidecart__empty-actions' },
            h('a', {
              class: 'btn sidecart__btn sidecart__btn--secondary',
              href: '#/lista',
              id: 'sidecart-create-list',
            }, 'Crea la tua lista'),
            h('button', {
              class: 'btn btn--primary sidecart__btn sidecart__checkout-btn sidecart__checkout-btn--disabled',
              type: 'button',
              disabled: true,
              id: 'sidecart-book-delivery',
            }, 'Prenota la consegna')));
      }

      return h('div', { class: 'sidecart' },
        h('div', { class: 'sidecart__header' },
          h('h2', { class: 'sidecart__title' }, t('cart.title')),
          h('span', { class: 'sidecart__count' }, t('cart.count', { count }))),
        h('div', { class: 'sidecart__body' },
          lines.some((l) => l.soldOut) && h('sc-notice', { kind: 'warning', text: t('cart.soldOutWarning') }),
          h('ul', { class: 'rows sidecart__rows' },
            lines.map((line) => h('li', {}, h('sc-cart-row', { line }))))),
        h('div', { class: 'sidecart__footer' },
          lines.some((l) => l.product.loose) && h('p', { class: 'sidecart__loose-note' }, t('cart.looseNote')),
          h('div', { class: `cart-min-order ${minReached ? 'cart-min-order--reached' : 'cart-min-order--warning'}` },
            h('div', { class: 'cart-min-order__header' },
              h('span', { class: 'cart-min-order__badge' }, minReached ? '✓ Minimo raggiunto' : `ⓘ Minimo d'ordine: ${money(minOrder)}`),
              h('span', { class: 'cart-min-order__progress-text' }, `${money(total)} / ${money(minOrder)}`)),
            h('div', { class: 'cart-min-order__track', 'aria-hidden': 'true' },
              h('div', { class: 'cart-min-order__fill', style: `width: ${percent}%` })),
            !minReached && h('p', { class: 'cart-min-order__msg' },
              `Aggiungi ancora `,
              h('strong', {}, money(missing)),
              ` per poter ordinare.`)),
          h('div', { class: 'sidecart__total-row' },
            h('span', { class: 'sidecart__total-label' }, t('cart.total')),
            h('strong', { class: 'sidecart__total-amount' }, money(total))),
          h('div', { class: 'sidecart__actions' },
            h('a', {
              class: 'btn sidecart__btn sidecart__btn--secondary',
              href: '#/lista',
              id: 'sidecart-create-list',
            }, 'Crea la tua lista'),
            h('button', {
              class: `btn btn--primary sidecart__btn sidecart__checkout-btn ${!canCheckout ? 'sidecart__checkout-btn--disabled' : ''}`,
              type: 'button',
              id: 'sidecart-confirm',
              disabled: !canCheckout,
              'aria-describedby': canCheckout ? null : 'sidecart-confirm-reason',
              onclick: () => {
                const proceed = () => {
                  if (!state.user) {
                    location.hash = '#/accedi?modo=registrazione&next=%23%2Fcassa';
                  } else {
                    location.hash = '#/cassa';
                  }
                };
                if (App.cart?.confirmSoldOutIfNeeded) {
                  App.cart.confirmSoldOutIfNeeded(proceed, 'sidecart-confirm');
                } else {
                  proceed();
                }
              },
            }, 'Prenota la consegna'),
            !canCheckout && h('p', { class: 'card__reason sidecart__reason', id: 'sidecart-confirm-reason' },
              !hasAvailable
                ? t('cart.confirmDisabled')
                : `Mancano ${money(missing)} per raggiungere il minimo d'ordine di ${money(minOrder)}.`))));
    }
  });
}
