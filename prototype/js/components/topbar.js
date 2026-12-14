'use strict';
// <sc-topbar> — styleguide 4.1 / STR-01 / PRE-02, layout from reference 06 and responsive header
// Desktop: brand + address + search with button + account + cart pill · main nav.
// Mobile:
// 1) Cart is removed from header and rendered as a floating action button (FAB) in the bottom right corner.
// 2) Search input is hidden by default and replaced by an icon button next to the address. On tap, it opens "search mode" with the full search bar and back arrow.
// 3) "Crea la tua lista" and "Catalogo" are always visible in the nav bar on mobile; on scroll down they hide smoothly, and on scroll pause or scroll up they reappear immediately.
{
  const { h, t, icon, picture, uiIcon, money, searchHref, AppElement } = App.dom;
  const { state, cartCount, cartLines } = App.store;
  const { cartTotal } = App.cart;

  let lastActive = '';

  customElements.define('sc-topbar', class extends AppElement {
    active = ''; // home | list | catalog | checkout | faq
    params = {};
    mobileSearchOpen = false;
    navHidden = false;

    _scrollListenerAttached = false;
    _lastScrollY = 0;
    _scrollPauseTimer = null;
    _onScroll = null;

    connectedCallback() {
      super.connectedCallback();
      this.setupScrollListener();
    }

    disconnectedCallback() {
      super.disconnectedCallback?.();
      this.cleanupScrollListener();
    }

    setupScrollListener() {
      if (this._scrollListenerAttached) return;
      this._scrollListenerAttached = true;
      this._lastScrollY = window.scrollY;

      this._onScroll = () => {
        const nav = this.querySelector('#topbar-nav');
        if (!nav) return;

        // Apply dynamic hide/show only on mobile
        if (!window.matchMedia('(max-width: 48rem)').matches) {
          if (this.navHidden) {
            this.navHidden = false;
            nav.classList.remove('topbar__nav--hidden');
          }
          return;
        }

        const currentScrollY = window.scrollY;
        const delta = currentScrollY - this._lastScrollY;

        if (this._scrollPauseTimer) {
          clearTimeout(this._scrollPauseTimer);
          this._scrollPauseTimer = null;
        }

        if (currentScrollY <= 20) {
          // At top of page: always visible
          this.navHidden = false;
          nav.classList.remove('topbar__nav--hidden');
        } else if (delta > 6) {
          // Scrolling DOWN: smoothly hide nav
          this.navHidden = true;
          nav.classList.add('topbar__nav--hidden');
        } else if (delta < -6) {
          // Scrolling UP: show nav immediately
          this.navHidden = false;
          nav.classList.remove('topbar__nav--hidden');
        }

        // Scrolling PAUSE: user stops scrolling for 350ms -> show nav
        this._scrollPauseTimer = setTimeout(() => {
          this.navHidden = false;
          nav.classList.remove('topbar__nav--hidden');
        }, 350);

        this._lastScrollY = currentScrollY;
      };

      window.addEventListener('scroll', this._onScroll, { passive: true });
    }

    cleanupScrollListener() {
      if (this._onScroll) {
        window.removeEventListener('scroll', this._onScroll);
        this._scrollListenerAttached = false;
      }
      if (this._scrollPauseTimer) {
        clearTimeout(this._scrollPauseTimer);
        this._scrollPauseTimer = null;
      }
    }

    renderMobileCartFab(count, total) {
      if (this.active === 'checkout') return null;
      return h('button', {
        class: 'catalog-fab mobile-cart-fab',
        type: 'button',
        id: 'mobile-cart-fab',
        'aria-label': t('header.cartLabel', { count, total }),
        'aria-haspopup': 'dialog',
        onclick: (e) => {
          document.querySelector('sc-cart-drawer')?.open(e.currentTarget.id);
        },
      },
        h('span', { class: 'catalog-fab__icon-wrap', 'aria-hidden': 'true' },
          icon(uiIcon('carrello'))),
        h('span', { class: 'catalog-fab__label' }, 'Carrello'),
        h('span', { class: 'catalog-fab__badge' }, String(count)));
    }

    render() {
      this.className = 'topbar';
      this.setAttribute('role', 'banner');

      if (this.active !== lastActive) {
        this.mobileSearchOpen = Boolean(this.params?.cerca);
        this.navHidden = false;
        lastActive = this.active;
      }

      const current = (nav) => (this.active === nav ? 'page' : null);
      const count = cartCount();
      const total = money(cartTotal(cartLines()));

      const search = (e) => {
        e.preventDefault();
        const q = (new FormData(e.target).get('q') || '').trim();
        this.mobileSearchOpen = false;
        location.hash = searchHref(q);
      };

      const openCart = (e) => document.querySelector('sc-cart-drawer').open(e.currentTarget.id);

      return [
        h('div', { class: 'topbar__main' },
          // Kept for desktop/fallback
          h('button', {
            class: 'btn btn--icon topbar__burger', type: 'button', id: 'nav-menu-toggle',
            'aria-label': t('header.menu'), 'aria-expanded': 'false', 'aria-controls': 'topbar-nav',
            onclick: () => {
              const nav = document.getElementById('topbar-nav');
              if (nav) nav.classList.toggle('topbar__nav--hidden');
            },
          }, icon('☰')),

          h('a', { class: 'brand', href: '#/', id: 'nav-home', 'aria-current': current('home') },
            h('img', { class: 'brand__logo', src: t('app.logo'), alt: t('app.logoAlt') })),

          // Address group: contains address button + search trigger icon for mobile
          h('div', { class: `topbar__address-group${this.mobileSearchOpen ? ' topbar__address-group--hidden' : ''}` },
            h('button', { // opens <sc-address-picker> (styleguide 3.16)
              class: 'topbar__address', type: 'button', id: 'address-toggle', 'aria-haspopup': 'dialog',
              'aria-label': t('addressPicker.open', { address: state.address }),
              onclick: () => document.querySelector('sc-address-picker').open(),
            },
              icon(uiIcon('indirizzo')),
              h('span', { class: 'topbar__address-text' }, state.address),
              h('span', { class: 'topbar__address-caret', 'aria-hidden': 'true' }, '▾')),

            // Mobile search trigger icon: sits beside address
            h('button', {
              class: 'btn btn--icon topbar__search-trigger',
              type: 'button',
              id: 'mobile-search-toggle',
              'aria-label': t('header.searchLabel'),
              'aria-expanded': String(this.mobileSearchOpen),
              onclick: () => {
                this.mobileSearchOpen = true;
                this.update();
                setTimeout(() => {
                  const input = document.getElementById('header-search');
                  if (input) {
                    input.focus();
                    input.select?.();
                  }
                }, 50);
              },
            }, picture(uiIcon('cerca')))),

          // Search form: always visible on desktop; on mobile shown only in search mode
          h('form', {
            class: `topbar__search${this.mobileSearchOpen ? ' topbar__search--open' : ''}`,
            role: 'search',
            onsubmit: search,
          },
            h('button', {
              class: 'btn btn--icon topbar__back',
              type: 'button',
              id: 'mobile-search-back',
              'aria-label': 'Chiudi ricerca',
              onclick: (e) => {
                e.preventDefault();
                this.mobileSearchOpen = false;
                this.update();
                setTimeout(() => document.getElementById('mobile-search-toggle')?.focus(), 50);
              },
            }, icon('←')),

            h('div', { class: 'topbar__search-field' },
              h('label', { class: 'visually-hidden', for: 'header-search' }, t('header.searchLabel')),
              h('span', { class: 'topbar__search-icon', 'aria-hidden': 'true' }, picture(uiIcon('cerca'))),
              h('input', {
                id: 'header-search',
                name: 'q',
                type: 'search',
                placeholder: t('header.searchPlaceholder'),
                autocomplete: 'off',
                value: this.params?.q || '',
                onkeydown: (e) => {
                  if (e.key === 'Escape') {
                    this.mobileSearchOpen = false;
                    this.update();
                    setTimeout(() => document.getElementById('mobile-search-toggle')?.focus(), 50);
                  }
                },
              })),

            h('button', { class: 'btn topbar__search-submit', type: 'submit' },
              h('span', { class: 'topbar__search-submit-icon', 'aria-hidden': 'true' }, picture(uiIcon('cerca'))),
              h('span', { class: 'topbar__search-submit-text' }, t('header.searchButton')))),

          h('div', { class: 'topbar__actions' },
            h('sc-account'),
            h('button', { // opens <sc-cart-drawer> (3.17) - desktop only
              class: 'btn btn--primary topbar__cart', type: 'button', id: 'nav-cart-pill', 'aria-haspopup': 'dialog',
              'aria-label': t('header.cartLabel', { count, total }),
              onclick: openCart,
            },
              icon(uiIcon('carrello')),
              h('span', { class: 'topbar__cart-total', 'aria-hidden': 'true' }, total),
              icon(`(${count})`)))
        ),

        // Navigation row: Crea la tua lista & Catalogo (always visible on mobile, collapses on scroll)
        h('nav', {
          class: `topbar__nav${this.navHidden ? ' topbar__nav--hidden' : ''}`,
          id: 'topbar-nav',
          'aria-label': t('nav.label'),
        },
          h('ul', { class: 'nav' },
            h('li', {}, h('a', { href: '#/lista', id: 'nav-list', 'aria-current': current('list') }, t('nav.list'))),
            h('li', {}, h('a', { href: '#/catalogo', id: 'nav-catalog', 'aria-current': current('catalog') }, t('nav.catalog'))))),

        // Mobile Floating Action Button (FAB) for the cart
        this.renderMobileCartFab(count, total),
      ];
    }
  });
}
