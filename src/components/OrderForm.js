import { createIcon } from '../utils/icons.js';
import { state } from '../state.js';
import { generatePDF } from '../utils/pdf.js';

export function OrderForm(product, onSuccess) {
  const form = document.createElement('form');
  form.className = 'order-form';
  
  form.innerHTML = `
    <h3 style="margin-bottom: 1.5rem; font-size: 1.25rem;">Order Information</h3>
    
    <div class="form-group">
      <label class="form-label">Full Name *</label>
      <input type="text" name="name" class="form-input" required placeholder="John Doe" />
    </div>
    
    <div class="form-group">
      <label class="form-label">Email Address *</label>
      <input type="email" name="email" class="form-input" required placeholder="john@example.com" />
    </div>
    
    <div class="form-group">
      <label class="form-label">Phone Number *</label>
      <input type="tel" name="phone" class="form-input" required placeholder="+1 (555) 123-4567" />
    </div>
    
    <div class="form-group">
      <label class="form-label">Delivery Address *</label>
      <textarea name="address" class="form-textarea" required placeholder="123 Main St, Apt 4B, New York, NY 10001"></textarea>
    </div>
    
    <div class="form-group">
      <label class="form-label">Quantity *</label>
      <input type="number" name="quantity" class="form-input" min="1" max="${product.stock}" value="1" required />
    </div>
    
    <div class="form-group">
      <label class="form-label">Special Instructions (Optional)</label>
      <textarea name="notes" class="form-textarea" placeholder="Any special delivery instructions..."></textarea>
    </div>
    
    <div id="order-alert"></div>
    
    <div style="display: flex; gap: 1rem; justify-content: flex-end;">
      <button type="submit" class="btn btn-primary btn-lg">
        ${createIcon('shopping-cart')}
        Place Order
      </button>
    </div>
  `;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const quantity = parseInt(formData.get('quantity'));
    const total = product.price * quantity;
    
    const order = {
      customerName: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address'),
      productId: product.id,
      productName: product.name,
      quantity,
      total,
      notes: formData.get('notes')
    };
    
    const savedOrder = state.addOrder(order);
    
    const alertDiv = form.querySelector('#order-alert');
    alertDiv.innerHTML = `
      <div class="alert alert-success">
        ${createIcon('check-circle')}
        <div>
          <strong>Order placed successfully!</strong><br>
          Order ID: ${savedOrder.id}. Your invoice is being generated...
        </div>
      </div>
    `;
    
    setTimeout(() => {
      generatePDF(savedOrder, product);
      
      alertDiv.innerHTML = `
        <div class="alert alert-info">
          ${createIcon('file-text')}
          <div>
            <strong>Invoice generated!</strong><br>
            Check your downloads folder for the PDF invoice.
          </div>
        </div>
      `;
      
      setTimeout(() => {
        onSuccess();
      }, 2000);
    }, 1000);
  });
  
  return form;
}
