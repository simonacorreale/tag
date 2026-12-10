'use strict';
// <sc-address-picker> — styleguide 3.16: the address chip in the header opens a modal to choose the delivery address.
// list: share location (recommended) · saved addresses with edit · sticky "Aggiungi un nuovo indirizzo"
// search: a street of the delivery area · details: house number, notes, name → saved and used.
// The modal is a native <dialog> (focus trap, Esc, backdrop). It lives outside the top bar, so app re-renders never close it.
// Simulated: streets and texts in data/content.js, saved addresses and the "current position" in data/users.js.
{
  const { h, t, AppElement } = App.dom;
  const { state, setAddress, saveAddress, addressText } = App.store;
  const { announce, say } = App.announcer;

  const MIN_CHARS = 2;
  const LOCATING_MS = 900; // simulated wait for the browser position
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  // preventScroll: the <dialog> sits at the end of <body>, a plain focus() would scroll the page down to it
  const focus = (id) => document.getElementById(id)?.focus({ preventScroll: true });
  /** Streets of the delivery area containing the query (accents and case ignored); null below MIN_CHARS. */
  const matchesFor = (text) => {
    const q = norm(text.trim());
    return q.length >= MIN_CHARS ? state.data.content.addressPicker.streets.filter((s) => norm(s).includes(q)) : null;
  };
  const title = (a) => (a.label ? `${a.label} - ${addressText(a)}` : addressText(a));

  // modal state, reset on every opening
  let step = 'list'; // list | search | details
  let query = '';
  let draft = null;        // { street, number, notes, label, icon } being added or edited
  let editIndex = null;    // index in state.savedAddresses, null when adding
  let error = false;
  let locating = false;

  customElements.define('sc-address-picker', class extends AppElement {
    /** Called by the header chip. */
    open() {
      this.go('list');
      this.dialog.showModal();
      focus('address-close');
    }

    close() { this.dialog?.close(); }

    go(next, focusId) {
      step = next;
      error = false;
      if (next === 'list') { query = ''; draft = null; editIndex = null; }
      this.update();
      this.querySelector('.address-modal__scroll')?.scrollTo(0, 0);
      if (focusId) focus(focusId);
    }

    use(address) {
      this.close();
      if (address !== state.address) {
        setAddress(address); // re-renders the header with the new chip
        announce(t('addressPicker.changed', { address }));
      }
    }

    // the <dialog> is created once and never moved: taking it out of the page, even to put it back, ends its modal state
    update() {
      if (!this.dialog) {
        this.dialog = h('dialog', {
          class: 'address-modal', 'aria-labelledby': 'address-title',
          onclose: () => focus('address-toggle'),
          onclick: (e) => { if (e.target === e.currentTarget) this.close(); }, // click on the backdrop
        });
        this.append(this.dialog);
      }
      this.dialog.replaceChildren(...[this.render()].flat().filter(Boolean));
    }

    render() {
      const titles = { list: 'title', search: 'addTitle', details: editIndex == null ? 'addTitle' : 'editTitle' };
      // back from details: to the search when adding a searched street, otherwise to the list
      const back = () => (step === 'details' && editIndex == null && !draft.fromLocation
        ? this.go('search', 'address-search')
        : this.go('list', 'address-add'));
      const head = h('div', { class: 'address-modal__head' },
        step !== 'list' && h('button', {
          class: 'btn btn--icon address-modal__round', type: 'button', id: 'address-back', 'aria-label': t('addressPicker.back'), onclick: back,
        }, h('span', { 'aria-hidden': 'true' }, '←')),
        h('h2', { id: 'address-title' }, t(`addressPicker.${titles[step]}`)),
        h('button', {
          class: 'btn btn--icon address-modal__round', type: 'button', id: 'address-close', 'aria-label': t('addressPicker.close'),
          onclick: () => this.close(),
        }, h('span', { 'aria-hidden': 'true' }, '✕')));

      if (step === 'list') {
        return [head,
          h('div', { class: 'address-modal__scroll' }, this.renderLocation(), this.renderSaved()),
          h('div', { class: 'address-modal__foot' },
            h('button', { class: 'btn address-modal__soft address-modal__add', type: 'button', id: 'address-add', onclick: () => this.go('search', 'address-search') },
              t('addressPicker.addNew')))];
      }
      return [head, h('div', { class: 'address-modal__scroll' }, step === 'search' ? this.renderSearch() : this.renderDetails())];
    }

    renderLocation() {
      const share = () => {
        locating = true;
        this.update();
        setTimeout(() => {
          locating = false;
          if (!this.dialog.open) return;
          const { street, number } = state.data.users.household.simulatedLocation;
          draft = { street, number, notes: '', label: '', icon: '📍', fromLocation: true };
          editIndex = null;
          this.go('details', 'address-number');
          say(t('addressPicker.locationFound'));
        }, LOCATING_MS);
      };
      return h('div', { class: 'address-row address-row--location' },
        h('span', { class: 'address-row__icon address-row__icon--location', 'aria-hidden': 'true' }, '➤'),
        h('div', { class: 'address-row__text' },
          h('span', { class: 'address-modal__tag' }, t('addressPicker.recommended')),
          h('span', { class: 'address-row__title address-row__title--strong' }, t('addressPicker.locationTitle')),
          h('span', { class: 'address-row__detail address-row__detail--dark' }, t('addressPicker.locationText'))),
        h('button', {
          class: 'btn address-modal__soft', type: 'button', id: 'address-locate', disabled: locating, 'aria-busy': locating ? 'true' : null,
          onclick: share,
        }, t(`addressPicker.${locating ? 'locationLoading' : 'locationAction'}`)));
    }

    renderSaved() {
      return h('ul', { class: 'address-modal__list', 'aria-label': t('addressPicker.savedLabel') },
        state.savedAddresses.map((a, i) => {
          const current = addressText(a) === state.address;
          return h('li', { class: 'address-row' },
            h('button', {
              class: 'address-row__choose', type: 'button', id: `address-saved-${i}`, 'aria-current': current ? 'true' : null,
              onclick: () => this.use(addressText(a)),
            },
              h('span', { class: 'address-row__icon', 'aria-hidden': 'true' }, a.icon),
              h('span', { class: 'address-row__text' },
                h('span', { class: 'address-row__title' }, title(a)),
                a.notes && h('span', { class: 'address-row__detail' }, a.notes),
                current && h('span', { class: 'address-row__current' }, h('span', { 'aria-hidden': 'true' }, '✓ '), t('addressPicker.current')))),
            h('button', {
              class: 'btn btn--icon address-modal__round', type: 'button', id: `address-edit-${i}`,
              'aria-label': t('addressPicker.edit', { address: title(a) }),
              onclick: () => { draft = { ...a }; editIndex = i; this.go('details', 'address-number'); },
            }, h('span', { 'aria-hidden': 'true' }, '✎')));
        }));
    }

    renderSearch() {
      const { city } = state.data.content.addressPicker;
      const matches = matchesFor(query);
      const pick = (street) => {
        draft = editIndex == null ? { street, number: '', notes: '', label: '', icon: '📍' } : { ...draft, street, number: '' };
        this.go('details', 'address-number');
      };

      const input = h('input', {
        id: 'address-search', type: 'search', autocomplete: 'off', placeholder: t('addressPicker.searchPlaceholder'),
        'aria-describedby': 'address-search-hint',
        oninput: (e) => {
          query = e.target.value;
          const pos = e.target.selectionStart;
          this.update(); // body only: the dialog stays open
          focus('address-search');
          document.getElementById('address-search').setSelectionRange(pos, pos);
          const found = matchesFor(query);
          if (found) say(found.length ? t('addressPicker.resultsCount', { count: found.length }) : t('addressPicker.noResults', { q: query.trim() }));
        },
      });
      input.value = query;

      return [
        h('div', { class: 'field' },
          h('label', { for: 'address-search' }, t('addressPicker.searchLabel')),
          h('div', { class: 'address-modal__search' },
            h('span', { class: 'address-modal__search-icon', 'aria-hidden': 'true' }, '⌕'),
            input),
          h('p', { class: 'hint', id: 'address-search-hint' }, t('addressPicker.searchHint'))),
        matches && (matches.length
          ? h('ul', { class: 'address-modal__list', 'aria-label': t('addressPicker.resultsCount', { count: matches.length }) },
              matches.map((s, i) => h('li', { class: 'address-row' }, h('button', {
                class: 'address-row__choose', type: 'button', id: `address-result-${i}`, onclick: () => pick(s),
              },
                h('span', { class: 'address-row__icon', 'aria-hidden': 'true' }, '📍'),
                h('span', { class: 'address-row__text' },
                  h('span', { class: 'address-row__title' }, s),
                  h('span', { class: 'address-row__detail' }, city))))))
          : h('p', { class: 'address-modal__empty' }, t('addressPicker.noResults', { q: query.trim() }))),
      ];
    }

    renderDetails() {
      const adding = editIndex == null;
      const submit = (e) => {
        e.preventDefault();
        const data = new FormData(e.target);
        draft = { ...draft, number: data.get('number').trim(), notes: data.get('notes').trim(), label: data.get('label').trim() };
        if (!draft.number) {
          error = true;
          this.update();
          focus('address-number');
          return;
        }
        const { fromLocation, ...entry } = draft;
        const index = editIndex;
        saveAddress(index, entry);
        if (adding) this.use(addressText(entry));
        else { this.go('list', `address-edit-${index}`); say(t('addressPicker.saved')); }
      };
      const input = (id, name, value, extra = {}) => Object.assign(h('input', { id, name, autocomplete: 'off', ...extra }), { value });

      return h('form', { class: 'address-modal__form', novalidate: true, onsubmit: submit },
        h('p', { class: 'address-modal__street' },
          h('span', { 'aria-hidden': 'true' }, '📍 '),
          h('strong', {}, draft.street), `, ${state.data.content.addressPicker.city} · `,
          h('button', {
            class: 'btn btn--link', type: 'button', id: 'address-change',
            onclick: () => { query = ''; this.go('search', 'address-search'); },
          }, t('addressPicker.change'))),
        h('div', { class: 'field' },
          h('label', { for: 'address-number' }, t('addressPicker.numberLabel')),
          input('address-number', 'number', draft.number, {
            inputmode: 'numeric', required: true,
            'aria-invalid': error ? 'true' : null, 'aria-describedby': error ? 'address-number-error' : null,
          }),
          error && h('p', { class: 'field-error', id: 'address-number-error', role: 'alert' }, t('addressPicker.numberError'))),
        h('div', { class: 'field' },
          h('label', { for: 'address-notes' }, t('addressPicker.notesLabel')),
          input('address-notes', 'notes', draft.notes, { placeholder: t('addressPicker.notesPlaceholder') })),
        h('div', { class: 'field' },
          h('label', { for: 'address-label' }, t('addressPicker.nameLabel')),
          input('address-label', 'label', draft.label, { placeholder: t('addressPicker.namePlaceholder') })),
        h('button', { class: 'btn btn--primary', type: 'submit', id: 'address-confirm' },
          t(`addressPicker.${adding ? 'confirm' : 'save'}`)));
    }
  });
}
