'use strict';
// <sc-topbar> — styleguide 4.1 / STR-01 / PRE-02, layout from reference 06 and the header layout requested on 2026-11-30:
// brand + address + search with its button + account + cart pill · main nav.
// Phones: menu button + brand + account + cart · address · back + search + round search button; the nav row opens from the menu button.
// main.js sets `active` and calls update() on every render.
{
  const { h, t, icon, picture, uiIcon, money, searchHref, AppElement } = App.dom;
  const { state, cartCount, cartLines } = App.store;
  const { cartTotal } = App.cart;

  // phones: the nav row is toggled by the menu button and closes on navigation (state survives re-renders)
  let menuOpen = false;
  let lastActive = '';

  customElements.define('sc-topbar', class extends AppElement {
    active = ''; // home | list | catalog | checkout

    render() {
      this.className = 'topbar';
      this.setAttribute('role', 'banner');
      if (this.active !== lastActive) { menuOpen = false; lastActive = this.active; }
      const current = (nav) => (this.active === nav ? 'page' : null);
      const count = cartCount();
      const total = money(cartTotal(cartLines()));

      const search = (e) => {
        e.preventDefault();
        location.hash = searchHref(new FormData(e.target).get('q').trim());
      };

      const openCart = (e) => document.querySelector('sc-cart-drawer').open(e.currentTarget.id);

      const toggleMenu = () => {
        menuOpen = !menuOpen;
        this.update();
        document.getElementById('nav-menu-toggle').focus();
      };

      return [
        h('div', { class: 'topbar__main' },
          h('button', {
            class: 'btn btn--icon topbar__burger', type: 'button', id: 'nav-menu-toggle',
            'aria-label': t('header.menu'), 'aria-expanded': String(menuOpen), 'aria-controls': 'topbar-nav',
            onclick: toggleMenu,
          }, icon('☰')),
          h('a', { class: 'brand', href: '#/', id: 'nav-home', 'aria-current': current('home') }, h('img', { class: 'brand__logo', src: t('app.logo'), alt: t('app.logoAlt') })),
          h('button', { // opens <sc-address-picker> (styleguide 3.16)
            class: 'topbar__address', type: 'button', id: 'address-toggle', 'aria-haspopup': 'dialog',
            'aria-label': t('addressPicker.open', { address: state.address }),
            onclick: () => document.querySelector('sc-address-picker').open(),
          },
            icon(uiIcon('indirizzo')),
            h('span', { class: 'topbar__address-text' }, state.address),
            h('span', { class: 'topbar__address-caret', 'aria-hidden': 'true' }, '▾')),
          h('form', { class: 'topbar__search', role: 'search', onsubmit: search },
            this.active !== 'home' && h('button', {
              class: 'btn btn--icon topbar__back', type: 'button', 'aria-label': t('header.back'),
              onclick: () => history.back(),
            }, icon('←')),
            h('div', { class: 'topbar__search-field' },
              h('label', { class: 'visually-hidden', for: 'header-search' }, t('header.searchLabel')),
              h('span', { class: 'topbar__search-icon', 'aria-hidden': 'true' }, picture(uiIcon('cerca'))),
              h('input', { id: 'header-search', name: 'q', type: 'search', placeholder: t('header.searchPlaceholder'), autocomplete: 'off' })),
            h('button', { class: 'btn btn--primary topbar__search-submit', type: 'submit' },
              h('span', { class: 'topbar__search-submit-icon', 'aria-hidden': 'true' }, picture(uiIcon('cerca'))),
              h('span', { class: 'topbar__search-submit-text' }, t('header.searchButton')))),
          h('div', { class: 'topbar__actions' },
            h('sc-account'),
            h('button', { // opens <sc-cart-drawer> (3.17)
              class: 'btn btn--primary topbar__cart', type: 'button', id: 'nav-cart-pill', 'aria-haspopup': 'dialog',
              'aria-label': t('header.cartLabel', { count, total }),
              onclick: openCart,
            },
              icon(uiIcon('carrello')),
              h('span', { class: 'topbar__cart-total', 'aria-hidden': 'true' }, total),
              icon(`(${count})`)))
        ),

        h('nav', { class: `topbar__nav${menuOpen ? ' topbar__nav--open' : ''}`, id: 'topbar-nav', 'aria-label': t('nav.label') },
          h('ul', { class: 'nav' },
            h('li', {}, h('a', { href: '#/lista', id: 'nav-list', 'aria-current': current('list') }, t('nav.list'))),
            h('li', {}, h('a', { href: '#/catalogo', id: 'nav-catalog', 'aria-current': current('catalog') }, t('nav.catalog'))))), // the cart lives in the header pill and the footer, not in the nav
      ];
    }
  });
}
