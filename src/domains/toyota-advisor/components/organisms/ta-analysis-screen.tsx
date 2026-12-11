'use client';

import { useLoaderAdvance } from '../../hooks/use-loader-advance';
import { toyotaAdvisorMessages as copy } from '../../messages';
import { getFrameId } from '../molecules/ta-board-frame';
import { TaLoaderStage } from '../molecules/ta-loader-stage';
import { TaRadar } from '../molecules/ta-radar';
import { TaSiteHeader } from '../molecules/ta-site-header';

// 4 carros de 1,5 s cada uno: igual que la animación en ta-loader.css
const LOADER_MS = 6000;

// El loader entre el perfil y el resultado: ocupa toda la tarjeta, con la
// animación arriba y una sola frase abajo
export function TaAnalysisScreen() {
  const run = useLoaderAdvance(getFrameId('09'), getFrameId('10'), LOADER_MS);

  return (
    <div className="ta-screen">
      <TaSiteHeader />
      <section className="ta-msec">
        <div className="ta-panel ta-panel--loader">
          <TaRadar
            key={run}
            mode="lock"
            stage={<TaLoaderStage />}
            text={copy.searching.phrase}
            className="ta-radar--loader"
          />
        </div>
      </section>
    </div>
  );
}
