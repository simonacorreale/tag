'use strict';
// <sc-topbar> — styleguide 4.1 / STR-01 / PRE-02, layout from reference 06:
// notice strip · brand + search + list button + cart pill (count and total) · departments menu + main nav + shortcuts.
// main.js sets `active` and calls update() on every render.
{
  const { h, t, money, AppElement } = App.dom;
  const { state, cartCount, cartLines } = App.store;
  const { cartTotal } = App.cart;

  customElements.define('sc-topbar', class extends AppElement {
    active = ''; // home | list | catalog | cart

    render() {
      this.className = 'topbar';
      this.setAttribute('role', 'banner');
      const current = (nav) => (this.active === nav ? 'page' : null);
      const count = cartCount();
      const total = money(cartTotal(cartLines()));

      const search = (e) => {
        e.preventDefault();
        const q = new FormData(e.target).get('q').trim();
        location.hash = q ? `#/catalogo?q=${encodeURIComponent(q)}` : '#/catalogo';
      };

      const info = (image, { label, value }, href) => h('a', { class: 'topbar__info', href },
        h('span', { class: 'topbar__info-image', 'aria-hidden': 'true' }, image),
        h('span', { class: 'topbar__info-text' },
          h('span', { class: 'topbar__info-label' }, label),
          h('span', { class: 'topbar__info-value' }, value)));

      return [
        h('p', { class: 'topbar__notice' }, t('header.notice')),

        h('div', { class: 'topbar__main' },
          h('a', { class: 'brand', href: '#/', id: 'nav-home', 'aria-current': current('home') }, t('app.title')),
          h('form', { class: 'topbar__search', role: 'search', onsubmit: search },
            h('label', { class: 'visually-hidden', for: 'header-search' }, t('header.searchLabel')),
            h('span', { class: 'topbar__search-icon', 'aria-hidden': 'true' }, '⌕'),
            h('input', { id: 'header-search', name: 'q', type: 'search', placeholder: t('header.searchPlaceholder'), autocomplete: 'off' })),
          h('div', { class: 'topbar__actions' },
            h('a', { class: 'btn', href: '#/lista', id: 'nav-list-button' }, t('header.listButton')),
            h('sc-account'),
            h('a', {
              class: 'btn btn--primary topbar__cart', href: '#/carrello', id: 'nav-cart-pill',
              'aria-current': current('cart'),
              'aria-label': t('header.cartLabel', { count, total }),
            },
              h('span', { 'aria-hidden': 'true' }, '🛒'),
              h('span', { 'aria-hidden': 'true' }, `${total} (${count})`)))
        ),

        h('div', { class: 'topbar__nav' },
          h('nav', { class: 'topbar__nav-main', 'aria-label': t('nav.label') },
            h('details', { class: 'topbar__menu' },
              h('summary', {}, t('header.departmentsMenu')),
              h('ul', { class: 'topbar__menu-list' },
                state.data.catalog.departments.map((d) => h('li', {},
                  h('a', { href: `#/catalogo?reparto=${d.id}` },
                    h('span', { 'aria-hidden': 'true' }, `${d.image} `), d.name))))),
            h('ul', { class: 'nav' },
              h('li', {}, h('a', { href: '#/lista', id: 'nav-list', 'aria-current': current('list') }, t('nav.list'))),
              h('li', {}, h('a', { href: '#/catalogo', id: 'nav-catalog', 'aria-current': current('catalog') }, t('nav.catalog'))),
              h('li', {}, h('a', { href: '#/carrello', id: 'nav-cart', 'aria-current': current('cart') },
                t('nav.cart'), ' ',
                h('span', { class: 'badge' },
                  h('span', {}, String(count)),
                  h('span', { class: 'visually-hidden' }, t('nav.cartCount'))))))),
          h('div', { class: 'topbar__infos', role: 'group', 'aria-label': t('header.secondaryLabel') },
            info('📝', state.data.content.header.infoList, '#/lista'),
            info('⚖️', state.data.content.header.infoLoose, '#/catalogo?reparto=frutta-verdura'))
        ),
      ];
    }
  });
}
