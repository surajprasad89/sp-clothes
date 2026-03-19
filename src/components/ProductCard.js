const style = document.createElement('style');
style.textContent = `
  .product-card {
    background: rgba(255,255,255,0.02);
    border: 1px solid rgba(255,255,255,0.05);
    border-radius: var(--radius-lg, 24px);
    overflow: hidden;
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    backdrop-filter: blur(10px);
  }
  .product-card:hover {
    transform: translateY(-8px);
    border-color: rgba(255,255,255,0.15);
    box-shadow: 0 20px 40px rgba(0,0,0,0.5);
  }
  .product-image {
    position: relative;
    aspect-ratio: 3/4;
    overflow: hidden;
    background: #ffffff;
  }
  .product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .product-card:hover .product-image img {
    transform: scale(1.08);
  }
  .product-badge {
    position: absolute;
    top: 1.2rem;
    left: 1.2rem;
    background: #fff;
    color: #000;
    padding: 0.4rem 1rem;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    border-radius: 50px;
    z-index: 2;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  }
  .product-overlay {
    position: absolute;
    bottom: -90px;
    left: 0;
    right: 0;
    padding: 1.5rem;
    background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
    transition: bottom 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 2;
  }
  .product-card:hover .product-overlay {
    bottom: 0;
  }
  .add-to-cart-btn {
    background: rgba(255,255,255,0.1);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.2);
    color: #fff;
    padding: 1rem;
    width: 100%;
    border-radius: 50px;
    font-weight: 500;
    font-family: 'Outfit', sans-serif;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  .add-to-cart-btn:hover {
    background: #fff;
    color: #000;
  }
  .product-info {
    padding: 1.5rem 1.5rem 2rem;
  }
  .product-title {
    font-size: 1.2rem;
    font-weight: 400;
    color: #fff;
    margin-bottom: 0.4rem;
    letter-spacing: 0.02em;
  }
  .product-price {
    color: #8e95ab;
    font-weight: 300;
    font-size: 1.1rem;
  }
`;
document.head.appendChild(style);

export function createProductCard(product) {
  return `
    <article class="product-card fade-up">
      <div class="product-image">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <img src="${product.image}" loading="lazy" alt="${product.name}" />
        <div class="product-overlay">
          <button class="add-to-cart-btn" data-id="${product.id}">+ Add to Cart</button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
      </div>
    </article>
  `;
}
