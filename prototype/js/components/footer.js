'use strict';
// <sc-footer> — styleguide 4.4: same footer on every screen. Brand + tagline · shopping links · departments · delivery help,
// then a green strip with copyright, prototype note and "Torna su". main.js sets `active` and calls update() on every render.
{
  const { h, t, icon, departmentHref, AppElement } = App.dom;
  const { state } = App.store;

  customElements.define('sc-footer', class extends AppElement {
    active = ''; // home | list | catalog | checkout, as in the top bar

    render() {
      this.className = 'footer';
      this.setAttribute('role', 'contentinfo');
      this.setAttribute('aria-label', t('footer.label'));
      const current = (nav) => (this.active === nav ? 'page' : null);
      const column = (id, title, items, wide) => h('nav', { class: `footer__col${wide ? ' footer__col--wide' : ''}`, 'aria-labelledby': id },
        h('h2', { class: 'footer__title', id }, title),
        h('ul', { class: 'footer__list' }, items.map((item) => h('li', {}, item))));
      const link = (href, text, nav) => h('a', { href, 'aria-current': nav ? current(nav) : null }, text);

      return [
        h('div', { class: 'footer__main' },
          h('div', { class: 'footer__brand' },
            h('a', { class: 'brand', href: '#/' }, h('img', { class: 'brand__logo', src: t('app.logo'), alt: t('app.logoAlt') })),
            h('p', { class: 'footer__tagline' }, t('footer.tagline'))),
          column('footer-shop', t('footer.shopTitle'), [
            link('#/', t('nav.home'), 'home'),
            link('#/lista', t('nav.list'), 'list'),
            link('#/catalogo', t('nav.catalog'), 'catalog'),
            h('button', { // opens the cart drawer, like the header
              class: 'footer__link-button', type: 'button', id: 'footer-cart', 'aria-haspopup': 'dialog',
              onclick: () => document.querySelector('sc-cart-drawer').open('footer-cart'),
            }, t('nav.cart')),
          ]),
          column('footer-departments', t('footer.departmentsTitle'),
            state.data.catalog.departments.map((d) => link(departmentHref(d.id), d.name)), true),
          h('div', { class: 'footer__col' },
            h('h2', { class: 'footer__title' }, t('footer.helpTitle')),
            h('ul', { class: 'footer__list footer__list--text' },
              state.data.content.footer.help.map((line) => h('li', {}, line))))),

        h('div', { class: 'footer__bottom' },
          h('p', {}, t('footer.copyright', { year: new Date().getFullYear() })),
          h('p', {}, t('footer.prototype')),
          h('button', {
            class: 'btn btn--link footer__top', type: 'button',
            onclick: () => { window.scrollTo({ top: 0 }); document.getElementById('nav-home')?.focus(); },
          }, icon('↑ '), t('footer.backToTop'))),
      ];
    }
  });
}
