'use strict';
// <sc-checkout-screen> — styleguide 4.2 "Cassa" / 3.18 slot picker / 3.19 payment (requested 2026-12-10).
// #/cassa: choose when to deliver (express or a slot, held for holdMinutes) · #/cassa?passo=pagamento: payment
// (card, or pay on delivery; no real charge) → placeOrder → #/riepilogo. Nothing leaves the page; card fields are never stored by the browser.
{
  const { h, t, icon, picture, uiIcon, money, focusById, AppElement } = App.dom;
  const { state, cartLines, bookSlot, placeOrder } = App.store;
  const { cartTotal } = App.cart;
  const D = App.delivery;
  const { say } = App.announcer;

  // screen state survives the re-render that follows every store change
  let dayOffset = null; // selected day tab; null = first day with a free slot
  let method = 'card'; // card | cod
  const emptyCard = () => ({ number: '', expiry: '', cvc: '', name: '' });
  let card = emptyCard();
  let errors = {};
  let busy = false; // payment in progress
  let notice = null; // declined | expired

  const fmt = (options) => new Intl.DateTimeFormat(state.data.content.format.locale, options);
  const longDay = (date) => fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(date);
  const heldUntilText = () => t('checkout.heldUntil', { time: fmt({ hour: '2-digit', minute: '2-digit' }).format(state.booking.heldUntil) });
  const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /** "giovedì 11 dicembre, 18:00–20:00" or the express sentence. */
  function slotText(booking) {
    if (booking.express) return t('summary.express', { minutes: state.data.delivery.express.minutes });
    const day = D.days(new Date(), state.data.delivery)[booking.offset].date;
    return `${longDay(day)}, ${booking.from}–${booking.to}`;
  }
  App.checkout = { slotText }; // the summary screen writes the slot the same way

  function resetPayment() {
    card = emptyCard();
    errors = {}; busy = false; notice = null;
  }

  /** What may be shown of the card: brand and last four digits. */
  const cardSummary = () => ({ brand: D.cardBrand(card.number), last4: D.digits(card.number).slice(-4) });

  customElements.define('sc-checkout-screen', class extends AppElement {
    params = {};

    render() {
      if (!state.user) {
        location.replace('#/accedi?modo=registrazione&next=%23%2Fcassa');
        return null;
      }

      const lines = cartLines();
      const step = this.params.passo === 'pagamento' && state.booking ? 'payment' : 'delivery';
      this.setRegion('screen checkout');

      if (!lines.some((l) => !l.soldOut)) {
        return [
          h('h1', { id: 'screen-title', tabindex: '-1' }, t('nav.checkout')),
          h('sc-empty-state', { text: t('checkout.emptyCart'), actionLabel: t('cart.emptyAction'), actionHref: '#/lista' }),
        ];
      }

      const minOrder = state.data?.delivery?.minOrder ?? 15;
      const subtotal = cartTotal(lines);
      if (subtotal < minOrder) {
        return [
          h('h1', { id: 'screen-title', tabindex: '-1' }, t('nav.checkout')),
          h('sc-empty-state', {
            text: `Il minimo d'ordine per la consegna a domicilio è di ${money(minOrder)}. Il tuo carrello attuale è di ${money(subtotal)}: mancano ${money(minOrder - subtotal)} per procedere con l'ordine.`,
            actionLabel: 'Aggiungi prodotti dal catalogo',
            actionHref: '#/catalogo'
          }),
        ];
      }

      return [
        this.renderSteps(step === 'delivery' ? 0 : 1),
        h('div', { class: 'checkout__layout' },
          h('div', { class: 'checkout__main' }, step === 'delivery' ? this.renderDelivery() : this.renderPayment(lines)),
          this.renderAside(lines)),
      ];
    }

    renderSteps(current) {
      const steps = state.data.content.checkout.steps;
      return h('ol', { class: 'steps', 'aria-label': t('checkout.stepsLabel') },
        steps.map((label, i) => h('li', {
          class: `steps__item${i < current ? ' steps__item--done' : ''}${i === current ? ' steps__item--current' : ''}`,
          'aria-current': i === current ? 'step' : null,
        },
          h('span', { class: 'steps__dot', 'aria-hidden': 'true' }, i < current ? '✓' : String(i + 1)),
          h('span', {}, label))));
    }

    // ---------- step 1: when ----------
    renderDelivery() {
      const cfg = state.data.delivery;
      const now = new Date();
      const days = D.days(now, cfg);
      if (dayOffset == null) dayOffset = days.find((d) => D.dayFrom(d.offset, now, cfg) != null)?.offset ?? 0;
      const slots = D.slotsFor(dayOffset, now, cfg);
      const booking = state.booking;
      const express = D.expressAvailable(now, cfg);
      const dayName = (d) => (d.offset === 0 ? t('checkout.today') : d.offset === 1 ? t('checkout.tomorrow')
        : capital(fmt({ weekday: 'short' }).format(d.date)));

      const book = (slot) => {
        bookSlot(slot); // re-renders; focus stays on the slot by id
        say(`${t('checkout.held', { slot: slotText(slot) })} ${slot.express ? '' : heldUntilText()}`);
      };

      const statusTag = (s) => ({
        past: h('span', { class: 'slot__tag' }, t('checkout.slotPast')),
        full: h('span', { class: 'slot__tag' }, t('checkout.slotFull')),
        few: h('span', { class: 'slot__tag slot__tag--few' }, icon(uiIcon('clessidra')), ' ', t('checkout.slotFew')),
        open: s.green && h('span', { class: 'slot__tag slot__tag--green' }, icon(uiIcon('consegna-verde')), ' ', t('checkout.slotGreen')),
      })[s.status];

      return [
        h('h1', { id: 'screen-title', tabindex: '-1' }, t('checkout.deliveryTitle')),
        h('p', { class: 'lead' }, t('checkout.deliveryIntro', { minutes: cfg.holdMinutes })),

        h('p', { class: 'checkout__address' },
          icon(uiIcon('indirizzo')), ' ',
          `${t('checkout.addressLabel')} `, h('strong', {}, state.address), ' · ',
          h('button', {
            class: 'btn btn--link', type: 'button', id: 'checkout-address',
            onclick: () => document.querySelector('sc-address-picker').open(),
          }, t('checkout.changeAddress'))),

        h('label', {
          class: `slot slot--express${booking?.express ? ' slot--selected' : ''}`,
          id: 'slot-express',
          for: 'radio-express',
          'aria-pressed': String(Boolean(booking?.express)),
          'aria-describedby': express ? null : 'express-reason',
        },
          h('input', {
            type: 'radio',
            name: 'delivery-option',
            id: 'radio-express',
            class: 'slot__radio',
            checked: Boolean(booking?.express),
            disabled: !express,
            onchange: () => {
              if (express) {
                book({ key: 'express', express: true, offset: 0, fee: cfg.express.fee });
              }
            },
          }),
          h('span', { class: 'slot__icon', 'aria-hidden': 'true' }, picture(uiIcon('rapida'))),
          h('span', { class: 'slot__text' },
            h('span', { class: 'slot__time' }, t('checkout.expressTitle')),
            h('span', { class: 'slot__sub' }, express
              ? t('checkout.expressText', { minutes: cfg.express.minutes })
              : h('span', { id: 'express-reason' }, t('checkout.expressClosed', cfg.express)))),
          h('span', { class: 'slot__fee' }, money(cfg.express.fee))),

        h('h2', { class: 'checkout__subtitle' }, t('checkout.orChoose')),
        h('div', { class: 'days', role: 'group', 'aria-label': t('checkout.daysLabel') },
          days.map((d) => {
            const from = D.dayFrom(d.offset, now, cfg);
            return h('button', {
              class: 'day', type: 'button', id: `day-${d.offset}`, 'aria-pressed': String(d.offset === dayOffset),
              onclick: () => { dayOffset = d.offset; this.updateAndFocus(`day-${d.offset}`); },
            },
              h('span', { class: 'day__name' }, dayName(d)),
              h('span', { class: 'day__date' }, fmt({ day: 'numeric', month: 'short' }).format(d.date)),
              h('span', { class: `day__from${from == null ? ' day__from--full' : ''}` },
                from == null ? t('checkout.dayFull') : t('checkout.dayFrom', { fee: money(from) })));
          })),

        slots.some(D.bookable)
          ? h('ul', { class: 'slots', 'aria-label': t('checkout.slotsLabel', { day: longDay(days[dayOffset].date) }) },
              slots.map((s) => {
                const free = D.bookable(s);
                return h('li', {}, h('button', {
                  class: `slot${s.green ? ' slot--green' : ''}`, type: 'button', id: `slot-${s.offset}-${s.from.replace(':', '')}`,
                  disabled: !free, 'aria-pressed': free ? String(booking?.key === s.key) : null,
                  onclick: () => book(s),
                },
                  h('span', { class: 'slot__text' },
                    h('span', { class: 'slot__time' }, `${s.from} – ${s.to}`),
                    statusTag(s)),
                  free && h('span', { class: 'slot__fee' }, money(s.fee))));
              }))
          : h('p', { class: 'address-modal__empty' }, t('checkout.noSlots')),
        slots.some((s) => s.green && D.bookable(s)) && h('p', { class: 'hint' }, icon(uiIcon('consegna-verde')), ' ', t('checkout.slotGreenHint')),

        booking && h('div', { class: 'checkout__held', role: 'status' },
          h('span', { class: 'checkout__held-icon', 'aria-hidden': 'true' }, '✓'),
          h('p', {},
            h('strong', {}, t('checkout.held', { slot: slotText(booking) })), ' ',
            booking.express
              ? t('checkout.heldExpress', { minutes: cfg.express.minutes })
              : heldUntilText())),

        h('div', { class: 'checkout__cta' },
          h('button', {
            class: 'btn btn--primary', type: 'button', id: 'to-payment', disabled: !booking,
            'aria-describedby': booking ? null : 'to-payment-reason',
            onclick: () => {
              resetPayment();
              location.hash = '#/cassa?passo=pagamento';
            },
          }, t('checkout.continue')),
          !booking && h('p', { class: 'card__reason', id: 'to-payment-reason' }, t('checkout.continueDisabled'))),
      ];
    }

    // ---------- step 2: payment ----------
    renderPayment(lines) {
      const total = money(cartTotal(lines) + state.booking.fee);
      const payLabel = () => {
        if (busy) return t('checkout.processing');
        return method === 'card' ? [icon(uiIcon('lucchetto')), ' ', t('checkout.pay', { total })] : t('checkout.placeCod');
      };

      return [
        h('h1', { id: 'screen-title', tabindex: '-1' }, t('checkout.paymentTitle')),
        h('p', { class: 'checkout__address' },
          icon(uiIcon('calendario')), ' ',
          `${t('checkout.deliveryRecap')}: `, h('strong', {}, slotText(state.booking)), ' · ',
          h('a', { href: '#/cassa', id: 'change-slot' }, t('checkout.change'))),

        h('form', { class: 'checkout__form', novalidate: true, onsubmit: (e) => this.submitPayment(e), 'aria-busy': busy ? 'true' : null },
          this.renderMethods(),
          method === 'card' && this.renderCardFields(),
          notice && h('p', { class: 'notice notice--warning', id: 'pay-notice', tabindex: '-1', role: 'alert' },
            icon('⚠ '), t(`checkout.errors.${notice}`),
            notice === 'expired' && [' ', h('a', { href: '#/cassa' }, t('checkout.change'))]),
          h('button', { class: 'btn btn--primary checkout__pay', type: 'submit', id: 'pay', disabled: busy }, payLabel())),
      ];
    }

    renderMethods() {
      return h('fieldset', { class: 'methods' },
        h('legend', { class: 'visually-hidden' }, t('checkout.methodsLabel')),
        Object.entries(state.data.content.checkout.methods).map(([key, m]) => h('label', { class: 'method' },
          h('input', {
            type: 'radio', name: 'method', value: key, id: `method-${key}`, checked: method === key, disabled: busy,
            onchange: () => { method = key; errors = {}; notice = null; this.updateAndFocus(`method-${key}`); },
          }),
          h('span', { class: 'method__icon', 'aria-hidden': 'true' }, picture(m.icon)),
          h('span', { class: 'method__text' }, h('span', { class: 'method__title' }, m.title), h('span', { class: 'method__sub' }, m.text)))));
    }

    renderCardFields() {
      const numeric = (placeholder, maxlength) => ({ inputmode: 'numeric', placeholder, maxlength, disabled: busy });
      return [
        Object.keys(errors).length > 0 && h('p', { class: 'field-error', role: 'alert' }, t('checkout.errorsSummary')),
        h('div', { class: 'card-form' },
          this.renderCardField('number', t('checkout.cardNumber'), numeric('1234 5678 9012 3456', 19), { format: D.formatCardNumber }),
          this.renderCardField('expiry', t('checkout.cardExpiry'), numeric('MM/AA', 5), { format: D.formatExpiry }),
          this.renderCardField('cvc', t('checkout.cardCvc'), numeric('123', 4), { format: (v) => D.digits(v).slice(0, 4), hint: t('checkout.cardCvcHint') }),
          this.renderCardField('name', t('checkout.cardName'), { placeholder: 'Giulia Rossi', disabled: busy })),
      ];
    }

    /** One card field with its hint and error; format rewrites the value while typing. */
    renderCardField(name, label, attrs, { format, hint } = {}) {
      const id = `card-${name}`;
      const errorId = `${id}-error`;
      const isNumber = name === 'number';
      const brandText = () => (D.digits(card.number).length >= 2 ? D.cardBrand(card.number) : '');

      const input = h('input', {
        id, name, autocomplete: 'off', spellcheck: false, required: true, ...attrs,
        'aria-invalid': errors[name] ? 'true' : null,
        'aria-describedby': [hint && `${id}-hint`, errors[name] && errorId].filter(Boolean).join(' ') || null,
        oninput: (e) => {
          if (format) e.target.value = format(e.target.value);
          card[name] = e.target.value;
          if (isNumber) document.getElementById('card-brand').textContent = brandText();
        },
      });
      input.value = card[name];

      return h('div', { class: `field field--${name}` },
        h('label', { for: id }, label),
        isNumber
          ? h('div', { class: 'card-number' }, input, h('span', { class: 'card-number__brand', id: 'card-brand', 'aria-live': 'polite' }, brandText()))
          : input,
        hint && h('p', { class: 'hint', id: `${id}-hint` }, hint),
        errors[name] && h('p', { class: 'field-error', id: errorId }, t(`checkout.errors.${errors[name]}`)));
    }

    submitPayment(e) {
      e.preventDefault();
      const cfg = state.data.delivery;
      notice = null;
      if (!state.booking.express && Date.now() > state.booking.heldUntil) {
        notice = 'expired';
        this.updateAndFocus('pay-notice');
        return;
      }
      if (method === 'card') {
        errors = D.validateCard(card, new Date());
        const [firstError] = Object.keys(errors);
        if (firstError) { this.updateAndFocus(`card-${firstError}`); return; }
      }
      busy = true;
      this.update();
      setTimeout(() => {
        if (method === 'cod') { this.finish({ method: 'cod' }); return; }
        if (D.cardResult(card.number, cfg) === 'declined') {
          busy = false; notice = 'declined';
          this.updateAndFocus('pay-notice');
          return;
        }
        this.finish({ method: 'card', ...cardSummary() });
      }, method === 'cod' ? cfg.payment.processingMs / 2 : cfg.payment.processingMs);
    }

    finish(payment) {
      resetPayment();
      dayOffset = null;
      placeOrder(payment); // empties the cart
      location.hash = '#/riepilogo';
    }

    updateAndFocus(id) {
      this.update();
      focusById(id);
    }

    // ---------- order recap, beside the steps ----------
    renderAside(lines) {
      const available = lines.filter((l) => !l.soldOut);
      const subtotal = cartTotal(lines);
      const fee = state.booking?.fee;
      const thumbs = available.slice(0, 5);
      return h('aside', { class: 'checkout__aside', 'aria-labelledby': 'aside-title' },
        h('div', { class: 'checkout__aside-head' },
          h('h2', { id: 'aside-title' }, t('checkout.asideTitle')),
          h('button', {
            class: 'btn btn--link', type: 'button', id: 'edit-cart',
            onclick: () => document.querySelector('sc-cart-drawer').open('edit-cart'),
          }, t('checkout.editCart'))),
        h('p', { class: 'checkout__thumbs' },
          thumbs.map((l) => h('span', { class: 'row__thumb', 'aria-hidden': 'true' }, l.product.image)),
          available.length > thumbs.length && h('span', { class: 'checkout__more', 'aria-hidden': 'true' }, `+${available.length - thumbs.length}`),
          h('span', { class: 'checkout__count' }, t('checkout.asideItems', { count: available.length }))),
        h('dl', { class: 'checkout__sums' },
          h('div', {}, h('dt', {}, t('checkout.subtotal')), h('dd', {}, money(subtotal))),
          h('div', {}, h('dt', {}, t('checkout.deliveryFee')), h('dd', {}, fee == null ? h('span', { class: 'checkout__tbd' }, t('checkout.deliveryFeeTbd')) : money(fee))),
          h('div', { class: 'checkout__total' }, h('dt', {}, t('checkout.total')), h('dd', {}, money(subtotal + (fee ?? 0))))),
        available.some((l) => l.product.loose) && h('p', { class: 'hint' }, t('checkout.looseNote')));
    }
  });
}
