import { products } from '../components/CMS.js';
import { createProductCard } from '../components/ProductCard.js';

document.addEventListener('DOMContentLoaded', () => {
  const productsContainer = document.getElementById('shop-products');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function renderProducts(category = 'all') {
    let filtered = products;
    if (category !== 'all') {
      filtered = products.filter(p => p.category === category);
    }
    productsContainer.innerHTML = filtered.map(createProductCard).join('');
    
    // Call initAnimations to observe newly added cards
    import('../utils/animations.js').then(module => {
      module.initAnimations();
    });
  }

  // Initial render based on URL parameter
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || 'all';
  renderProducts(initialCategory);

  // Set active button state and handle clicks
  filterBtns.forEach(btn => {
    if (btn.dataset.filter === initialCategory) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }

    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderProducts(e.target.dataset.filter);
    });
  });
});
