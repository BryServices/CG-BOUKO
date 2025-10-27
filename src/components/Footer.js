export function Footer() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  
  footer.innerHTML = `
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h3>About Us</h3>
          <p style="color: rgba(255, 255, 255, 0.7); line-height: 1.6;">
            Premium Store offers quality products with exceptional customer service. 
            We are committed to your satisfaction.
          </p>
        </div>
        <div class="footer-section">
          <h3>Quick Links</h3>
          <ul class="footer-links">
            <li><a href="#">Products</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h3>Customer Service</h3>
          <ul class="footer-links">
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h3>Contact</h3>
          <ul class="footer-links">
            <li>Email: support@premiumstore.com</li>
            <li>Phone: +1 (555) 123-4567</li>
            <li>Address: 123 Commerce St, NY 10001</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 Premium Store. All rights reserved. | Built with ❤️ by Dualite Alpha</p>
      </div>
    </div>
  `;
  
  return footer;
}
