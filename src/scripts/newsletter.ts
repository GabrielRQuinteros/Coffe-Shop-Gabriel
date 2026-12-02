// Maneja el formulario del newsletter sin recargar la página.
// Formulario: [data-newsletter]  ·  Mensaje: [data-newsletter-status]

document.querySelectorAll<HTMLFormElement>('[data-newsletter]').forEach((form) => {
  const status = form.parentElement?.querySelector<HTMLElement>('[data-newsletter-status]');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    // TODO: conectar con el proveedor de newsletter.
    form.reset();
    if (status) status.textContent = '¡Listo! Te mandamos tu código del 10% por email.';
  });
});
