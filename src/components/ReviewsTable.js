import { createIcon } from '../utils/icons.js';
import { state } from '../state.js';

export function ReviewsTable() {
  const container = document.createElement('div');
  container.className = 'table-container';
  
  const header = document.createElement('div');
  header.className = 'table-header';
  
  const title = document.createElement('h2');
  title.className = 'table-title';
  title.textContent = 'Review Moderation';
  
  header.appendChild(title);
  container.appendChild(header);
  
  const table = document.createElement('table');
  table.className = 'table';
  
  table.innerHTML = `
    <thead>
      <tr>
        <th>Review ID</th>
        <th>Product</th>
        <th>Author</th>
        <th>Rating</th>
        <th>Comment</th>
        <th>Status</th>
        <th>Date</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  
  const tbody = table.querySelector('tbody');
  
  const renderReviews = () => {
    tbody.innerHTML = '';
    
    state.reviews.forEach(review => {
      const row = document.createElement('tr');
      
      const product = state.getProductById(review.productId);
      const productName = product ? product.name : 'Unknown Product';
      
      const date = new Date(review.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
      
      const stars = '⭐'.repeat(review.rating);
      const statusBadge = getStatusBadge(review.status);
      
      row.innerHTML = `
        <td><strong>${review.id}</strong></td>
        <td>${productName}</td>
        <td>${review.authorName}</td>
        <td>${stars} ${review.rating}/5</td>
        <td style="max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${review.comment}</td>
        <td>${statusBadge}</td>
        <td>${date}</td>
        <td>
          <div class="action-buttons">
            ${review.status === 'pending' ? `
              <button class="btn btn-success btn-sm" data-action="approve" data-id="${review.id}">
                ${createIcon('check')} Approve
              </button>
              <button class="btn btn-danger btn-sm" data-action="reject" data-id="${review.id}">
                ${createIcon('x')} Reject
              </button>
            ` : ''}
          </div>
        </td>
      `;
      
      tbody.appendChild(row);
    });
  };
  
  table.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    
    const action = btn.dataset.action;
    const reviewId = btn.dataset.id;
    
    if (action === 'approve') {
      state.updateReviewStatus(reviewId, 'approved');
      renderReviews();
      showNotification('Review approved successfully', 'success');
    } else if (action === 'reject') {
      state.updateReviewStatus(reviewId, 'rejected');
      renderReviews();
      showNotification('Review rejected', 'error');
    }
  });
  
  renderReviews();
  
  container.appendChild(table);
  return container;
}

function getStatusBadge(status) {
  const badges = {
    pending: '<span class="badge badge-pending">Pending</span>',
    approved: '<span class="badge badge-approved">Approved</span>',
    rejected: '<span class="badge badge-rejected">Rejected</span>'
  };
  return badges[status] || status;
}

function showNotification(message, type) {
  const notification = document.createElement('div');
  notification.className = `alert alert-${type}`;
  notification.innerHTML = `${createIcon('check-circle')} ${message}`;
  notification.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 10000; animation: slideInRight 0.3s;';
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}
