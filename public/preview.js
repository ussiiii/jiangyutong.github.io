const projectLinks = document.querySelectorAll('[data-project]');
const projectCovers = document.querySelectorAll('[data-cover]');

function showProject(project) {
  for (const link of projectLinks) {
    link.toggleAttribute('data-active', link.dataset.project === project);
  }
  for (const cover of projectCovers) {
    cover.toggleAttribute('data-active', cover.dataset.cover === project);
  }
}

for (const link of projectLinks) {
  link.addEventListener('pointerenter', () => showProject(link.dataset.project));
  link.addEventListener('focus', () => showProject(link.dataset.project));
}

document.documentElement.classList.add('preview-ready');
