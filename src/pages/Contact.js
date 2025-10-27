import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';
import { createIcon } from '../utils/icons.js';

export function ContactPage(router) {
    const page = document.createElement('div');

    page.appendChild(Header(router, false, () => {}, 'contact'));

    const main = document.createElement('main');
    main.className = 'main-content';
    main.innerHTML = `
        <section class="products-section">
            <div class="container">
                <div class="section-header">
                    <h1 class="section-title">Get In Touch</h1>
                    <p class="section-subtitle">We'd love to hear from you. Here's how you can reach us.</p>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; max-width: 1000px; margin: 3rem auto 0;">
                    <div class="contact-form">
                        <h3 style="font-weight: 600; color: var(--text-primary); margin-bottom: 1.5rem;">Send us a Message</h3>
                        <form id="contact-form">
                            <div class="form-group">
                                <label class="form-label">Full Name</label>
                                <input type="text" name="name" class="form-input" required placeholder="John Doe" />
                            </div>
                            <div class="form-group">
                                <label class="form-label">Email Address</label>
                                <input type="email" name="email" class="form-input" required placeholder="john@example.com" />
                            </div>
                            <div class="form-group">
                                <label class="form-label">Message</label>
                                <textarea name="message" class="form-textarea" required placeholder="Your message..."></textarea>
                            </div>
                            <div id="contact-alert"></div>
                            <button type="submit" class="btn btn-primary btn-lg">
                                ${createIcon('send')} Send Message
                            </button>
                        </form>
                    </div>
                    <div class="contact-info" style="padding-top: 3.5rem;">
                        <div style="display: flex; align-items: start; gap: 1.5rem; margin-bottom: 2rem;">
                            <div style="color: var(--accent-color); background: var(--bg-tertiary); border-radius: 50%; padding: 0.75rem;">${createIcon('mail')}</div>
                            <div>
                                <h4 style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem;">Email</h4>
                                <p style="color: var(--text-secondary);">For support, sales, or any inquiries.</p>
                                <a href="mailto:support@premiumstore.com" style="color: var(--accent-color); text-decoration: none; font-weight: 500;">support@premiumstore.com</a>
                            </div>
                        </div>
                        <div style="display: flex; align-items: start; gap: 1.5rem; margin-bottom: 2rem;">
                            <div style="color: var(--accent-color); background: var(--bg-tertiary); border-radius: 50%; padding: 0.75rem;">${createIcon('phone')}</div>
                            <div>
                                <h4 style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem;">Phone</h4>
                                <p style="color: var(--text-secondary);">Mon-Fri, 9am - 5pm EST</p>
                                <a href="tel:+15551234567" style="color: var(--accent-color); text-decoration: none; font-weight: 500;">+1 (555) 123-4567</a>
                            </div>
                        </div>
                        <div style="display: flex; align-items: start; gap: 1.5rem;">
                            <div style="color: var(--accent-color); background: var(--bg-tertiary); border-radius: 50%; padding: 0.75rem;">${createIcon('map-pin')}</div>
                            <div>
                                <h4 style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem;">Our Office</h4>
                                <p style="color: var(--text-secondary);">123 Commerce Street<br>New York, NY 10001</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    page.appendChild(main);
    page.appendChild(Footer());

    const contactForm = page.querySelector('#contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const alertDiv = page.querySelector('#contact-alert');
        alertDiv.innerHTML = `
            <div class="alert alert-success">
                ${createIcon('check-circle')}
                <div>
                    <strong>Message Sent!</strong><br>
                    Thank you for reaching out. We will get back to you shortly.
                </div>
            </div>
        `;
        contactForm.reset();
        setTimeout(() => {
            alertDiv.innerHTML = '';
        }, 4000);
    });
    
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .contact-form {
                grid-column: 1 / -1;
            }
            .contact-info {
                grid-column: 1 / -1;
                padding-top: 0;
            }
            div[style*="grid-template-columns: 1fr 1fr"] {
                grid-template-columns: 1fr !important;
            }
        }
    `;
    page.appendChild(style);

    return page;
}
