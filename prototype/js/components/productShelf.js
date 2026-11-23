'use strict';
// <sc-product-shelf> — styleguide 3.12, reference 06 "Best Sellers": heading + "Vedi tutti i prodotti",
// a horizontally scrolling row of shop cards, prev/next + one dot per page below.
{
  const { h, t, AppElement } = App.dom;
  const scrollMemory = new Map(); // shelfId -> scrollLeft: a cart change re-renders the home, keep the position

  customElements.define('sc-product-shelf', class extends AppElement {
    heading = '';
    shelfId = '';
    link = null;          // { label, ariaLabel, href } — optional
    products = [];
    bought = new Set();

    page() { return Math.round(this.track.scrollLeft / this.track.clientWidth); }
    scrollToPage(i) { this.track.scrollTo({ left: i * this.track.clientWidth, behavior: 'smooth' }); }
    markDot() {
      this.pager.querySelectorAll('.pager__dot')
        .forEach((dot, i) => dot.setAttribute('aria-current', String(i === this.page())));
    }

    render() {
      const titleId = `shelf-${this.shelfId}`;
      this.className = 'shelf';
      this.setAttribute('role', 'region');
      this.setAttribute('aria-labelledby', titleId);

      let timer;
      this.track = h('div', {
        class: 'shelf__track',
        onscroll: () => {
          scrollMemory.set(this.shelfId, this.track.scrollLeft);
          clearTimeout(timer);
          timer = setTimeout(() => this.markDot(), 80);
        },
      }, this.products.map((p) => h('sc-product-card', {
        product: p, bought: this.bought.has(p.id), scope: `${this.shelfId}-`, variant: 'shop',
      })));
      this.pager = h('div', { class: 'pager', hidden: true });

      return [
        h('div', { class: 'shelf__head' },
          h('h2', { id: titleId }, this.heading),
          this.link && h('a', { class: 'shelf__link', href: this.link.href, 'aria-label': this.link.ariaLabel }, this.link.label)),
        this.track,
        this.pager,
      ];
    }

    // pages depend on the screen width, so they are measured once the track is laid out.
    // shortcut: not recomputed on window resize; add a ResizeObserver if that matters.
    rendered() {
      const { track, pager } = this;
      const titleId = `shelf-${this.shelfId}`;
      track.scrollLeft = scrollMemory.get(this.shelfId) ?? 0;
      const pages = Math.round(track.scrollWidth / track.clientWidth);
      pager.hidden = pages < 2;
      pager.replaceChildren(
        h('button', { class: 'pager__arrow', type: 'button', id: `${titleId}-prev`, 'aria-label': `${t('home.prev')}: ${this.heading}`, onclick: () => this.scrollToPage(this.page() - 1) }, '‹'),
        ...Array.from({ length: pages }, (_, i) => h('button', {
          class: 'pager__dot', type: 'button', tabindex: '-1', 'aria-hidden': 'true', // arrows are enough for keyboard users
          onclick: () => this.scrollToPage(i),
        })),
        h('button', { class: 'pager__arrow', type: 'button', id: `${titleId}-next`, 'aria-label': `${t('home.next')}: ${this.heading}`, onclick: () => this.scrollToPage(this.page() + 1) }, '›'));
      this.markDot();
    }
  });
}
