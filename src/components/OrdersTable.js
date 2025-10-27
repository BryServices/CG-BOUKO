import { createIcon } from '../utils/icons.js';
import { state } from '../state.js';

export function OrdersTable() {
  const container = document.createElement('div');
  container.className = 'table-container';
  
  const header = document.createElement('div');
  header.className = 'table-header';
  
  const title = document.createElement('h2');
  title.className = 'table-title';
  title.textContent = 'Recent Orders';
  
  header.appendChild(title);
  container.appendChild(header);
  
  const table = document.createElement('table');
  table.className = 'table';
  
  table.innerHTML = `
    <thead>
      <tr>
        <th>Order ID</th>
        <th>Customer</th>
        <th>Product</th>
        <th>Quantity</th>
        <th>Total</th>
        <th>Status</th>
        <th>Date</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  
  const tbody = table.querySelector('tbody');
  
  const renderOrders = () => {
    tbody.innerHTML = '';
    
    state.orders.forEach(order => {
      const row = document.createElement('tr');
      
      const date = new Date(order.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
      
      const statusBadge = getStatusBadge(order.status);
      
      row.innerHTML = `
        <td><strong>${order.id}</strong></td>
        <td>${order.customerName}</td>
        <td>${order.productName}</td>
        <td>${order.quantity}</td>
        <td><strong>$${order.total.toFixed(2)}</strong></td>
        <td>${statusBadge}</td>
        <td>${date}</td>
        <td>
          <div class="action-buttons">
            ${order.status === 'pending' ? `
              <button class="btn btn-success btn-sm" data-action="approve" data-id="${order.id}">
                ${createIcon('check')} Approve
              </button>
            ` : ''}
            <button class="btn btn-secondary btn-sm" data-action="view" data-id="${order.id}">
              ${createIcon('eye')} View
            </button>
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
    const orderId = btn.dataset.id;
    
    if (action === 'approve') {
      state.updateOrderStatus(orderId, 'processing');
      renderOrders();
      
      showNotification('Order approved and moved to processing', 'success');
    } else if (action === 'view') {
      const order = state.orders.find(o => o.id === orderId);
      alert(`Order Details:\n\nCustomer: ${order.customerName}\nEmail: ${order.email}\nPhone: ${order.phone}\nAddress: ${order.address}\nProduct: ${order.productName}\nQuantity: ${order.quantity}\nTotal: $${order.total.toFixed(2)}\nStatus: ${order.status}`);
    }
  });
  
  renderOrders();
  
  container.appendChild(table);
  return container;
}

function getStatusBadge(status) {
  const badges = {
    pending: '<span class="badge badge-pending">Pending</span>',
    processing: '<span class="badge badge-approved">Processing</span>',
    shipped: '<span class="badge badge-approved">Shipped</span>',
    delivered: '<span class="badge badge-success">Delivered</span>'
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
