// Contador de carrito simple, persistido en localStorage.
// Botones: [data-add-to-cart]  ·  Indicador: [data-cart-count] dentro de [data-cart-button]
// Aviso para lectores de pantalla: [data-cart-status]

const STORAGE_KEY = 'gabriels-cart-count';
const ADDED_MS = 1600;
const EASE_OUT = 'cubic-bezier(0.25, 1, 0.5, 1)';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function readCount(): number {
  const n = Number(localStorage.getItem(STORAGE_KEY));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function render(count: number) {
  document.querySelectorAll<HTMLElement>('[data-cart-button]').forEach((btn) => {
    const label = count === 1 ? '1 producto' : `${count} productos`;
    btn.setAttribute('aria-label', `Carrito, ${label}`);
    const badge = btn.querySelector<HTMLElement>('[data-cart-count]');
    if (badge) {
      badge.textContent = String(count);
      badge.hidden = count === 0;
    }
  });
}

/** El botón muestra "Agregado" un momento; otro click reinicia la espera. */
const addedTimers = new WeakMap<HTMLElement, number>();
function confirmAdded(trigger: HTMLElement) {
  clearTimeout(addedTimers.get(trigger));
  trigger.dataset.added = '';
  addedTimers.set(
    trigger,
    window.setTimeout(() => delete trigger.dataset.added, ADDED_MS),
  );
}

/** El borde del carrito se enciende; con el primer producto, además se abre lugar para el contador. */
function lightCart(isFirst: boolean) {
  document.querySelectorAll<HTMLElement>('[data-cart-button]').forEach((btn) => {
    const lit = { borderColor: 'var(--color-caramel)' };
    btn.animate([lit, { ...lit, offset: 0.5 }, {}], { duration: 1000, easing: 'ease-out' });

    const badge = btn.querySelector<HTMLElement>('[data-cart-count]');
    if (!badge || !isFirst) return;
    // -28px = ancho del contador (20) + gap (8): arranca detrás de la bolsa, sin ocupar lugar.
    const frames: Keyframe[] = reducedMotion.matches
      ? [{ opacity: 0 }, {}]
      : [{ opacity: 0, marginLeft: '-28px' }, { opacity: 0, offset: 0.6 }, {}];
    badge.animate(frames, { duration: 300, easing: EASE_OUT });
  });
}

let count = readCount();
render(count);

document.addEventListener('click', (event) => {
  const trigger = (event.target as HTMLElement).closest<HTMLElement>('[data-add-to-cart]');
  if (!trigger) return;
  count += 1;
  localStorage.setItem(STORAGE_KEY, String(count));
  render(count);
  confirmAdded(trigger);
  lightCart(count === 1);
  const status = document.querySelector('[data-cart-status]');
  if (status) status.textContent = `Agregado. Productos en el carrito: ${count}`;
});
