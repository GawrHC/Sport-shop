document.addEventListener("DOMContentLoaded", function () {
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (query) {
      window.location.href = "search.html?q=" + encodeURIComponent(query);

    } else {
      alert("Vui lòng nhập từ khóa tìm kiếm!");
    }
  });

  function filterProducts(keyword) {
    const products = document.querySelectorAll(".product-card");
    products.forEach(product => {
      const text = product.innerText.toLowerCase();
      if (text.includes(keyword.toLowerCase())) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  }
});