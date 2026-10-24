// Optional navigation enhancement. All content and links work without JavaScript.
(() => {
  const links = [...document.querySelectorAll('.desktop-nav a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (!visible.length) return;
    for (const link of links) {
      if (link.getAttribute('href') === `#${visible[0].target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }, { rootMargin: '-12% 0px -45% 0px', threshold: [0, .1, .3] });
  sections.forEach(section => observer.observe(section));
})();
