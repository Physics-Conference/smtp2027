const topLink = document.querySelector('.back-to-top');
const hero = document.querySelector('.hero');

if (topLink && hero && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    topLink.classList.toggle('is-floating', entry.boundingClientRect.bottom <= 0);
  });
  observer.observe(hero);
}
