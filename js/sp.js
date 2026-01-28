fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(products => {
    const productList = document.getElementById('product-list');

    products.forEach(product => {
      const col = document.createElement('div');
      col.className = 'col-md-4';

      col.innerHTML = `
        <div class="card h-100">
          <img src="${product.image}" class="card-img-top" alt="${product.title}">
          <div class="card-body">
            <h5 class="card-title">${product.title}</h5>
            <p class="card-text">${product.description.substring(0, 100)}...</p>
            <p class="text-danger fw-bold">$${product.price}</p>
            <button class="btn btn-primary">Mua ngay</button>
          </div>
        </div>
      `;
      productList.appendChild(col);
    });
  })
  .catch(error => console.error('Lỗi khi gọi API:', error));