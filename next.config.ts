import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Sin el indicador "N" de desarrollo: se colaba dentro de los prototipos
  devIndicators: false,
  // Calidades que las imágenes pueden pedir: la de las fotos del caso es alta
  images: { qualities: [75, 92] },
  // Ya no hay Home: quien entra al portafolio llega directo a Work. Es
  // temporal (307) para que el navegador no lo guarde si se vuelve a cambiar
  async redirects() {
    return [{ source: '/', destination: '/work', permanent: false }];
  }
};

export default nextConfig;
