// Notification banner v0.1.0: moves focus to a Success banner (role="alert")
// when the page loads, so people hear and see the confirmation first.
// Without JavaScript the banner still shows and role="alert" still applies.
// Opt out with data-disable-auto-focus="true".
if (!customElements.get('es-notification-banner')) {
  customElements.define('es-notification-banner', class extends HTMLElement {
    connectedCallback() {
      if (this.getAttribute('role') !== 'alert') return;
      if (this.dataset.disableAutoFocus === 'true') return;
      if (!this.hasAttribute('tabindex')) {
        this.setAttribute('tabindex', '-1');
        // Not a tab stop: drop tabindex once focus leaves.
        this.addEventListener('blur', () => this.removeAttribute('tabindex'), { once: true });
      }
      this.focus();
    }
  });
}
