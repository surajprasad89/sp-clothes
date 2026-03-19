class AppHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 4rem;
          background-color: var(--glass-bg, rgba(11,12,16,0.7));
          backdrop-filter: var(--glass-blur, blur(16px));
          border-bottom: var(--glass-border, 1px solid rgba(255,255,255,0.05));
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .logo {
          font-size: 2.2rem;
          font-weight: 700;
          letter-spacing: -0.05em;
          background: linear-gradient(135deg, #fff 0%, #888 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }
        .nav-links {
          display: flex;
          gap: 3rem;
        }
        .nav-links a {
          font-weight: 400;
          font-size: 0.95rem;
          color: var(--color-text-light, #8e95ab);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: all 0.3s ease;
        }
        .nav-links a:hover {
          color: #fff;
          transform: translateY(-2px);
        }
        .cart-btn {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          padding: 0.6rem 1.5rem;
          border-radius: 50px;
          cursor: pointer;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
          font-family: 'Outfit', sans-serif;
        }
        .cart-btn:hover {
          background: rgba(255,255,255,0.15);
          transform: translateY(-2px);
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .navbar { padding: 1rem 1.5rem; }
        }
      </style>
      <nav class="navbar">
        <a href="/" class="logo">Sp.</a>
        <div class="nav-links">
          <a href="/shop.html">Shop</a>
          <a href="/about.html">About</a>
          <a href="/blog.html">Blog</a>
          <a href="/contact.html">Contact</a>
        </div>
        <button class="cart-btn">
          <span>Cart</span>
          <span class="cart-count">0</span>
        </button>
      </nav>
    `;
  }
}
customElements.define('app-header', AppHeader);
