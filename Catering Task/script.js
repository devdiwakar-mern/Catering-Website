const slideItems = document.querySelectorAll(".intro, .hero-row");

slideItems.forEach((row) => row.classList.add("show"));

const addButtons = document.querySelectorAll(".add-btn");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const overlay = document.getElementById("overlay");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutPanel = document.getElementById("checkoutPanel");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutForm = document.getElementById("checkoutForm");

const notification = document.getElementById("notification");

let cart = JSON.parse(localStorage.getItem("suvaiCart")) || [];

let notificationTimer;

function showNotification(message) {

  notification.textContent = message;
  notification.classList.add("show");

  clearTimeout(notificationTimer);

  notificationTimer = setTimeout(() => {
    notification.classList.remove("show");
  }, 2000);

}

function saveCart() {

  localStorage.setItem("suvaiCart", JSON.stringify(cart));

}

function addToCart(id, name, price) {

  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {

    existingItem.quantity += 1;

  } else {

    cart.push({
      id: id,
      name: name,
      price: price,
      quantity: 1
    });

  }

  saveCart();

  renderCart();

  showNotification("Added to cart ✓");

}

function changeQuantity(id, change) {

  const item = cart.find((item) => item.id === id);

  if (!item) {
    return;
  }

  item.quantity += change;

  if (item.quantity <= 0) {

    cart = cart.filter((item) => item.id !== id);

  }

  saveCart();

  renderCart();

}

function renderCart() {

  cartItems.innerHTML = "";

  let total = 0;

  let totalQuantity = 0;

  if (cart.length === 0) {

    cartItems.innerHTML = `
      <p class="empty-cart">Your cart is empty</p>
    `;

  }

  cart.forEach((item) => {

    total += item.price * item.quantity;

    totalQuantity += item.quantity;

    const cartItem = document.createElement("div");

    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
      <div>
        <h3>${item.name}</h3>
        <p>₹${item.price * item.quantity}</p>
      </div>

      <div class="quantity-box">

        <button onclick="changeQuantity('${item.id}', -1)">
          −
        </button>

        <span>${item.quantity}</span>

        <button onclick="changeQuantity('${item.id}', 1)">
          +
        </button>

      </div>
    `;

    cartItems.appendChild(cartItem);

  });

  cartCount.textContent = totalQuantity;

  cartTotal.textContent = `₹${total}`;

}

function openCart() {

  cartPanel.classList.add("active");

  overlay.classList.add("active");

}

function closeCartPanel() {

  cartPanel.classList.remove("active");

  overlay.classList.remove("active");

}

function openCheckout() {

  if (cart.length === 0) {

    showNotification("Your cart is empty");

    return;

  }

  cartPanel.classList.remove("active");

  checkoutPanel.classList.add("active");

  overlay.classList.add("active");

}

function closeCheckoutPanel() {

  checkoutPanel.classList.remove("active");

  overlay.classList.remove("active");

}

addButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const id = button.dataset.id;

    const name = button.dataset.name;

    const price = Number(button.dataset.price);

    addToCart(id, name, price);

  });

});

cartBtn.addEventListener("click", openCart);

closeCart.addEventListener("click", closeCartPanel);

checkoutBtn.addEventListener("click", openCheckout);

closeCheckout.addEventListener("click", closeCheckoutPanel);

overlay.addEventListener("click", () => {

  cartPanel.classList.remove("active");

  checkoutPanel.classList.remove("active");

  overlay.classList.remove("active");

});

checkoutForm.addEventListener("submit", (event) => {

  event.preventDefault();

  if (cart.length === 0) {

    showNotification("Your cart is empty");

    return;

  }

  const customerName = document.getElementById("customerName").value;

  const phone = document.getElementById("phone").value;

  const email = document.getElementById("email").value;

  const address = document.getElementById("address").value;

  const pincode = document.getElementById("pincode").value;

  if (!customerName.trim() || !address.trim()) {

    showNotification("Please enter valid details");

    return;

  }

  const order = {

    customer: {

      name: customerName,

      phone: phone,

      email: email,

      address: address,

      pincode: pincode

    },

    items: [...cart],

    total: cart.reduce((sum, item) => {

      return sum + item.price * item.quantity;

    }, 0)

  };

  console.log(order);

  cart = [];

  saveCart();

  renderCart();

  checkoutForm.reset();

  closeCheckoutPanel();

  showNotification("order submitted successfully ✓");

});

renderCart();