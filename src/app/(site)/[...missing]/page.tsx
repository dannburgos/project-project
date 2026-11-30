import { notFound } from 'next/navigation';

// Cualquier dirección que no existe en el sitio cae aquí y muestra la página
// 404 del sitio (con su header y su estilo), no la de Next.js
export default function MissingPage() {
  notFound();
}
