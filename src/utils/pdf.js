import { jsPDF } from 'jspdf';

export function generatePDF(order, product) {
  const doc = new jsPDF();
  
  doc.setFontSize(24);
  doc.setTextColor(37, 99, 235);
  doc.text('PREMIUM STORE', 20, 20);
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text('123 Commerce Street, New York, NY 10001', 20, 27);
  doc.text('Phone: +1 (555) 123-4567 | Email: support@premiumstore.com', 20, 32);
  
  doc.setDrawColor(229, 231, 235);
  doc.line(20, 38, 190, 38);
  
  doc.setFontSize(18);
  doc.setTextColor(0);
  doc.text('INVOICE', 20, 50);
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Invoice #: ${order.id}`, 20, 58);
  doc.text(`Date: ${new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, 20, 64);
  doc.text(`Status: ${order.status.toUpperCase()}`, 20, 70);
  
  doc.setFillColor(249, 250, 251);
  doc.rect(20, 80, 170, 40, 'F');
  
  doc.setFontSize(12);
  doc.setTextColor(0);
  doc.text('BILL TO:', 25, 90);
  
  doc.setFontSize(10);
  doc.setTextColor(60);
  doc.text(order.customerName, 25, 98);
  doc.text(order.email, 25, 104);
  doc.text(order.phone, 25, 110);
  
  const addressLines = doc.splitTextToSize(order.address, 140);
  doc.text(addressLines, 25, 116);
  
  doc.setFontSize(14);
  doc.setTextColor(0);
  doc.text('ORDER DETAILS', 20, 140);
  
  doc.setDrawColor(229, 231, 235);
  doc.line(20, 145, 190, 145);
  
  doc.setFillColor(249, 250, 251);
  doc.rect(20, 148, 170, 10, 'F');
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text('PRODUCT', 25, 154);
  doc.text('QUANTITY', 110, 154);
  doc.text('PRICE', 140, 154);
  doc.text('TOTAL', 170, 154);
  
  doc.setTextColor(0);
  doc.text(order.productName, 25, 165);
  doc.text(order.quantity.toString(), 110, 165);
  doc.text(`$${product.price.toFixed(2)}`, 140, 165);
  doc.text(`$${order.total.toFixed(2)}`, 170, 165);
  
  doc.line(20, 170, 190, 170);
  
  const subtotal = order.total;
  const tax = subtotal * 0.08;
  const shipping = 9.99;
  const total = subtotal + tax + shipping;
  
  doc.setTextColor(100);
  doc.text('Subtotal:', 140, 180);
  doc.setTextColor(0);
  doc.text(`$${subtotal.toFixed(2)}`, 170, 180);
  
  doc.setTextColor(100);
  doc.text('Tax (8%):', 140, 186);
  doc.setTextColor(0);
  doc.text(`$${tax.toFixed(2)}`, 170, 186);
  
  doc.setTextColor(100);
  doc.text('Shipping:', 140, 192);
  doc.setTextColor(0);
  doc.text(`$${shipping.toFixed(2)}`, 170, 192);
  
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.5);
  doc.line(140, 196, 190, 196);
  
  doc.setFontSize(12);
  doc.setTextColor(37, 99, 235);
  doc.text('TOTAL:', 140, 205);
  doc.text(`$${total.toFixed(2)}`, 170, 205);
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text('Payment Method: Credit Card', 20, 230);
  doc.text('Thank you for your business!', 20, 236);
  
  doc.setFillColor(249, 250, 251);
  doc.rect(20, 250, 170, 20, 'F');
  doc.setFontSize(8);
  doc.setTextColor(100);
  const footerText = 'This is a computer-generated invoice. For questions, contact support@premiumstore.com';
  doc.text(footerText, 105, 260, { align: 'center' });
  doc.text('Premium Store - Quality Products, Exceptional Service', 105, 265, { align: 'center' });
  
  doc.save(`Invoice-${order.id}.pdf`);
}
