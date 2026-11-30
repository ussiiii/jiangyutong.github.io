const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motion.matches) entry.target.classList.add('is-entering');
    }
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.section-heading, .wide-image img, .visual-pair img, .split-feature img'
  ).forEach((element) => observer.observe(element));
}

const gallery = document.querySelector('#scenario-gallery');
const controls = document.querySelector('.scenario-controls');
const [previous, next] = controls.querySelectorAll('button');

gallery.classList.add('is-gallery');
gallery.tabIndex = 0;
controls.hidden = false;

function updateControls() {
  const end = gallery.scrollWidth - gallery.clientWidth;
  previous.setAttribute('aria-disabled', String(gallery.scrollLeft <= 2));
  next.setAttribute('aria-disabled', String(gallery.scrollLeft >= end - 2));
}

function scrollToScene(direction) {
  const first = gallery.children[0].getBoundingClientRect();
  const second = gallery.children[1].getBoundingClientRect();
  const step = second.left - first.left;
  const scene = Math.round(gallery.scrollLeft / step) + direction;
  gallery.scrollTo({ left: scene * step, behavior: motion.matches ? 'smooth' : 'auto' });
}

controls.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button && button.getAttribute('aria-disabled') !== 'true') {
    scrollToScene(Number(button.dataset.direction));
  }
});
gallery.addEventListener('scroll', updateControls, { passive: true });
window.addEventListener('resize', updateControls);
updateControls();

let drag;
gallery.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'mouse' || event.button !== 0 || event.offsetY >= gallery.clientHeight) return;
  drag = { pointer: event.pointerId, x: event.clientX, start: gallery.scrollLeft };
  gallery.setPointerCapture(event.pointerId);
});
gallery.addEventListener('dragstart', (event) => event.preventDefault());
gallery.addEventListener('pointermove', (event) => {
  if (drag?.pointer !== event.pointerId) return;
  const distance = event.clientX - drag.x;
  if (Math.abs(distance) > 5) gallery.classList.add('is-dragging');
  if (gallery.classList.contains('is-dragging')) gallery.scrollLeft = drag.start - distance;
});
gallery.addEventListener('lostpointercapture', () => {
  drag = undefined;
  gallery.classList.remove('is-dragging');
});
