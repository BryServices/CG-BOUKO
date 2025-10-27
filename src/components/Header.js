import { createIcon } from '../utils/icons.js';

export function Header(router, isAdmin = false, onSearch = () => {}, activePage = 'home') {
  const header = document.createElement('header');
  header.className = 'header';
  
  const container = document.createElement('div');
  container.className = 'container';
  
  const content = document.createElement('div');
  content.className = 'header-content';
  
  const logo = document.createElement('a');
  logo.className = 'logo';
  logo.textContent = 'ELEVATE';
  logo.href = '#';
  logo.addEventListener('click', (e) => {
    e.preventDefault();
    router.navigate('home');
  });
  
  const nav = document.createElement('nav');
  nav.className = 'nav';

  const mobileNavToggle = document.createElement('button');
  mobileNavToggle.className = 'mobile-nav-toggle';
  mobileNavToggle.setAttribute('aria-label', 'Toggle navigation');
  mobileNavToggle.innerHTML = createIcon('menu');

  if (isAdmin) {
    nav.innerHTML = `
      <a class="nav-link active" style="cursor: default;">
        ${createIcon('layout-dashboard')}
        Dashboard
      </a>
    `;
    
    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-secondary btn-sm';
    backBtn.innerHTML = `${createIcon('arrow-left')} Back to Store`;
    backBtn.addEventListener('click', () => router.navigate('home'));
    nav.appendChild(backBtn);
    
    content.appendChild(logo);
    content.appendChild(nav);
  } else {
    const navMenu = document.createElement('div');
    navMenu.className = 'nav-menu';

    const navCenter = document.createElement('div');
    navCenter.className = 'nav-center';
    
    const navLinks = [
      { name: 'Home', page: 'home' },
      { name: 'Products', page: 'products' },
      { name: 'About', page: 'about' },
      { name: 'Contact', page: 'contact' },
    ];

    navLinks.forEach(linkInfo => {
      const link = document.createElement('a');
      link.href = '#';
      link.className = `nav-link ${activePage === linkInfo.page ? 'active' : ''}`;
      link.textContent = linkInfo.name;
      link.dataset.page = linkInfo.page;
      navCenter.appendChild(link);
    });

    const navRight = document.createElement('div');
    navRight.className = 'nav-right';

    const searchBar = document.createElement('div');
    searchBar.className = 'search-bar';
    searchBar.innerHTML = `
      ${createIcon('search', 'search-icon')}
      <input type="text" placeholder="Search products..." class="search-input" />
    `;
    searchBar.querySelector('input').addEventListener('input', (e) => {
      onSearch(e.target.value);
    });

    const icons = document.createElement('div');
    icons.className = 'nav-icons';
    icons.innerHTML = `
      <span class="icon-btn" title="Account">${createIcon('user')}</span>
      <span class="icon-btn" title="Wishlist">${createIcon('heart')}</span>
      <span class="icon-btn" title="Cart">${createIcon('shopping-cart')}</span>
    `;

    navRight.appendChild(searchBar);
    navRight.appendChild(icons);
    
    navMenu.appendChild(navCenter);
    navMenu.appendChild(navRight);
    nav.appendChild(navMenu);

    content.appendChild(logo);
    content.appendChild(nav);
    content.appendChild(mobileNavToggle);
  }
  
  container.appendChild(content);
  header.appendChild(container);

  const toggleNav = (open) => {
    header.classList.toggle('nav-open', open);
    mobileNavToggle.innerHTML = createIcon(open ? 'x' : 'menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  mobileNavToggle.addEventListener('click', () => {
    const isOpen = header.classList.contains('nav-open');
    toggleNav(!isOpen);
  });

  header.addEventListener('click', (e) => {
    const navLink = e.target.closest('.nav-link');
    if (navLink && navLink.dataset.page) {
      e.preventDefault();
      router.navigate(navLink.dataset.page);
      
      if (header.classList.contains('nav-open')) {
        toggleNav(false);
      }
    }
  });
  
  return header;
}
