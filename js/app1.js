const form = document.getElementById('product-form');
const list = document.getElementById('product-list');
let products = [];

form.onsubmit = (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const desc = document.getElementById('desc').value;
  products.push({ name, desc });
  form.reset();
  renderProducts();
};

function renderProducts() {
  list.innerHTML = '';
  products.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div>
        <button class="edit-btn" onclick="editProduct(${i})">Sửa</button>
        <button class="delete-btn" onclick="deleteProduct(${i})">Xóa</button>
      </div>
    `;
    list.appendChild(card);
  });
}

function deleteProduct(index) {
  products.splice(index, 1);
  renderProducts();
}

function editProduct(index) {
  const p = products[index];
  document.getElementById('name').value = p.name;
  document.getElementById('desc').value = p.desc;
  products.splice(index, 1);
}

document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");

  searchInput.addEventListener("keyup", function () {
    const keyword = this.value.toLowerCase();
    const products = document.querySelectorAll(".product-card");

    products.forEach(product => {
      const title = product.querySelector(".card-title").textContent.toLowerCase();
      const description = product.querySelector(".card-text").textContent.toLowerCase();

      if (title.includes(keyword) || description.includes(keyword)) {
        product.parentElement.style.display = "block";
      } else {
        product.parentElement.style.display = "none";
      }
    });
  });
});

// =====================
// SCROLL REVEAL (APPLE STYLE)
// =====================
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // chỉ chạy 1 lần
      }
    });
  },
  {
    threshold: 0.15
  }
);

reveals.forEach(el => observer.observe(el));
