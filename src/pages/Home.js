import { Header } from '../components/Header.js';
import { ProductGrid } from '../components/ProductGrid.js';
import { ProductModal } from '../components/ProductModal.js';
import { Footer } from '../components/Footer.js';
import { state } from '../state.js';

export function HomePage(router) {
  const page = document.createElement('div');
  
  const main = document.createElement('main');
  main.className = 'main-content';
  
  const hero = document.createElement('section');
  hero.className = 'hero';
  hero.innerHTML = `
    <div class="hero-content">
      <h1 class="hero-title">Elevate Your Style</h1>
      <p class="hero-subtitle">Discover curated collections of modern trends and timeless pieces. Quality and design delivered to your door.</p>
      <button class="btn btn-primary btn-lg" id="shop-now-btn">Shop The Collection</button>
    </div>
  `;

  const featuredProducts = state.products.filter(p => p.featured);

  const productsSection = document.createElement('section');
  productsSection.id = 'products-section';
  productsSection.className = 'products-section';
  
  const container = document.createElement('div');
  container.className = 'container';
  
  const sectionHeader = document.createElement('div');
  sectionHeader.className = 'section-header';
  sectionHeader.innerHTML = `
    <h2 class="section-title">Featured Products</h2>
    <p class="section-subtitle">Our top picks for the current season</p>
  `;
  container.appendChild(sectionHeader);
  
  let productGridContainer = document.createElement('div');
  
  const renderProductGrid = (products) => {
    const newGrid = ProductGrid(products, (product) => {
      const modal = ProductModal(product, () => {
        document.body.removeChild(modal);
      });
      document.body.appendChild(modal);
    });
    if (productGridContainer.parentNode) {
        productGridContainer.replaceWith(newGrid);
    } else {
        container.appendChild(newGrid);
    }
    productGridContainer = newGrid;
  };
  
  const handleSearch = (term) => {
    const lowerCaseTerm = term.toLowerCase();
    const filteredProducts = state.products.filter(product => 
      product.name.toLowerCase().includes(lowerCaseTerm) ||
      product.category.toLowerCase().includes(lowerCaseTerm)
    );
    
    renderProductGrid(term ? filteredProducts : featuredProducts);
    sectionHeader.querySelector('.section-title').textContent = term ? 'Search Results' : 'Featured Products';
    sectionHeader.querySelector('.section-subtitle').textContent = term ? `${filteredProducts.length} products found` : 'Our top picks for the current season';
  };
  
  page.appendChild(Header(router, false, handleSearch, 'home'));
  
  renderProductGrid(featuredProducts);
  
  productsSection.appendChild(container);
  
  main.appendChild(hero);
  main.appendChild(productsSection);
  page.appendChild(main);
  
  page.appendChild(Footer());
  
  hero.querySelector('#shop-now-btn').addEventListener('click', () => {
    router.navigate('products');
  });
  
  return page;
}
