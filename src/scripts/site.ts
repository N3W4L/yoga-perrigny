/** Commun à toutes les pages : fond de l'en-tête, menu mobile, rubrique active à plat. */
const header = document.querySelector<HTMLElement>('[data-header]');
const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');

menu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.open = false;
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu?.open) return;
  menu.open = false;
  menu.querySelector('summary')?.focus();
});

/* L'en-tête prend la lumière de la section qu'il survole ; la rubrique active
   s'allume dans le menu. Le trajet 3D fait la même chose lui-même (trajet.ts). */
const planes = [...document.querySelectorAll<HTMLElement>('.plane')];
if (header && planes.length > 0 && !document.documentElement.classList.contains('journey-3d')) {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  const observer = new IntersectionObserver(
    (entries) => {
      const plane = entries.find((entry) => entry.isIntersecting)?.target as HTMLElement | undefined;
      if (!plane || document.documentElement.classList.contains('journey-3d')) return;
      header.classList.toggle('tone-night', plane.classList.contains('tone-night'));
      const id = plane.dataset.nav || plane.id;
      links.forEach((link) => {
        const on = link.hash === `#${id}`;
        link.classList.toggle('is-active', on);
        if (on) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    },
    // Une ligne, juste sous l'en-tête.
    { rootMargin: '-72px 0px -100% 0px'.replace('-100%', `-${Math.max(0, window.innerHeight - 73)}px`) },
  );
  planes.forEach((plane) => observer.observe(plane));
}
