// Error summary v0.1.0 — optional enhancement for <es-error-summary class="es-error-summary">.
// - Moves focus to the summary when the page loads, so screen readers announce
//   it and keyboard users start from it. Add data-autofocus="false" to opt out.
// - Clicking a link focuses the field and scrolls its label (or the legend of
//   its fieldset) into view, instead of hiding the question under the top edge.
// Without JavaScript the summary is still shown and its links still jump to the fields.
if (!customElements.get('es-error-summary')) {
  customElements.define('es-error-summary', class extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      this.addEventListener('click', (e) => this.onClick(e));
      if (this.dataset.autofocus === 'false') return;
      if (!this.hasAttribute('tabindex')) this.setAttribute('tabindex', '-1');
      // Show the focus ring after programmatic focus, then let it go on blur.
      this.addEventListener('blur', () => this.removeAttribute('data-focused'), { once: true });
      this.setAttribute('data-focused', '');
      this.focus();
    }

    onClick(e) {
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!link || !this.contains(link)) return;
      const id = decodeURIComponent(link.getAttribute('href').slice(1));
      const field = id && document.getElementById(id);
      if (!field) return;
      e.preventDefault();
      const target = this.labelFor(field) || field;
      target.scrollIntoView({ block: 'start' });
      field.focus({ preventScroll: true });
    }

    labelFor(field) {
      // Radios and checkboxes: the question is the fieldset legend.
      const fieldset = field.closest('fieldset');
      const legend = fieldset && fieldset.querySelector(':scope > legend');
      if (legend && (field.type === 'radio' || field.type === 'checkbox')) return legend;
      const label = field.id && document.querySelector(`label[for="${CSS.escape(field.id)}"]`);
      return label || field.closest('label') || legend;
    }
  });
}
