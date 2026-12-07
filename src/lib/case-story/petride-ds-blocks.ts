// Categorías del sistema de diseño. Llegan abiertas desde el servidor; según
// el ancho se pliegan como desplegables o quedan fijas

function blocksOf(root: HTMLElement) {
  return Array.from(
    root.querySelectorAll<HTMLDetailsElement>('.pet-ds__block')
  );
}

function setExpanded(block: HTMLDetailsElement, isExpanded: boolean) {
  block.open = isExpanded;
  block.dataset.expanded = String(isExpanded);
}

// Celular: solo la primera llega abierta; las demás se abren y se cierran
// por su cuenta, sin cerrar las que ya están abiertas
export function collapseDesignSystem(root: HTMLElement) {
  const blocks = blocksOf(root);
  // Los encabezados y las hojas de los desplegables ya están a la vista: no
  // esperan al scroll para aparecer. El único movimiento es el del panel
  const sheets = Array.from(
    root.querySelectorAll(
      '.pet-ds__summary[data-pet-rise], .pet-ds__panel [data-pet-rise]'
    )
  );
  sheets.forEach(sheet => sheet.removeAttribute('data-pet-rise'));

  // Cubre el desplegable nativo, cuando no hay animación
  const handleToggle = (event: Event) => {
    const block = event.currentTarget as HTMLDetailsElement;
    block.dataset.expanded = String(block.open);
  };

  blocks.forEach((block, index) => {
    setExpanded(block, index === 0);
    block.addEventListener('toggle', handleToggle);
  });

  return () => {
    blocks.forEach(block => {
      block.removeEventListener('toggle', handleToggle);
      setExpanded(block, true);
    });
    sheets.forEach(sheet => sheet.setAttribute('data-pet-rise', 'true'));
  };
}

// Pantallas grandes: todo a la vista, los encabezados no son botones
export function pinDesignSystem(root: HTMLElement) {
  const summaries = blocksOf(root).map(block => {
    setExpanded(block, true);
    return block.querySelector<HTMLElement>('summary');
  });
  const handleClick = (event: Event) => event.preventDefault();
  summaries.forEach(summary => {
    summary?.setAttribute('tabindex', '-1');
    summary?.addEventListener('click', handleClick);
  });

  return () => {
    summaries.forEach(summary => {
      summary?.removeAttribute('tabindex');
      summary?.removeEventListener('click', handleClick);
    });
  };
}
