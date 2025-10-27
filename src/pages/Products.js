import { Header } from '../components/Header.js';
import { ProductGrid } from '../components/ProductGrid.js';
import { ProductModal } from '../components/ProductModal.js';
import { Footer } from '../components/Footer.js';
import { state } from '../state.js';

export function ProductsPage(router) {
  const page = document.createElement('div');
  
  const main = document.createElement('main');
  main.className = 'main-content';
  
  const productsSection = document.createElement('section');
  productsSection.id = 'products-section';
  productsSection.className = 'products-section';
  
  const container = document.createElement('div');
  container.className = 'container';
  
  const sectionHeader = document.createElement('div');
  sectionHeader.className = 'section-header';
  sectionHeader.innerHTML = `
    <h2 class="section-title">All Products</h2>
    <p class="section-subtitle">Browse our complete collection</p>
  `;
  container.appendChild(sectionHeader);
  
  let productGridContainer = ProductGrid(state.products, (product) => {
    const modal = ProductModal(product, () => {
      document.body.removeChild(modal);
    });
    document.body.appendChild(modal);
  });
  
  const handleSearch = (term) => {
    const lowerCaseTerm = term.toLowerCase();
    const filteredProducts = state.products.filter(product => 
      product.name.toLowerCase().includes(lowerCaseTerm) ||
      product.category.toLowerCase().includes(lowerCaseTerm)
    );
    
    const newGrid = ProductGrid(filteredProducts, (product) => {
        const modal = ProductModal(product, () => {
            document.body.removeChild(modal);
        });
        document.body.appendChild(modal);
    });
    productGridContainer.replaceWith(newGrid);
    productGridContainer = newGrid;
  };
  
  page.appendChild(Header(router, false, handleSearch, 'products'));
  
  container.appendChild(productGridContainer);
  productsSection.appendChild(container);
  
  main.appendChild(productsSection);
  page.appendChild(main);
  
  page.appendChild(Footer());
  
  return page;
}
