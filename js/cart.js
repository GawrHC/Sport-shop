// ===== LOAD CART =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===== SAVE =====
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ===== ADD TO CART =====
function addToCart(name, price, img = "", quantity = 1) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ name, price, img, quantity });
  }

  saveCart();
}

// ===== ADD + GO TO CART =====
function addToCartAndGo(name, price, img = "", quantity = 1) {
  addToCart(name, price, img, quantity);
  window.location.href = "cart.html";
}

// ===== UPDATE QTY =====
function updateQty(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

// ===== REMOVE =====
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

// ===== RENDER CART =====
function renderCart() {
  const cartDiv = document.getElementById("cart");
  const totalSpan = document.getElementById("total");

  if (!cartDiv || !totalSpan) return;

  cartDiv.innerHTML = "";

  if (cart.length === 0) {
    cartDiv.innerHTML = `<p class="empty-cart">Chưa có sản phẩm nào trong giỏ hàng.</p>`;
    totalSpan.textContent = "0";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    cartDiv.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">

        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <small>${item.price.toLocaleString()} đ</small>
        </div>

        <div class="cart-qty">
          <button onclick="updateQty(${index}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="updateQty(${index}, 1)">+</button>
        </div>

        <div class="cart-item-price">
          ${(item.price * item.quantity).toLocaleString()} đ
        </div>

        <button class="cart-remove" onclick="removeItem(${index})">✕</button>
      </div>
    `;
  });

  totalSpan.textContent = total.toLocaleString();
}

// ===== AUTO RENDER ON CART PAGE =====
document.addEventListener("DOMContentLoaded", renderCart);

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;

  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalQty;
}

// gọi sau mọi thao tác
const _saveCart = saveCart;
saveCart = function () {
  _saveCart();
  updateCartBadge();
};

document.addEventListener("DOMContentLoaded", updateCartBadge);
