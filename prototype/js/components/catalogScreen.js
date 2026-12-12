'use strict';
// <sc-catalog-screen> — STR-03 / STR-04 / COM-03 / COM-04 / COM-05: grouped search and criteria.
{
  const { h, t, icon, searchHref, rerender, AppElement } = App.dom;
  const { state, boughtIds } = App.store;
  const { groupResults, applyCriteria } = App.search;
  const { say } = App.announcer;

  const GROUPS = ['bought', 'product', 'contains'];
  let lastQuery = null;
  let criteria = { brand: '', format: '', sort: '' };
  let panelOpen = window.matchMedia('(min-width: 48rem)').matches;

  customElements.define('sc-catalog-screen', class extends AppElement {
    params = {};

    render() {
      const q = this.params.q ?? '';
      const { departments } = state.data.catalog;
      const dept = departments.find((d) => d.id === this.params.reparto);
      if (`${q}|${dept?.id}` !== lastQuery) {
        criteria = { brand: '', format: '', sort: '' }; // new search or department, fresh criteria
        lastQuery = `${q}|${dept?.id}`;
      }
      const products = state.data.catalog.products.filter((p) => !dept || p.department === dept.id);
      const bought = boughtIds();
      // "solo sfusi" lives in the address, so links and the back button can carry it
      const canFilterLoose = !q && Boolean(dept) && products.some((p) => p.loose);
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
        history.replaceState(null, '', `#/catalogo?reparto=${dept.id}${loose ? '' : '&sfusi=1'}`);
        rerender('filter-loose');
        say(t('catalog.resultsCount', { n: applyCriteria(all, { ...criteria, loose: !loose }).length }));
      };
      const options = (key) => [...new Set(all.map((p) => p[key]))].sort();

      const chips = Object.entries(criteria).filter(([, v]) => v).map(([key, value]) =>
        h('li', {}, h('sc-chip', {
          label: key === 'sort' ? t('catalog.criteria.sortUnitAsc') : `${t(`catalog.criteria.${key}`)}: ${value}`,
          removeLabel: t('catalog.criteria.remove'),
          chipId: `chip-${key}`,
          'onchip-remove': () => setCriterion(key, '', 'crit-brand'),
        })));

      const groupTitle = (key) => (key === 'all' ? dept?.name ?? t('catalog.browseAll') : t(`catalog.groups.${key}`));
      const order = q ? GROUPS : ['all'];

      this.setRegion('screen');

      return [
        h('h1', { id: 'screen-title', tabindex: '-1' }, t('catalog.title')),
        h('sc-search-bar', {
          query: q,
          'onsearch-submit': (e) => (location.hash = searchHref(e.detail)),
        }),
        h('sc-category-nav', {
          departments, label: t('catalog.departmentsLabel'), allLabel: t('catalog.allDepartments'),
          active: q ? null : dept?.id ?? '',
        }),
        canFilterLoose && h('div', { class: 'quick-filter' },
          h('button', { class: 'quick-filter__toggle', type: 'button', id: 'filter-loose', 'aria-pressed': String(loose), onclick: toggleLoose },
            icon(loose ? '✓' : '⚖️'), t('catalog.looseFilter')),
          loose && h('p', { class: 'quick-filter__note' }, t('catalog.looseNote'))),
        all.length > 0 && h('sc-criteria-panel', {
          criteria, brands: options('brand'), formats: options('format'), open: panelOpen,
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
            h('div', { class: 'grid' }, filtered[key].map((p) => h('sc-product-card', { product: p, bought: bought.has(p.id) })))
          )),
      ];
    }
  });
}
