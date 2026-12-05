import { observeReveal } from '../reveal';

export function createScrollReveals(scope) {
  const records = new Map();
  const ambient = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => { target.dataset.inView = String(isIntersecting); });
  });
  const selector = '[data-reveal], [data-ambient]';
  const register = element => {
    if (records.has(element)) return;
    if (element.hasAttribute('data-ambient')) {
      ambient.observe(element);
      records.set(element, () => ambient.unobserve(element));
    } else if (!element.closest('[data-scroll-reveal]') && !element.parentElement.closest('[data-reveal]')) {
      records.set(element, observeReveal(element));
    }
  };
  const visit = (node, callback) => {
    if (node.nodeType !== 1) return;
    if (node.matches(selector)) callback(node);
    node.querySelectorAll(selector).forEach(callback);
  };
  const remove = element => { records.get(element)?.(); records.delete(element); };
  const mutations = new MutationObserver(changes => {
    for (const change of changes) {
      for (const node of change.removedNodes) if (!scope.contains(node)) visit(node, remove);
      for (const node of change.addedNodes) if (scope.contains(node)) visit(node, register);
    }
  });
  mutations.observe(scope, { childList: true, subtree: true });
  visit(scope, register);
  return { revert() { mutations.disconnect(); ambient.disconnect(); records.forEach(cleanup => cleanup()); records.clear(); } };
}
