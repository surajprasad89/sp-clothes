const style = document.createElement('style');
style.textContent = `
  .blog-card {
    background: var(--color-surface);
    border-radius: var(--radius-md);
    overflow: hidden;
    transition: transform var(--transition-normal);
  }
  .blog-card:hover {
    transform: translateY(-5px);
  }
  .blog-image {
    aspect-ratio: 16/9;
    overflow: hidden;
  }
  .blog-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }
  .blog-card:hover .blog-image img {
    transform: scale(1.05);
  }
  .blog-info {
    padding: 1.5rem;
  }
  .blog-date {
    font-size: 0.8rem;
    color: var(--color-text-light);
    margin-bottom: 0.5rem;
  }
  .blog-title {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
  }
  .blog-excerpt {
    color: var(--color-text-light);
    font-size: 0.95rem;
  }
`;
document.head.appendChild(style);

export function createBlogCard(post) {
  return `
    <article class="blog-card fade-up">
      <div class="blog-image">
        <img src="${post.image}" loading="lazy" alt="${post.title}" />
      </div>
      <div class="blog-info">
        <p class="blog-date">${post.date}</p>
        <h3 class="blog-title">${post.title}</h3>
        <p class="blog-excerpt">${post.excerpt}</p>
        <a href="#" class="btn btn-outline mt-s">Read More</a>
      </div>
    </article>
  `;
}
