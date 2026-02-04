const cart = JSON.parse(localStorage.getItem("cart")) || [];

const subtotalEl = document.getElementById("subtotal");
const shippingEl = document.getElementById("shipping");
const totalEl = document.getElementById("total");
const qrBox = document.getElementById("qr-box");

const SHIPPING_FEE = 30000;

// TÍNH TỔNG TIỀN
let subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
subtotalEl.textContent = subtotal.toLocaleString("vi-VN");
shippingEl.textContent = SHIPPING_FEE.toLocaleString("vi-VN");
totalEl.textContent = (subtotal + SHIPPING_FEE).toLocaleString("vi-VN");

// THANH TOÁN COD / QR
document.querySelectorAll('input[name="payment"]').forEach(radio => {
  radio.addEventListener("change", () => {
    qrBox.style.display = radio.value === "qr" ? "block" : "none";
  });
});

// ĐẶT HÀNG
document.getElementById("place-order").addEventListener("click", () => {
  alert("🎉 Đặt hàng thành công!");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
});
