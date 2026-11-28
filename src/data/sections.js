export const sections = [
  { id: 'inicio', label: 'Início' },
  { id: 'conheca', label: 'Conheça' },
  { id: 'lugares', label: 'Lugares' },
  { id: 'historia', label: 'História' },
  { id: 'curiosidades', label: 'Curiosidades' },
  { id: 'cultura', label: 'Cultura' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'comparacao', label: 'Comparação' },
];

export const sectionIds = sections.map((s) => s.id);

/** Rolagem suave até uma seção, respeitando prefers-reduced-motion e o cabeçalho fixo. */
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const offset = id === 'inicio' ? 0 : 72;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  if (id !== 'inicio') {
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}
