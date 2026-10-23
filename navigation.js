(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CourseNavigation = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function resolveSlideHash(hash, slideIds) {
    if (typeof hash !== 'string' || !Array.isArray(slideIds)) return null;
    const id = hash.replace(/^#/, '');
    const index = slideIds.indexOf(id);
    return index === -1 ? null : index;
  }

  function createNavigationState(slideIds, index) {
    const total = Array.isArray(slideIds) ? slideIds.length : 0;
    const safeIndex = Number.isInteger(index) && index >= 0 && index < total ? index : 0;
    return {
      index: safeIndex,
      total,
      currentId: total ? slideIds[safeIndex] : null,
      counter: total ? `${safeIndex + 1} / ${total}` : '0 / 0',
      progress: total > 1 ? Math.round((safeIndex / (total - 1)) * 100) : 0,
    };
  }

  function getSlideVisibility(state, slideIds, readAll) {
    if (!state || !Array.isArray(slideIds)) return [];
    return slideIds.map((_, index) => Boolean(readAll || index === state.index));
  }

  function navigate(state, instruction, slideIds) {
    if (!state || !Array.isArray(slideIds) || state.total !== slideIds.length) return state;
    let target = null;
    if (instruction === 'next') target = state.index + 1;
    if (instruction === 'previous') target = state.index - 1;
    if (instruction === 'home') target = 0;
    if (instruction === 'end') target = slideIds.length - 1;
    if (instruction && typeof instruction === 'object' && Number.isInteger(instruction.index)) target = instruction.index;
    if (!Number.isInteger(target) || target < 0 || target >= slideIds.length || target === state.index) return state;
    return createNavigationState(slideIds, target);
  }

  return { createNavigationState, getSlideVisibility, navigate, resolveSlideHash };
}));
