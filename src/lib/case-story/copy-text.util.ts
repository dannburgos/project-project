// Copia un texto al portapapeles y dice si lo logró. El portapapeles moderno
// no existe sin conexión segura (por ejemplo, al abrir el sitio desde el
// celular por la IP del computador) y algunos navegadores lo niegan: ahí se
// copia seleccionando un campo oculto
export async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return copyWithSelection(value);
  }
}

function copyWithSelection(value: string) {
  const field = document.createElement('textarea');
  field.value = value;
  // Sin teclado en pantalla ni saltos de scroll al seleccionarlo
  field.readOnly = true;
  field.className = 'sr-only';
  document.body.append(field);
  field.focus({ preventScroll: true });
  field.select();
  field.setSelectionRange(0, value.length);
  const isCopied = document.execCommand('copy');
  field.remove();
  return isCopied;
}
