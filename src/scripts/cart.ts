// Contador de carrito simple, persistido en localStorage.
// Botones: [data-add-to-cart]  ·  Indicador: [data-cart-count] dentro de [data-cart-button]

const STORAGE_KEY = 'gabriels-cart-count';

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

let count = readCount();
render(count);

document.addEventListener('click', (event) => {
  const trigger = (event.target as HTMLElement).closest('[data-add-to-cart]');
  if (!trigger) return;
  count += 1;
  localStorage.setItem(STORAGE_KEY, String(count));
  render(count);
});
