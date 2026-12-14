import { toyotaAdvisorMessages as copy } from '../../messages';

// Pie del sitio: la marca y la nota de que es un concepto de portafolio
export function TaSiteFooter() {
  return (
    <footer className="ta-foot">
      <b className="ta-foot__wordmark">{copy.site.wordmark}</b>
      <span>{copy.site.legal}</span>
    </footer>
  );
}
