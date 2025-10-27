import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';
import { createIcon } from '../utils/icons.js';

export function AboutPage(router) {
    const page = document.createElement('div');
    
    page.appendChild(Header(router, false, () => {}, 'about'));

    const main = document.createElement('main');
    main.className = 'main-content';
    main.innerHTML = `
        <section class="products-section">
            <div class="container">
                <div class="section-header">
                    <h1 class="section-title">About ELEVATE</h1>
                    <p class="section-subtitle">Our Story, Our Mission, Our Promise</p>
                </div>
                <div style="max-width: 800px; margin: 0 auto; text-align: left; line-height: 1.8; color: var(--text-secondary);">
                    <p style="margin-bottom: 1.5rem;">
                        Founded in 2025, <strong>ELEVATE</strong> was born from a simple idea: to provide discerning customers with a curated collection of high-quality, stylish, and timeless pieces. We believe that what you wear and how you adorn your life is a form of self-expression. Our goal is to provide you with the pieces that help you tell your unique story.
                    </p>
                    <p style="margin-bottom: 1.5rem;">
                        We are more than just a store; we are a community of fashion enthusiasts, design lovers, and quality seekers. Our team travels the globe to source the finest materials and partner with skilled artisans who share our commitment to craftsmanship. Every item in our collection is hand-picked and rigorously tested to ensure it meets our high standards of quality, durability, and style.
                    </p>
                    <h3 style="font-weight: 600; color: var(--text-primary); margin-top: 2rem; margin-bottom: 1rem;">Our Mission</h3>
                    <p style="margin-bottom: 1.5rem;">
                        Our mission is to elevate everyday life through exceptional products and an unparalleled shopping experience. We aim to inspire confidence and joy by offering items that are not only beautiful but also functional and built to last.
                    </p>
                    <h3 style="font-weight: 600; color: var(--text-primary); margin-top: 2rem; margin-bottom: 1rem;">Our Promise</h3>
                    <ul style="list-style: none; padding-left: 0;">
                        <li style="display: flex; align-items: start; gap: 1rem; margin-bottom: 1rem;">
                            <div style="color: var(--accent-color); margin-top: 4px;">${createIcon('shield-check')}</div>
                            <div><strong>Quality Guaranteed:</strong> We stand behind every product we sell. If you're not completely satisfied, we'll make it right.</div>
                        </li>
                        <li style="display: flex; align-items: start; gap: 1rem; margin-bottom: 1rem;">
                            <div style="color: var(--accent-color); margin-top: 4px;">${createIcon('globe')}</div>
                            <div><strong>Ethical Sourcing:</strong> We are committed to responsible and sustainable practices in every step of our supply chain.</div>
                        </li>
                        <li style="display: flex; align-items: start; gap: 1rem; margin-bottom: 1rem;">
                            <div style="color: var(--accent-color); margin-top: 4px;">${createIcon('heart-handshake')}</div>
                            <div><strong>Exceptional Service:</strong> Our customer service team is dedicated to providing you with friendly, timely, and helpful support.</div>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    `;

    page.appendChild(main);
    page.appendChild(Footer());

    return page;
}
