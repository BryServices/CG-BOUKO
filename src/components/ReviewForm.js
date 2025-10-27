import { createIcon } from '../utils/icons.js';
import { state } from '../state.js';

export function ReviewForm(product, onSuccess) {
  const container = document.createElement('div');
  container.style.cssText = 'background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-lg); margin-top: 1rem;';
  
  const form = document.createElement('form');
  
  form.innerHTML = `
    <h3 style="margin-bottom: 1.5rem; font-size: 1.125rem;">Write a Review</h3>
    
    <div class="form-group">
      <label class="form-label">Your Name *</label>
      <input type="text" name="name" class="form-input" required placeholder="Your name" />
    </div>
    
    <div class="form-group">
      <label class="form-label">Rating *</label>
      <select name="rating" class="form-select" required>
        <option value="">Select rating</option>
        <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
        <option value="4">⭐⭐⭐⭐ Good</option>
        <option value="3">⭐⭐⭐ Average</option>
        <option value="2">⭐⭐ Poor</option>
        <option value="1">⭐ Terrible</option>
      </select>
    </div>
    
    <div class="form-group">
      <label class="form-label">Your Review *</label>
      <textarea name="comment" class="form-textarea" required placeholder="Share your experience with this product..."></textarea>
    </div>
    
    <div id="review-alert"></div>
    
    <div style="display: flex; gap: 1rem; justify-content: flex-end;">
      <button type="button" class="btn btn-secondary" id="cancel-review">Cancel</button>
      <button type="submit" class="btn btn-primary">
        ${createIcon('send')}
        Submit Review
      </button>
    </div>
  `;
  
  form.querySelector('#cancel-review').addEventListener('click', () => {
    container.remove();
  });
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    
    const review = {
      productId: product.id,
      authorName: formData.get('name'),
      rating: parseInt(formData.get('rating')),
      comment: formData.get('comment')
    };
    
    state.addReview(review);
    
    const alertDiv = form.querySelector('#review-alert');
    alertDiv.innerHTML = `
      <div class="alert alert-success">
        ${createIcon('check-circle')}
        <div>
          <strong>Review submitted!</strong><br>
          Your review is pending moderation and will be visible once approved.
        </div>
      </div>
    `;
    
    setTimeout(() => {
      onSuccess();
    }, 2000);
  });
  
  container.appendChild(form);
  return container;
}
