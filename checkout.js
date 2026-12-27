(() => {
  'use strict';
  // Public, verified live product IDs only. Never store secrets or download URLs here.
  const products = Object.freeze({
    'AI Engineer': '',
    'Machine Learning Engineer': '',
    'Frontend Engineer': '',
    'Backend Engineer': '',
    'Full-Stack Engineer': '',
    'Data Scientist': '',
    'Software Development Engineer': '',
    'Data Engineer': '',
    'DevOps Engineer': '',
    'QA Automation Engineer': ''
  });
  function checkout(title) {
    if (location.protocol !== 'https:' || !Object.hasOwn(products, title)) return null;
    const id = products[title];
    if (!/^pdt_[a-zA-Z0-9]{6,80}$/.test(id)) return null;
    if (Object.values(products).filter(value => value === id).length !== 1) return null;
    return 'https://checkout.dodopayments.com/buy/' + id + '?quantity=1';
  }
  Object.defineProperty(window, 'roundwiseCheckout', {value: checkout});
  if (Object.keys(products).every(checkout)) {
    document.querySelector('#checkout-status').textContent = 'Choose a book to pay securely through Dodo Payments and receive your PDF after payment.';
  }
})();
