'use strict';
// <sc-home-screen> — styleguide 4.2 Home, same sequence as reference 06:
// hero slider · "per reparto" showcase · "a modo tuo" band · "Già comprati" shelf · one shelf per department.
// Not carried over (no data or outside moment B): promo codes, star ratings, diet icons, store picker.
{
  const { h, t, AppElement } = App.dom;
  const { state, boughtIds, getProduct } = App.store;

  customElements.define('sc-home-screen', class extends AppElement {
    render() {
      const { departments, products } = state.data.catalog;
      const home = state.data.content.home;
      const bought = boughtIds();
      const boughtProducts = [...bought].map(getProduct).filter(Boolean);

      this.className = 'screen screen--home';
      this.setAttribute('role', 'region');
      this.setAttribute('aria-labelledby', 'screen-title');

      return [
        h('sc-hero', {
          slides: home.slides,
          label: t('home.slidesLabel'),
          images: products.map((p) => p.image).filter((img, i, all) => all.indexOf(img) === i).slice(0, 21),
        }),
        h('section', { class: 'home-section home-section--center', 'aria-labelledby': 'home-departments' },
          h('h2', { id: 'home-departments' }, t('home.departmentsTitle')),
          h('sc-category-nav', { departments, label: t('home.departmentsTitle'), variant: 'showcase' })),
        h('section', { class: 'home-section home-section--center home-band', 'aria-labelledby': 'home-modes' },
          h('h2', { id: 'home-modes' }, t('home.modesTitle')),
          h('sc-shopping-modes', { modes: home.modes })),
        boughtProducts.length > 0 && h('sc-product-shelf', {
          heading: t('home.boughtTitle'), shelfId: 'bought', products: boughtProducts, bought,
        }),
        departments.map((d) => h('sc-product-shelf', {
          heading: d.name,
          shelfId: d.id,
          link: { label: t('home.viewAll'), ariaLabel: t('home.viewAllLabel', { name: d.name }), href: `#/catalogo?reparto=${d.id}` },
          products: products.filter((p) => p.department === d.id),
          bought,
        })),
      ];
    }
  });
}
