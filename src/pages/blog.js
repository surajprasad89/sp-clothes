import { blogPosts } from '../components/CMS.js';
import { createBlogCard } from '../components/BlogCard.js';

document.addEventListener('DOMContentLoaded', () => {
  const blogContainer = document.getElementById('blog-posts');
  if (blogContainer) {
    blogContainer.innerHTML = blogPosts.map(createBlogCard).join('');
    import('../utils/animations.js').then(module => module.initAnimations());
  }
});
