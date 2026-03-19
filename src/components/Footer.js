class AppFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .footer {
          background-color: var(--color-bg, #0b0c10);
          border-top: var(--glass-border, 1px solid rgba(255,255,255,0.05));
          padding: 6rem 4rem 2rem;
          margin-top: auto;
          position: relative;
          overflow: hidden;
        }
        .footer::before {
          content: '';
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 80%; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
        }
        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 4rem;
        }
        .footer-col h4 {
          margin-bottom: 2rem;
          color: #fff;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-size: 0.9rem;
        }
        .footer-col a {
          display: block;
          color: var(--color-text-light, #8e95ab);
          margin-bottom: 1rem;
          font-size: 1rem;
          transition: color 0.3s ease;
        }
        .footer-col a:hover {
          color: #fff;
        }
        .footer-bottom {
          text-align: center;
          margin-top: 6rem;
          color: rgba(255,255,255,0.3);
          font-size: 0.9rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 2rem;
        }
        .newsletter-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          padding: 1rem 1.2rem;
          border-radius: 8px;
          width: 100%;
          margin-bottom: 1rem;
          outline: none;
          font-family: 'Outfit', sans-serif;
        }
        .newsletter-input:focus {
          border-color: rgba(255,255,255,0.4);
        }
        .btn-subscribe {
          background: #fff;
          color: #000;
          border: none;
          padding: 1rem 1.2rem;
          border-radius: 8px;
          width: 100%;
          cursor: pointer;
          font-weight: 600;
          font-family: 'Outfit', sans-serif;
          transition: transform 0.3s ease;
        }
        .btn-subscribe:hover {
          transform: translateY(-2px);
        }
        @media (max-width: 768px) {
          .footer { padding: 4rem 1.5rem 2rem; }
        }
      </style>
      <footer class="footer">
        <div class="footer-content">
          <div class="footer-col" style="flex:2">
            <h4 style="font-size:2.5rem; background: linear-gradient(135deg, #fff, #555); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; text-transform:none; letter-spacing:-0.05em; margin-bottom:1rem;">Sp.</h4>
            <p style="color: var(--color-text-light); font-size: 1rem; line-height:1.7; max-width: 300px; font-weight: 300;">Elevating everyday essentials through meticulous design, sustainable materials, and a profound respect for modern aesthetics.</p>
          </div>
          <div class="footer-col">
            <h4>Shop</h4>
            <a href="/shop.html">All Products</a>
            <a href="/shop.html?category=outerwear">Outerwear</a>
            <a href="/shop.html?category=tops">Tops</a>
            <a href="/shop.html?category=bottoms">Bottoms</a>
          </div>
          <div class="footer-col">
            <h4>Support</h4>
            <a href="/contact.html">Contact Us</a>
            <a href="#">Shipping & Returns</a>
            <a href="#">FAQ & Guides</a>
          </div>
          <div class="footer-col">
            <h4>Newsletter</h4>
            <form onsubmit="event.preventDefault();">
              <input type="email" class="newsletter-input" placeholder="Enter your email" required />
              <button type="submit" class="btn-subscribe">Subscribe</button>
            </form>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} Sp. Clothes. Designed for the modern aesthetic.</p>
        </div>
      </footer>
    `;
  }
}
customElements.define('app-footer', AppFooter);
