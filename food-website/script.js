/* ---------- ORDER ---------- */
const DELIVERY_FEE = 50;

const orderForm = document.getElementById('orderForm');
const dishSelect = document.getElementById('dish');
const qtyInput = document.getElementById('qty');
const sumDish = document.getElementById('sumDish');
const sumQty = document.getElementById('sumQty');
const sumTotal = document.getElementById('sumTotal');
const orderMsg = document.getElementById('orderMsg');

function updateSummary() {
  const option = dishSelect.options[dishSelect.selectedIndex];
  const price = parseFloat(option.dataset.price) || 0;
  const qty = parseInt(qtyInput.value, 10) || 1;

  sumDish.textContent = option.value || '-';
  sumQty.textContent = qty;
 sumTotal.textContent = price ? 'Rs. ' + (price * qty + DELIVERY_FEE).toLocaleString('en-IN') : 'Rs. 0';
}

dishSelect.addEventListener('change', updateSummary);
qtyInput.addEventListener('input', updateSummary);

// "Order" buttons on the menu cards preselect the dish
document.querySelectorAll('.order-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    dishSelect.value = btn.dataset.dish;
    updateSummary();
  });
});

orderForm.addEventListener('submit', e => {
  e.preventDefault();
  const total = sumTotal.textContent;
  orderMsg.textContent = `Thank you! Your order has been placed. Total: ${total}`;
  orderForm.reset();
  updateSummary();
});

/* ---------- REVIEWS ---------- */
const reviewForm = document.getElementById('reviewForm');
const reviewGrid = document.getElementById('reviewGrid');

reviewForm.addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('revName').value.trim();
  const text = document.getElementById('revText').value.trim();
  const rating = parseInt(reviewForm.rating.value, 10);

  const card = document.createElement('div');
  card.className = 'review-card';

  const stars = document.createElement('div');
  stars.className = 'stars';
  stars.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);

  const para = document.createElement('p');
  para.textContent = text;

  const author = document.createElement('h4');
  author.textContent = name;

  card.append(stars, para, author);
  reviewGrid.prepend(card);

  reviewForm.reset();
});
/* ---------- CONTACT ---------- */
const contactForm = document.getElementById('contactForm');
const contactMsg = document.getElementById('contactMsg');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  contactMsg.textContent = 'Thank you! Your message has been sent. We will contact you soon.';
  contactForm.reset();
});