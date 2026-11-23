'use strict';
// <sc-notice> and <sc-empty-state> — styleguide 3.8 messages.
{
  const { h, AppElement } = App.dom;

  customElements.define('sc-notice', class extends AppElement {
    kind = 'info'; // info | warning
    text = '';

    render() {
      const warning = this.kind === 'warning';
      this.className = `notice${warning ? ' notice--warning' : ''}`;
      return [warning && h('span', { 'aria-hidden': 'true' }, '⚠ '), this.text];
    }
  });

  // one sentence, optionally one action
  customElements.define('sc-empty-state', class extends AppElement {
    text = '';
    actionLabel = '';
    actionHref = '';

    render() {
      this.className = 'empty';
      return [
        h('p', {}, this.text),
        this.actionLabel && h('a', { class: 'btn btn--primary', href: this.actionHref }, this.actionLabel),
      ];
    }
  });
}
