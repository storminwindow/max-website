// Headings and text drift into place as you scroll down to them.
// People who ask their device for less movement see everything straight away.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!calm && 'IntersectionObserver' in window) {
  const headings = 'main h2, main h3, main dt';
  const text = 'main .lead, main .promise p, main dd, main .links, main .stages img, main .walk img, main .stages p, main .questions details, main .sample .shots, main .sample .tag, main .sample .about-it, main .sample .go, main .prices li, main .care, main .ask .buttons';

  const watcher = new IntersectionObserver((entries) => {
    let order = 0;
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      // Things that show up together come in one after another.
      entry.target.style.transitionDelay = Math.min(order++ * 60, 360) + 'ms';
      entry.target.classList.add('here');
      watcher.unobserve(entry.target);
    });
    // Scrolled really fast? Show anything that got skipped on the way past.
    document.querySelectorAll('.drift:not(.here)').forEach((item) => {
      if (item.getBoundingClientRect().bottom < 0) {
        item.classList.add('here');
        watcher.unobserve(item);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll(headings + ', ' + text).forEach((item) => {
    // Leave alone anything already on screen, inside the form, or inside something that drifts itself.
    if (item.getBoundingClientRect().top < innerHeight || item.closest('form')) return;
    if (item.parentElement.closest('.drift')) return;
    item.classList.add('drift');
    if (item.matches(headings)) item.classList.add('from-left');
    watcher.observe(item);
  });
}
