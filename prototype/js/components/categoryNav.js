'use strict';
// <sc-category-nav> — styleguide 3.11: departments, each linking to the catalogue filtered by department.
// variant 'tiles' (catalogue, reference 03 selectors) or 'showcase' (home, reference 06 "Shop by Category").
{
  const { h, AppElement } = App.dom;

  customElements.define('sc-category-nav', class extends AppElement {
    departments = [];
    active = null;    // department id, '' for "all", null for none
    allLabel = '';    // shows an "all" tile when set
    allImage = '🧺';
    label = '';
    variant = 'tiles';

    render() {
      const tile = (id, name, image, href) => h('li', {},
        h('a', { class: 'category', href, 'aria-current': this.active === id ? 'page' : null },
          h('span', { class: 'category__image', 'aria-hidden': 'true' }, image),
          h('span', { class: 'category__name' }, name)));

      return h('nav', { 'aria-label': this.label },
        h('ul', { class: `categories categories--${this.variant}` },
          this.allLabel && tile('', this.allLabel, this.allImage, '#/catalogo'),
          this.departments.map((d) => tile(d.id, d.name, d.image, `#/catalogo?reparto=${d.id}`))));
    }
  });
}
