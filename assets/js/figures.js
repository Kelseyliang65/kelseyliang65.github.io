// Leave the original image links usable in older browsers and without JavaScript.
const viewer = document.getElementById('figure-viewer');

if (viewer && typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  const original = viewer.querySelector('.original');

  for (const figure of document.querySelectorAll('.figure')) {
    figure.setAttribute('aria-haspopup', 'dialog');
    figure.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      image.src = original.href = figure.href;
      image.alt = figure.querySelector('img').alt;
      viewer.showModal();
    });
  }

  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
