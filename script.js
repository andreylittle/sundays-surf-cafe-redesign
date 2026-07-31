(() => {
  const filters = document.querySelectorAll('[data-filter]');
  const products = document.querySelectorAll('.product-card[data-category]');
  filters.forEach((button) => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach((item) => { item.classList.toggle('selected', item === button); item.setAttribute('aria-pressed', item === button ? 'true' : 'false'); });
    products.forEach((product) => { product.hidden = filter !== 'All' && product.dataset.category !== filter; });
  }));

  let cart = 0;
  let toastTimer;
  document.querySelectorAll('[data-add]').forEach((button) => button.addEventListener('click', () => {
    cart += 1;
    const count = document.querySelector('#cart-count');
    const toast = document.querySelector('#add-toast');
    const toastProduct = document.querySelector('#toast-product');
    const toastCount = document.querySelector('#toast-count');
    if (count) count.textContent = String(cart);
    if (toastProduct) toastProduct.textContent = button.dataset.add;
    if (toastCount) toastCount.textContent = cart + ' item' + (cart === 1 ? '' : 's');
    if (toast) { toast.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, 2400); }
  }));

  document.querySelectorAll('[data-demo-form]').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    const wrap = form.closest('[data-form-wrap]');
    if (!wrap) return;
    const title = form.dataset.successTitle || 'Thanks!';
    const copy = form.dataset.successCopy || 'Your message was captured.';
    wrap.innerHTML = '<div class="form-success" role="status"><span aria-hidden="true">☀</span><p class="eyebrow">Message received</p><h2>' + title + '</h2><p>' + copy + '</p></div>';
  }));
})();