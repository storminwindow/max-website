// This file plays the "people connecting" picture when you scroll to it.
// Without it (or if someone asks for less movement) the finished picture just shows.

const picture = document.querySelector('.connect');
const replay = document.getElementById('replay');
const lessMovement = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (picture && !lessMovement) {
  picture.classList.add('waiting'); // hide the people until we get there
  replay.hidden = false;

  // Watch for the picture coming on screen, then play it once.
  const watcher = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      picture.classList.add('playing');
      watcher.disconnect();
    }
  }, { threshold: 0.35 });
  watcher.observe(picture);

  replay.addEventListener('click', () => {
    picture.classList.remove('playing');
    picture.getBoundingClientRect(); // makes the browser notice the change, so it starts again
    picture.classList.add('playing');
  });
}
