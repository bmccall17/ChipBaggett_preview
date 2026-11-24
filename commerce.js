// Paid content and payment confirmation belong to the commerce/delivery providers.
(() => {
 const config = window.COMMERCE_CONFIG || {};
 const validProduct = typeof config.productId === 'string' && /^[A-Za-z0-9]{3,32}$/.test(config.productId);
 const validPrice = Number.isSafeInteger(config.priceCents) && config.priceCents > 0 && config.currency === 'USD';
 const connected = config.enabled === true && config.provider === 'payhip' && validProduct && validPrice;
 if (connected) {
  const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: config.currency }).format(config.priceCents / 100);
  document.querySelectorAll('[data-commerce-price]').forEach(node => { node.textContent = price; });
  document.querySelectorAll('[data-live-checkout]').forEach(link => {
   link.href = 'https://payhip.com/buy?link=' + encodeURIComponent(config.productId);
   link.textContent = 'Buy audiobook · ' + price;
   link.hidden = false;
  });
 }
 document.addEventListener('click', event => {
  const button = event.target.closest('[data-purchase-next]');
  if (!button) return;
  const step = button.dataset.purchaseNext;
  const selected = document.querySelector('[data-purchase-step="' + step + '"]');
  if (!selected) return;
  document.querySelectorAll('[data-purchase-step]').forEach(panel => { panel.hidden = panel !== selected; });
  document.querySelectorAll('[data-step-label]').forEach(label => {
   if (label.dataset.stepLabel === step) label.setAttribute('aria-current', 'step');
   else label.removeAttribute('aria-current');
  });
  document.querySelectorAll('audio').forEach(player => player.pause());
  const name = { 1: 'Review', 2: 'Checkout preview', 3: 'Listening preview' }[step];
  document.querySelector('#purchase-status').textContent = 'Step ' + step + ' of 3: ' + name + '.';
  selected.querySelector('h2').focus();
 });
})();
