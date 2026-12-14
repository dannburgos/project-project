import { toyotaAdvisorMessages as copy } from '../../messages';
import { LOADER_CARS } from '../../toyota-loader.util';
import { TaLoaderCar } from '../atoms/ta-loader-car';

// El loader: un carro en líneas rueda, da un salto leve, se desarma en el aire
// y sus piezas arman el siguiente antes de caer
type TaLoaderStageProps = {
  // Texto alternativo cuando no está cargando nada
  label?: string;
};

export function TaLoaderStage({
  label = copy.searching.loader
}: TaLoaderStageProps) {
  return (
    <div className="ta-loader" role="img" aria-label={label}>
      <svg
        viewBox="0 0 800 340"
        className="ta-loader__scene"
        aria-hidden="true"
      >
        <g className="ta-loader__jump">
          {/* Dibujados hacia la izquierda; aquí se voltean: van a la derecha */}
          <g transform="translate(800 0) scale(-1 1)">
            {LOADER_CARS.map((car, index) => (
              <TaLoaderCar key={index} car={car} turn={index} />
            ))}
          </g>
        </g>
        <path d="M 70 304 H 730" className="ta-loader__road" />
        <path
          d="M 230 324 H 590"
          className="ta-loader__road ta-loader__road--near"
        />
        <path d="M -22 304 Q 0 286 22 304" className="ta-loader__bump" />
      </svg>
    </div>
  );
}
