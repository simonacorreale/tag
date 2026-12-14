'use strict';
// <sc-hero> — styleguide 3.10, from reference 04: basket full of products, with title and the two main actions over it.
// The slide title is the screen h1.
{
  const { h, AppElement } = App.dom;

  customElements.define('sc-hero', class extends AppElement {
    slides = []; // [{ eyebrow, title }]
    actions = null; // { primary, secondary }, each { label, href }: the same on every slide
    image = null; // { src, alt }: the same basket on every slide
    label = '';

    render() {
      const slide = this.slides[0] || {};
      const { primary, secondary } = this.actions;
      this.className = 'hero';
      this.setAttribute('role', 'region');
      this.setAttribute('aria-label', this.label);

      return h('div', { class: 'hero__stage' },
        h('img', { class: 'hero__image', src: this.image.src, alt: this.image.alt, width: 2240, height: 1376 }),
        h('div', { class: 'hero__content' },
          h('div', { class: 'hero__text' },
            h('p', { class: 'hero__eyebrow' }, slide.eyebrow),
            h('h1', { id: 'screen-title', tabindex: '-1' }, slide.title)),
          h('div', { class: 'hero__actions' },
            h('a', { class: 'btn hero__action', id: 'hero-list', href: primary.href }, primary.label),
            h('a', { class: 'btn hero__action hero__action--secondary', id: 'hero-search', href: secondary.href }, secondary.label))));
    }
  });
}
