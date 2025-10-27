import { Header } from '../components/Header.js';
import { Dashboard } from '../components/Dashboard.js';
import { OrdersTable } from '../components/OrdersTable.js';
import { ReviewsTable } from '../components/ReviewsTable.js';
import { Footer } from '../components/Footer.js';
import { state } from '../state.js';

export function AdminPage(router) {
  const page = document.createElement('div');
  
  page.appendChild(Header(router, true));
  
  const main = document.createElement('main');
  main.className = 'main-content';
  
  const container = document.createElement('div');
  container.className = 'container';
  
  const sectionHeader = document.createElement('div');
  sectionHeader.className = 'section-header';
  sectionHeader.innerHTML = `
    <h1 class="section-title">Admin Dashboard</h1>
    <p class="section-subtitle">Manage your e-commerce platform</p>
  `;
  container.appendChild(sectionHeader);
  
  container.appendChild(Dashboard());
  
  const ordersSection = document.createElement('div');
  ordersSection.style.marginBottom = '2rem';
  ordersSection.appendChild(OrdersTable());
  container.appendChild(ordersSection);
  
  container.appendChild(ReviewsTable());
  
  main.appendChild(container);
  page.appendChild(main);
  
  page.appendChild(Footer());
  
  return page;
}
