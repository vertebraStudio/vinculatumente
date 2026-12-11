// Logo e «Inicio» estando ya en la home: Next no navega (es la misma ruta),
// así que subimos al principio a mano. En cualquier otra página no hace nada
// y el enlace navega a la home como siempre.
export function irAlInicioSiEstasEnLaHome(e, pathname) {
  if (pathname !== '/') return;
  e.preventDefault();
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducir ? 'instant' : 'smooth' });
  if (window.location.hash) history.replaceState(null, '', '/');
}
