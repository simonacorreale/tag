'use strict';
// <sc-footer> — styleguide 4.4: same footer on every screen. Brand · shopping links · delivery help · TAG easter egg,
// then a green strip with copyright, prototype note and "Torna su". main.js sets `active` and calls update() on every render.
{
  const { h, t, icon, AppElement } = App.dom;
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

      // LinkedIn SVG icon
      const linkedinIcon = h('svg', {
        class: 'footer__linkedin-icon',
        viewBox: '0 0 24 24',
        width: '16',
        height: '16',
        fill: 'currentColor',
        'aria-hidden': 'true'
      },
        h('path', { d: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 0 0 1.6-1.6c0-.88-.72-1.6-1.6-1.6a1.6 1.6 0 0 0-1.6 1.6c0 .88.72 1.6 1.6 1.6m1.4 9.74v-8.37H5.06v8.37h2.8z' })
      );

      return [
        h('div', { class: 'footer__main' },
          h('div', { class: 'footer__brand' },
            h('a', { class: 'brand', href: '#/' }, h('img', { class: 'brand__logo', src: t('app.logo'), alt: t('app.logoAlt') })),
            h('p', { class: 'footer__tagline' }, 'La spesa di quartiere a Napoli, selezionata e consegnata a casa tua.')),
          column('footer-shop', t('footer.shopTitle'), [
            link('#/', t('nav.home'), 'home'),
            link('#/lista', t('nav.list'), 'list'),
            link('#/catalogo', t('nav.catalog'), 'catalog'),
            h('button', { // opens the cart drawer, like the header
              class: 'footer__link-button', type: 'button', id: 'footer-cart', 'aria-haspopup': 'dialog',
              onclick: () => document.querySelector('sc-cart-drawer').open('footer-cart'),
            }, t('nav.cart')),
          ]),
          h('div', { class: 'footer__col' },
            h('h2', { class: 'footer__title' }, t('footer.helpTitle')),
            h('ul', { class: 'footer__list footer__list--text' },
              state.data.content.footer.help.map((line) => h('li', {}, line)),
              h('li', {}, link('#/faq', 'Domande frequenti (FAQ)', 'faq')))),
          h('div', { class: 'footer__col footer__col--tag' },
            h('h2', { class: 'footer__title' }, 'Progetto finale'),
            h('div', { class: 'footer__easter-egg' },
              h('div', { class: 'footer__tag-badge-row' },
                h('img', { class: 'footer__tag-logo', src: 'assets/brand/tag-logo.png', alt: 'Talent Garden logo' }),
                h('div', { class: 'footer__tag-meta' },
                  h('span', { class: 'footer__tag-pill' }, 'Talent Garden'),
                  h('strong', { class: 'footer__tag-title' }, 'Project Work'))),
              h('p', { class: 'footer__tag-desc' }, 'Prototipo sviluppato come progetto per TAG.'),
              h('div', { class: 'footer__creator' },
                h('span', { class: 'footer__creator-label' }, 'Created by'),
                h('a', {
                  class: 'footer__creator-link',
                  href: 'https://www.linkedin.com/in/simona-correale/',
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  'aria-label': 'Profilo LinkedIn di Simona Correale (apre una nuova scheda)'
                },
                  linkedinIcon,
                  h('span', {}, 'Simona Correale'),
                  h('span', { class: 'footer__creator-arrow', 'aria-hidden': 'true' }, '↗')
                ))))),

        h('div', { class: 'footer__bottom' },
          h('p', {}, t('footer.copyright', { year: new Date().getFullYear() })),
          h('p', {}, t('footer.prototype')),
          h('button', {
            class: 'btn btn--link footer__top', type: 'button',
            onclick: () => {
              const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              window.scrollTo({
                top: 0,
                left: 0,
                behavior: prefersReduced ? 'auto' : 'smooth',
              });
              const navHome = document.getElementById('nav-home');
              if (navHome) {
                if (prefersReduced) {
                  navHome.focus();
                } else {
                  let focused = false;
                  const setFocus = () => {
                    if (focused) return;
                    focused = true;
                    navHome.focus({ preventScroll: true });
                    window.removeEventListener('scrollend', setFocus);
                  };
                  if ('onscrollend' in window) {
                    window.addEventListener('scrollend', setFocus, { once: true });
                  }
                  setTimeout(setFocus, 600);
                }
              }
            },
          }, icon('↑ '), t('footer.backToTop'))),
      ];
    }
  });
}
