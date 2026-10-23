(function () {
  const navigation = window.CourseNavigation;
  const slides = Array.from(document.querySelectorAll('.slide'));
  if (!navigation || !slides.length) return;

  const ids = slides.map((slide) => slide.id);
  const counter = document.querySelector('#slide-counter');
  const progress = document.querySelector('#progress-bar');
  const readAll = document.querySelector('#read-all');
  const moduleMenu = document.querySelector('.module-menu');
  let readingAll = false;
  let state = navigation.createNavigationState(ids, navigation.resolveSlideHash(window.location.hash, ids) ?? 0);

  document.documentElement.classList.add('js');

  function render({ updateHash = false, focus = false } = {}) {
    const visibleSlides = navigation.getSlideVisibility(state, ids, readingAll);
    slides.forEach((slide, index) => {
      const visible = visibleSlides[index];
      slide.classList.toggle('is-active', index === state.index);
      slide.setAttribute('aria-hidden', String(!visible));
      slide.querySelector('h2').tabIndex = -1;
    });
    counter.textContent = readingAll ? `Lectura completa · ${state.total} diapositivas` : `Diapositiva ${state.counter}`;
    progress.style.width = `${state.progress}%`;
    if (updateHash) history.pushState(null, '', `#${state.currentId}`);
    if (focus) {
      document.querySelector('.slide.is-active h2')?.focus({ preventScroll: true });
      document.querySelector('.slide.is-active')?.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function setReadAll(enabled) {
    readingAll = enabled;
    document.documentElement.classList.toggle('read-all', enabled);
    readAll.setAttribute('aria-pressed', String(enabled));
    readAll.textContent = enabled ? 'Modo diapositivas' : 'Leer todo';
    render();
  }

  function move(instruction, options) {
    const next = navigation.navigate(state, instruction, ids);
    const changed = next !== state;
    if (changed) state = next;
    if (changed || options?.focus) render(options);
  }

  document.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action) {
      move(action, { updateHash: true, focus: true });
      return;
    }
    const moduleLink = event.target.closest('.module-index a[href^="#"]');
    if (moduleLink) {
      const index = navigation.resolveSlideHash(moduleLink.hash, ids);
      if (index !== null) {
        event.preventDefault();
        setReadAll(false);
        move({ index }, { updateHash: true, focus: true });
        moduleMenu.open = false;
      }
    }
  });

  readAll.addEventListener('click', () => setReadAll(!readingAll));

  window.addEventListener('hashchange', () => {
    const index = navigation.resolveSlideHash(window.location.hash, ids);
    if (index !== null) move({ index }, { focus: true });
  });

  document.addEventListener('keydown', (event) => {
    const interactive = event.target.closest('input, textarea, select, button, a, summary, [contenteditable="true"]');
    if (interactive || event.altKey || event.ctrlKey || event.metaKey || readingAll) return;
    const keys = { ArrowRight: 'next', ArrowLeft: 'previous', Home: 'home', End: 'end' };
    if (keys[event.key]) {
      event.preventDefault();
      move(keys[event.key], { updateHash: true, focus: true });
    }
  });

  render();
}());
