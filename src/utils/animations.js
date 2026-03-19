let observer;

export function initAnimations() {
  if (!observer) {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, observerOptions);
  }

  const animatedElements = document.querySelectorAll(
    '.fade-up:not(.is-observed), .fade-down:not(.is-observed), .fade-left:not(.is-observed), .fade-right:not(.is-observed), .fade-in:not(.is-observed), .slide-up:not(.is-observed), .slide-left:not(.is-observed), .slide-right:not(.is-observed)'
  );

  animatedElements.forEach(el => {
    observer.observe(el);
    el.classList.add('is-observed');
  });
}
