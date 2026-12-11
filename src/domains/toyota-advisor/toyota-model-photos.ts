import type { ToyotaModelId } from './types/toyota-advisor.types';

// Foto de cada modelo: misma toma, de día y con paisaje de fondo (los
// prompts están en .claude/knowledge/toyota/prompts-imagenes-modelos.md)
export const TOYOTA_MODEL_PHOTOS: Record<ToyotaModelId, string> = {
  yaris: '/toyota/modelos/yaris-hb.webp',
  corollaCross: '/toyota/modelos/corolla-cross.webp',
  hilux: '/toyota/modelos/hilux.webp',
  rav4: '/toyota/modelos/rav4.webp',
  fortuner: '/toyota/modelos/fortuner.webp'
};

// Foto de perfil en estudio oscuro, para el radar con el blanco fijado. Los
// modelos que aún no la tienen siguen con el lugar de la imagen
export const TOYOTA_RADAR_PHOTOS: Partial<Record<ToyotaModelId, string>> = {
  corollaCross: '/toyota/radar/corolla-cross-foto.webp'
};

// La misma toma de perfil, cuadrada, para el detalle del vehículo (los puntos
// se ubican sobre ella)
export const TOYOTA_SIDE_PHOTOS: Partial<Record<ToyotaModelId, string>> = {
  corollaCross: '/toyota/radar/corolla-cross-perfil.webp'
};

// Fotos del home
export const TOYOTA_HOME_PHOTOS = {
  cover: '/toyota/home/portada.webp',
  banner: '/toyota/home/cierre.webp'
};
