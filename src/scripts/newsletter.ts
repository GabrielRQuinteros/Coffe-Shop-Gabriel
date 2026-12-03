// Maneja el formulario del newsletter sin recargar la página.
// Formulario: [data-newsletter]  ·  Mensaje: [data-newsletter-status]

document.querySelectorAll<HTMLFormElement>('[data-newsletter]').forEach((form) => {
  const status = form.parentElement?.querySelector<HTMLElement>('[data-newsletter-status]');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    // TODO: conectar con el proveedor de newsletter.
    form.reset();
    if (!status) return;
    status.textContent = '¡Listo! Te mandamos tu código del 10% por email.';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    status.animate(
      reduced ? { opacity: [0, 1] } : { clipPath: ['inset(0 100% 0 0)', 'inset(0)'] },
      { duration: reduced ? 150 : 400, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' },
    );
  });
});
