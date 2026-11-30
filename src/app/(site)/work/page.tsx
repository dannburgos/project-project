import { WorkCanvas } from '@/components/organisms/work-canvas';

// Work como un archivo de diseño: cada caso es un frame que se «genera» con
// un prompt (Figma + IA) antes de abrirse
export default function WorkPage() {
  return (
    <div className="work-page">
      <WorkCanvas />
    </div>
  );
}
