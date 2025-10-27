import { createIcon } from '../utils/icons.js';
import { state } from '../state.js';
import { OrderForm } from './OrderForm.js';
import { ReviewForm } from './ReviewForm.js';

export function ProductModal(product, onClose) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  
  const modal = document.createElement('div');
  modal.className = 'modal';
  
  const header = document.createElement('div');
  header.className = 'modal-header';
  
  const title = document.createElement('h2');
  title.className = 'modal-title';
  title.textContent = product.name;
  
  const closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close';
  closeBtn.innerHTML = createIcon('x');
  closeBtn.addEventListener('click', onClose);
  
  header.appendChild(title);
  header.appendChild(closeBtn);
  
  const body = document.createElement('div');
  body.className = 'modal-body';
  
  const detailGrid = document.createElement('div');
  detailGrid.className = 'product-detail-grid';
  
  detailGrid.innerHTML = `
    <img src="${product.image}" alt="${product.name}" class="product-detail-image" />
    <div class="product-detail-info">
      <span class="product-category">${product.category}</span>
      <h2>${product.name}</h2>
      <div class="product-detail-price">$${product.price.toFixed(2)}</div>
      <p class="product-detail-description">${product.description}</p>
      <div class="product-stats">
        <div class="stat-item">
          ${createIcon('star')}
          <span>${product.rating} rating</span>
        </div>
        <div class="stat-item">
          ${createIcon('message-circle')}
          <span>${product.reviewCount} reviews</span>
        </div>
        <div class="stat-item">
          ${createIcon('package')}
          <span>${product.stock > 0 ? 'In stock' : 'Out of stock'}</span>
        </div>
      </div>
    </div>
  `;
  
  body.appendChild(detailGrid);
  
  const orderFormContainer = document.createElement('div');
  orderFormContainer.appendChild(OrderForm(product, () => {
    onClose();
  }));
  body.appendChild(orderFormContainer);
  
  const reviewsSection = document.createElement('div');
  reviewsSection.className = 'reviews-section';
  
  const reviewsHeader = document.createElement('div');
  reviewsHeader.className = 'reviews-header';
  
  const reviewsTitle = document.createElement('h3');
  reviewsTitle.textContent = 'Customer Reviews';
  
  const addReviewBtn = document.createElement('button');
  addReviewBtn.className = 'btn btn-secondary btn-sm';
  addReviewBtn.innerHTML = `${createIcon('plus')} Write a Review`;
  addReviewBtn.addEventListener('click', () => {
    const form = ReviewForm(product, () => {
      body.removeChild(form);
      const updatedReviews = renderReviews(product);
      reviewsSection.replaceChild(updatedReviews, reviewsSection.lastChild);
    });
    body.appendChild(form);
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  
  reviewsHeader.appendChild(reviewsTitle);
  reviewsHeader.appendChild(addReviewBtn);
  reviewsSection.appendChild(reviewsHeader);
  
  reviewsSection.appendChild(renderReviews(product));
  body.appendChild(reviewsSection);
  
  modal.appendChild(header);
  modal.appendChild(body);
  overlay.appendChild(modal);
  
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) onClose();
  });
  
  return overlay;
}

function renderReviews(product) {
  const reviewsList = document.createElement('div');
  const reviews = state.getApprovedReviews(product.id);
  
  if (reviews.length === 0) {
    reviewsList.innerHTML = `
      <div class="empty-state">
        ${createIcon('message-circle', 'empty-state-icon')}
        <p>No reviews yet. Be the first to review this product!</p>
      </div>
    `;
    return reviewsList;
  }
  
  reviews.forEach(review => {
    const card = document.createElement('div');
    card.className = 'review-card';
    
    const stars = Array(5).fill(0).map((_, i) => 
      createIcon(i < review.rating ? 'star' : 'star', 'star-icon')
    ).join('');
    
    const date = new Date(review.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    card.innerHTML = `
      <div class="review-header">
        <span class="review-author">${review.authorName}</span>
        <span class="review-date">${date}</span>
      </div>
      <div class="review-rating">${stars}</div>
      <p class="review-text">${review.comment}</p>
    `;
    
    reviewsList.appendChild(card);
  });
  
  return reviewsList;
}
