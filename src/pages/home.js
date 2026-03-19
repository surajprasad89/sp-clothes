import { products } from '../components/CMS.js';
import { createProductCard } from '../components/ProductCard.js';

document.addEventListener('DOMContentLoaded', () => {
  const featuredContainer = document.getElementById('featured-products');
  if (featuredContainer) {
    const featured = products.slice(0, 4);
    featuredContainer.innerHTML = featured.map(createProductCard).join('');
    import('../utils/animations.js').then(module => module.initAnimations());
  }
});
