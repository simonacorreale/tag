'use strict';
// <sc-shopping-modes> — styleguide 3.13, the "Shop by Lifestyle" band of reference 06 mapped to the ways this app helps:
// pastel circle with an image, title, one line, each a link.
{
  const { h, AppElement } = App.dom;

  customElements.define('sc-shopping-modes', class extends AppElement {
    modes = []; // [{ image, tone, title, text, href }]

    render() {
      return h('ul', { class: 'modes' }, this.modes.map((m) => h('li', {},
        h('a', { class: 'mode', href: m.href },
          h('span', { class: `mode__image mode__image--${m.tone}`, 'aria-hidden': 'true' }, m.image),
          h('span', { class: 'mode__title' }, m.title),
          h('span', { class: 'mode__text' }, m.text)))));
    }
  });
}
