document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
      const offcanvas = document.querySelector('.offcanvas.show');
      if (offcanvas) bootstrap.Offcanvas.getInstance(offcanvas).hide();
    });
  });

  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('✅ Thank you! Your message has been sent.');
    e.target.reset();
  });

  const cartButton = document.getElementById('cartButton');
  const cartModal = document.getElementById('cartModal');
  const cartItemsList = document.getElementById('cartItems');
  const clearCartBtn = document.getElementById('clearCart');
  const checkoutBtn = document.getElementById('checkout');
  const cart = {};

  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const product = e.target.closest('.product-card');
      const name = product.dataset.name;
      const price = parseFloat(product.dataset.price);
      const imgSrc = product.querySelector('img').src;

      if (!cart[name]) {
        cart[name] = { qty: 1, price, img: imgSrc };
      } else {
        cart[name].qty++;
      }

      alert('✅ Added to Cart!');
      updateCartDisplay();
    });
  });

  cartButton.addEventListener('click', () => {
    cartModal.style.display = 'flex';
    updateCartDisplay();
  });

  cartModal.addEventListener('click', e => {
    if (e.target === cartModal) cartModal.style.display = 'none';
  });

  function updateCartDisplay() {
    cartItemsList.innerHTML = '';
    let total = 0;

    Object.keys(cart).forEach(item => {
      const { qty, price, img } = cart[item];
      const itemTotal = qty * price;
      total += itemTotal;

      const li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML = `
        <div class="cart-item-info">
          <img src="${img}" alt="${item}" class="cart-img">
          <div>
            <strong>${item}</strong><br>
            ₱${price.toFixed(2)} × ${qty} = ₱${itemTotal.toFixed(2)}
          </div>
        </div>
        <div class="cart-controls">
          <button class="dec">−</button>
          <button class="inc">+</button>
        </div>
      `;

      li.querySelector('.dec').onclick = () => {
        if (cart[item].qty > 1) cart[item].qty--;
        else delete cart[item];
        updateCartDisplay();
      };
      li.querySelector('.inc').onclick = () => {
        cart[item].qty++;
        updateCartDisplay();
      };

      cartItemsList.appendChild(li);
    });

    const totalLine = document.createElement('p');
    totalLine.className = 'cart-total';
    totalLine.textContent = `Total: ₱${total.toFixed(2)}`;
    cartItemsList.appendChild(totalLine);
  }

  clearCartBtn.addEventListener('click', () => {
    Object.keys(cart).forEach(k => delete cart[k]);
    updateCartDisplay();
  });
  checkoutBtn.addEventListener('click', () => {
    if (Object.keys(cart).length === 0) {
      alert('🛒 Your cart is empty!');
    } else {
      alert('✅ Checkout successful! Thank you for your purchase.');
      Object.keys(cart).forEach(k => delete cart[k]);
      updateCartDisplay();
      cartModal.style.display = 'none';
    }
  });
});
