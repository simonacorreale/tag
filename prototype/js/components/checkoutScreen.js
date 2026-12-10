'use strict';
// <sc-checkout-screen> — styleguide 4.2 "Cassa" / 3.18 slot picker / 3.19 payment (requested 2026-12-10).
// #/cassa: choose when to deliver (express or a slot, held for holdMinutes) · #/cassa?passo=pagamento: simulated payment
// (card with bank code, or pay on delivery) → placeOrder → #/riepilogo. Nothing leaves the page; card fields are never stored by the browser.
{
  const { h, t, money, focusById, AppElement } = App.dom;
  const { state, cartLines, bookSlot, placeOrder } = App.store;
  const { cartTotal } = App.cart;
  const D = App.delivery;
  const { say } = App.announcer;

  // screen state survives the re-render that follows every store change
  let dayOffset = null; // selected day tab; null = first day with a free slot
  let method = 'card'; // card | cod
  let card = { number: '', expiry: '', cvc: '', name: '' };
  let errors = {};
  let phase = 'form'; // form | processing | otp | verifying
  let notice = null; // declined | expired
  let otp = '';
  let otpError = false;

  const fmt = (options) => new Intl.DateTimeFormat(state.data.content.format.locale, options);
  const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /** "giovedì 11 dicembre, 18:00–20:00" or the express sentence. */
  function slotText(booking) {
    if (booking.express) return t('summary.express', { minutes: state.data.delivery.express.minutes });
    const day = D.days(new Date(), state.data.delivery)[booking.offset].date;
    return `${fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(day)}, ${booking.from}–${booking.to}`;
  }
  App.checkout = { slotText }; // the summary screen writes the slot the same way

  function resetPayment() {
    card = { number: '', expiry: '', cvc: '', name: '' };
    errors = {}; phase = 'form'; notice = null; otp = ''; otpError = false;
  }

  customElements.define('sc-checkout-screen', class extends AppElement {
    params = {};

    render() {
      const lines = cartLines();
      const step = this.params.passo === 'pagamento' && state.booking ? 'payment' : 'delivery';
      this.className = 'screen checkout';
      this.setAttribute('role', 'region');
      this.setAttribute('aria-labelledby', 'screen-title');

      if (!lines.some((l) => !l.soldOut)) {
        return [
          h('h1', { id: 'screen-title', tabindex: '-1' }, t('nav.checkout')),
          h('sc-empty-state', { text: t('checkout.emptyCart'), actionLabel: t('cart.emptyAction'), actionHref: '#/lista' }),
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
        say(`${t('checkout.held', { slot: slotText(slot) })} ${slot.express ? '' : t('checkout.heldUntil', { time: fmt({ hour: '2-digit', minute: '2-digit' }).format(state.booking.heldUntil) })}`);
      };

      const statusTag = (s) => ({
        past: h('span', { class: 'slot__tag' }, t('checkout.slotPast')),
        full: h('span', { class: 'slot__tag' }, t('checkout.slotFull')),
        few: h('span', { class: 'slot__tag slot__tag--few' }, h('span', { 'aria-hidden': 'true' }, '⏳ '), t('checkout.slotFew')),
        open: s.green && h('span', { class: 'slot__tag slot__tag--green' }, h('span', { 'aria-hidden': 'true' }, '🌿 '), t('checkout.slotGreen')),
      })[s.status];

      return [
        h('h1', { id: 'screen-title', tabindex: '-1' }, t('checkout.deliveryTitle')),
        h('p', { class: 'lead' }, t('checkout.deliveryIntro', { minutes: cfg.holdMinutes })),

        h('p', { class: 'checkout__address' },
          h('span', { 'aria-hidden': 'true' }, '📍 '),
          `${t('checkout.addressLabel')} `, h('strong', {}, state.address), ' · ',
          h('button', {
            class: 'btn btn--link', type: 'button', id: 'checkout-address',
            onclick: () => document.querySelector('sc-address-picker').open(),
          }, t('checkout.changeAddress'))),

        h('button', {
          class: 'slot slot--express', type: 'button', id: 'slot-express',
          'aria-pressed': String(Boolean(booking?.express)), disabled: !express,
          'aria-describedby': express ? null : 'express-reason',
          onclick: () => book({ key: 'express', express: true, offset: 0, fee: cfg.express.fee }),
        },
          h('span', { class: 'slot__icon', 'aria-hidden': 'true' }, '⚡'),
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
              onclick: () => { dayOffset = d.offset; this.update(); focusById(`day-${d.offset}`); },
            },
              h('span', { class: 'day__name' }, dayName(d)),
              h('span', { class: 'day__date' }, fmt({ day: 'numeric', month: 'short' }).format(d.date)),
              h('span', { class: `day__from${from == null ? ' day__from--full' : ''}` },
                from == null ? t('checkout.dayFull') : t('checkout.dayFrom', { fee: money(from) })));
          })),

        slots.some(D.bookable)
          ? h('ul', { class: 'slots', 'aria-label': t('checkout.slotsLabel', { day: fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(D.days(now, cfg)[dayOffset].date) }) },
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
        slots.some((s) => s.green && D.bookable(s)) && h('p', { class: 'hint' }, h('span', { 'aria-hidden': 'true' }, '🌿 '), t('checkout.slotGreenHint')),

        booking && h('div', { class: 'checkout__held', role: 'status' },
          h('span', { class: 'checkout__held-icon', 'aria-hidden': 'true' }, '✓'),
          h('p', {},
            h('strong', {}, t('checkout.held', { slot: slotText(booking) })), ' ',
            booking.express
              ? t('checkout.heldExpress', { minutes: cfg.express.minutes })
              : t('checkout.heldUntil', { time: fmt({ hour: '2-digit', minute: '2-digit' }).format(booking.heldUntil) }))),

        h('div', { class: 'checkout__cta' },
          h('button', {
            class: 'btn btn--primary', type: 'button', id: 'to-payment', disabled: !booking,
            'aria-describedby': booking ? null : 'to-payment-reason',
            onclick: () => { resetPayment(); location.hash = '#/cassa?passo=pagamento'; },
          }, t('checkout.continue')),
          !booking && h('p', { class: 'card__reason', id: 'to-payment-reason' }, t('checkout.continueDisabled'))),
      ];
    }

    // ---------- step 2: payment ----------
    renderPayment(lines) {
      const cfg = state.data.delivery;
      const total = money(cartTotal(lines) + state.booking.fee);
      const busy = phase === 'processing' || phase === 'verifying';
      const methods = state.data.content.checkout.methods;

      const finish = (payment) => {
        resetPayment();
        dayOffset = null;
        placeOrder(payment); // empties the cart
        location.hash = '#/riepilogo';
      };

      const submit = (e) => {
        e.preventDefault();
        notice = null;
        if (!state.booking.express && Date.now() > state.booking.heldUntil) {
          notice = 'expired';
          this.update(); focusById('pay-notice');
          return;
        }
        if (method === 'card') {
          errors = D.validateCard(card, new Date());
          const first = Object.keys(errors)[0];
          if (first) { this.update(); focusById(`card-${first}`); return; }
        }
        phase = 'processing';
        this.update();
        setTimeout(() => {
          if (method === 'cod') { finish({ method: 'cod' }); return; }
          if (D.cardResult(card.number, cfg) === 'declined') {
            phase = 'form'; notice = 'declined';
            this.update(); focusById('pay-notice');
            return;
          }
          phase = 'otp';
          this.update(); focusById('otp');
        }, method === 'cod' ? cfg.payment.processingMs / 2 : cfg.payment.processingMs);
      };

      const submitOtp = (e) => {
        e.preventDefault();
        otp = new FormData(e.target).get('otp').trim();
        phase = 'verifying'; otpError = false;
        this.update();
        setTimeout(() => {
          if (otp === cfg.payment.otp) {
            const d = D.digits(card.number);
            finish({ method: 'card', brand: D.cardBrand(d), last4: d.slice(-4) });
            return;
          }
          phase = 'otp'; otpError = true;
          this.update(); focusById('otp');
        }, cfg.payment.verifyingMs);
      };

      const field = (name, label, attrs, format, hint) => {
        const id = `card-${name}`;
        const errorId = `${id}-error`;
        const input = h('input', {
          id, name, autocomplete: 'off', spellcheck: false, required: true, disabled: busy, ...attrs,
          'aria-invalid': errors[name] ? 'true' : null,
          'aria-describedby': [hint && `${id}-hint`, errors[name] && errorId].filter(Boolean).join(' ') || null,
          oninput: (e) => {
            if (format) e.target.value = format(e.target.value);
            card[name] = e.target.value;
            if (name === 'number') document.getElementById('card-brand').textContent = D.digits(card.number).length >= 2 ? D.cardBrand(card.number) : '';
          },
        });
        input.value = card[name];
        return h('div', { class: `field field--${name}` },
          h('label', { for: id }, label),
          name === 'number' ? h('div', { class: 'card-number' }, input, h('span', { class: 'card-number__brand', id: 'card-brand', 'aria-live': 'polite' }, D.digits(card.number).length >= 2 ? D.cardBrand(card.number) : '')) : input,
          hint && h('p', { class: 'hint', id: `${id}-hint` }, hint),
          errors[name] && h('p', { class: 'field-error', id: errorId }, t(`checkout.errors.${errors[name]}`)));
      };

      const testBox = h('div', { class: 'checkout__test' },
        h('p', { class: 'checkout__test-title' }, t('checkout.testTitle')),
        h('p', {}, t('checkout.testText')),
        h('ul', {}, cfg.payment.testCards.map((c) => h('li', {}, h('code', {}, c.number), ` — ${c.note}`))),
        h('p', {}, t('checkout.testOtp', { otp: cfg.payment.otp })));

      const noticeEl = notice && h('p', { class: 'notice notice--warning', id: 'pay-notice', tabindex: '-1', role: 'alert' },
        h('span', { 'aria-hidden': 'true' }, '⚠ '), t(`checkout.errors.${notice}`),
        notice === 'expired' && [' ', h('a', { href: '#/cassa' }, t('checkout.change'))]);

      // bank verification replaces the form once the card is accepted
      if (phase === 'otp' || phase === 'verifying') {
        const d = D.digits(card.number);
        return [
          h('h1', { id: 'screen-title', tabindex: '-1' }, t('checkout.otpTitle')),
          h('form', { class: 'checkout__form checkout__otp', novalidate: true, onsubmit: submitOtp, 'aria-busy': phase === 'verifying' ? 'true' : null },
            h('span', { class: 'checkout__otp-icon', 'aria-hidden': 'true' }, '🔐'),
            h('p', {}, t('checkout.otpText', { phone: cfg.payment.phoneHint, total, card: `${D.cardBrand(d)} •••• ${d.slice(-4)}` })),
            h('div', { class: 'field' },
              h('label', { for: 'otp' }, t('checkout.otpLabel')),
              Object.assign(h('input', {
                id: 'otp', name: 'otp', inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: 6, required: true, disabled: phase === 'verifying',
                'aria-invalid': otpError ? 'true' : null, 'aria-describedby': otpError ? 'otp-error' : null,
              }), { value: otpError ? '' : otp }),
              otpError && h('p', { class: 'field-error', id: 'otp-error', role: 'alert' }, t('checkout.errors.otp'))),
            h('button', { class: 'btn btn--primary', type: 'submit', id: 'otp-submit', disabled: phase === 'verifying' },
              t(`checkout.${phase === 'verifying' ? 'otpVerifying' : 'otpConfirm'}`)),
            h('button', {
              class: 'btn btn--link', type: 'button', id: 'otp-cancel', disabled: phase === 'verifying',
              onclick: () => { phase = 'form'; otpError = false; this.update(); focusById('card-number'); },
            }, t('checkout.otpCancel'))),
          testBox,
        ];
      }

      return [
        h('h1', { id: 'screen-title', tabindex: '-1' }, t('checkout.paymentTitle')),
        h('p', { class: 'checkout__address' },
          h('span', { 'aria-hidden': 'true' }, '🗓 '),
          `${t('checkout.deliveryRecap')}: `, h('strong', {}, slotText(state.booking)), ' · ',
          h('a', { href: '#/cassa', id: 'change-slot' }, t('checkout.change'))),

        h('form', { class: 'checkout__form', novalidate: true, onsubmit: submit, 'aria-busy': busy ? 'true' : null },
          h('fieldset', { class: 'methods' },
            h('legend', { class: 'visually-hidden' }, t('checkout.methodsLabel')),
            Object.entries(methods).map(([key, m]) => h('label', { class: 'method' },
              h('input', {
                type: 'radio', name: 'method', value: key, id: `method-${key}`, checked: method === key, disabled: busy,
                onchange: () => { method = key; errors = {}; notice = null; this.update(); focusById(`method-${key}`); },
              }),
              h('span', { class: 'method__icon', 'aria-hidden': 'true' }, m.icon),
              h('span', { class: 'method__text' }, h('span', { class: 'method__title' }, m.title), h('span', { class: 'method__sub' }, m.text))))),

          method === 'card' && [
            Object.keys(errors).length > 0 && h('p', { class: 'field-error', role: 'alert' }, t('checkout.errorsSummary')),
            h('div', { class: 'card-form' },
              field('number', t('checkout.cardNumber'), { inputmode: 'numeric', placeholder: '1234 5678 9012 3456', maxlength: 23 }, D.formatCardNumber),
              field('expiry', t('checkout.cardExpiry'), { inputmode: 'numeric', placeholder: 'MM/AA', maxlength: 5 }, D.formatExpiry),
              field('cvc', t('checkout.cardCvc'), { inputmode: 'numeric', placeholder: '123', maxlength: 4 }, (v) => D.digits(v).slice(0, 4), t('checkout.cardCvcHint')),
              field('name', t('checkout.cardName'), { placeholder: 'Giulia Rossi' })),
            testBox,
          ],

          noticeEl,
          h('button', { class: 'btn btn--primary checkout__pay', type: 'submit', id: 'pay', disabled: busy },
            phase === 'processing' ? t('checkout.processing')
              : method === 'card' ? [h('span', { 'aria-hidden': 'true' }, '🔒 '), t('checkout.pay', { total })] : t('checkout.placeCod'))),
      ];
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
