'use strict';
// <sc-faq-screen> — Domande frequenti su una pagina dedicata (#/faq).
{
  const { h, t, icon, AppElement } = App.dom;
  const { state } = App.store;

  customElements.define('sc-faq-screen', class extends AppElement {
    render() {
      const faq = state.data.content.faq;
      this.setRegion('screen screen--faq');

      return [
        h('h1', { id: 'screen-title', tabindex: '-1' }, faq.title),
        h('p', { class: 'lead' }, faq.intro),

        h('div', { class: 'faq__list' },
          faq.items.map((item) =>
            h('details', { class: 'faq__item' },
              h('summary', { class: 'faq__question' },
                h('span', { class: 'faq__question-text' }, item.q)),
              h('div', { class: 'faq__answer' },
                h('p', {}, item.a))))),

        h('aside', { class: 'faq__support' },
          h('h2', { class: 'faq__support-title' }, 'Hai altre domande o ti serve aiuto?'),
          h('p', { class: 'faq__support-text' }, 'Il nostro servizio clienti a Napoli è a tua disposizione tutti i giorni dalle 8:00 alle 21:00.'),
          h('div', { class: 'faq__support-actions' },
            h('a', { class: 'btn', href: 'mailto:supporto@azzicco.it' }, icon('✉ '), 'Scrivi a supporto@azzicco.it'),
            h('a', { class: 'btn', href: 'tel:+3908119368240' }, icon('📞 '), '+39 081 1936 8240'),
            h('a', { class: 'btn btn--primary', href: '#/' }, icon('← '), 'Torna alla spesa'))),
      ];
    }
  });
}
