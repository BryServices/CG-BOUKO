import { HomePage } from './pages/Home.js';
import { AdminPage } from './pages/Admin.js';
import { ProductsPage } from './pages/Products.js';
import { AboutPage } from './pages/About.js';
import { ContactPage } from './pages/Contact.js';

class Router {
  constructor() {
    this.currentPage = 'home';
    this.rootElement = null;
  }

  init(rootElement) {
    this.rootElement = rootElement;
    this.render();
  }

  navigate(page) {
    this.currentPage = page;
    window.scrollTo(0, 0); // Scroll to top on page change
    this.render();
  }

  render() {
    if (!this.rootElement) return;

    this.rootElement.innerHTML = '';

    switch (this.currentPage) {
      case 'admin':
        this.rootElement.appendChild(AdminPage(this));
        break;
      case 'products':
        this.rootElement.appendChild(ProductsPage(this));
        break;
      case 'about':
        this.rootElement.appendChild(AboutPage(this));
        break;
      case 'contact':
        this.rootElement.appendChild(ContactPage(this));
        break;
      case 'home':
      default:
        this.rootElement.appendChild(HomePage(this));
        break;
    }
  }
}

export const router = new Router();
