import { AboutBanner } from '@/components/organisms/about-banner';
import { AboutEducation } from '@/components/organisms/about-education';
import { AboutHello } from '@/components/organisms/about-hello';
import { AboutProcess } from '@/components/organisms/about-process';
import { AboutServices } from '@/components/organisms/about-services';
import { AboutTools } from '@/components/organisms/about-tools';
import { ClosingContact } from '@/components/organisms/closing-contact';
import { PageCurtain } from '@/components/organisms/page-curtain';

// About, sin repetir ideas: 1 Portada «About Me» con sus notas (al hacer
// zoom deja ver «Quién soy») · 2 Hola, soy Daniela: foto y datos · 3 Lo que
// hago · 4 Cómo trabajo, en cuatro pasos · 5 Herramientas · 6 Formación ·
// 7 Cierre de contacto. Estilo claro y editorial, con el naranja de marca.
export default function AboutPage() {
  return (
    <div className="about-page">
      <PageCurtain variant="flush">
        <AboutBanner />
        <div className="about-sheet">
          <AboutHello />
          <AboutServices />
          <AboutProcess />
          <AboutTools />
          <AboutEducation />
        </div>
      </PageCurtain>

      <ClosingContact />
    </div>
  );
}
