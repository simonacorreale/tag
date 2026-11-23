'use strict';
// <sc-hero> — styleguide 3.10, layout from reference 06: full-width flat-lay of products, centred message, one dark action,
// prev/next + dots below. Manual only (no autoplay, styleguide 2.7). The current slide title is the screen h1.
{
  const { h, t, AppElement } = App.dom;
  let current = 0; // survives re-renders of the home

  customElements.define('sc-hero', class extends AppElement {
    slides = []; // [{ eyebrow, title, action, href }]
    images = []; // product emoji laid out like a flat-lay photo
    label = '';

    go(index, focusId) {
      current = (index + this.slides.length) % this.slides.length;
      this.update();
      document.getElementById(focusId)?.focus();
    }

    render() {
      const total = this.slides.length;
      const slide = this.slides[current % total];
      this.className = 'hero';
      this.setAttribute('role', 'region');
      this.setAttribute('aria-roledescription', 'carousel');
      this.setAttribute('aria-label', this.label);

      return [
        h('div', { class: 'hero__stage' },
          h('div', { class: 'hero__art', 'aria-hidden': 'true' },
            this.images.map((img) => h('span', { class: 'hero__item' }, img))),
          h('div', { class: 'hero__content', 'aria-live': 'polite' },
            h('p', { class: 'hero__eyebrow' }, slide.eyebrow),
            h('h1', { id: 'screen-title', tabindex: '-1' }, slide.title),
            h('a', { class: 'btn btn--primary hero__action', href: slide.href }, slide.action))),
        h('div', { class: 'pager' },
          h('button', { class: 'pager__arrow', type: 'button', id: 'hero-prev', 'aria-label': t('home.prev'), onclick: () => this.go(current - 1, 'hero-prev') }, '‹'),
          this.slides.map((_, i) => h('button', {
            class: 'pager__dot', type: 'button', id: `hero-dot-${i}`,
            'aria-label': t('home.goTo', { n: i + 1, total }),
            'aria-current': i === current % total ? 'true' : null,
            onclick: () => this.go(i, `hero-dot-${i}`),
          })),
          h('button', { class: 'pager__arrow', type: 'button', id: 'hero-next', 'aria-label': t('home.next'), onclick: () => this.go(current + 1, 'hero-next') }, '›')),
      ];
    }
  });
}
