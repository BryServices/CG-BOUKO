import { createIcon } from '../utils/icons.js';

export function ProductGrid(products, onProductClick) {
  const grid = document.createElement('div');
  grid.className = 'products-grid';
  
  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        ${createIcon('search-x', 'empty-state-icon')}
        <h3>No products found</h3>
        <p>Try adjusting your search or filters.</p>
      </div>
    `;
    return grid;
  }
  
  products.forEach(product => {
    const card = createProductCard(product, onProductClick);
    grid.appendChild(card);
  });
  
  return grid;
}

function createProductCard(product, onClick) {
  const card = document.createElement('div');
  card.className = 'product-card';
  
  card.innerHTML = `
    <div class="product-image-container">
      <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy" />
      <div class="product-actions">
        <button class="btn quick-view-btn">
          ${createIcon('eye', 'btn-icon')} Quick View
        </button>
        <button class="btn add-to-cart-btn">
          ${createIcon('shopping-cart', 'btn-icon')} Add to Cart
        </button>
      </div>
    </div>
    <div class="product-content">
      <h3 class="product-title">${product.name}</h3>
      <p class="product-price">$${product.price.toFixed(2)}</p>
    </div>
  `;
  
  card.addEventListener('click', (e) => {
    // Open modal if any part of the card is clicked, not just the buttons
    onClick(product);
  });
  
  return card;
}
