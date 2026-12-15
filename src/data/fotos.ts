/**
 * Fotos del sitio.
 *
 * Todo el contenido se edita desde el panel (Pages CMS, ver .pages.yml), que guarda los
 * archivos de src/data/contenido/ y src/data/galeria.json. Cada foto es un archivo de
 * src/assets/fotos; si una no aparece, se usa la de siempre (el respaldo) para no romper la página.
 *
 * Fotos de título (fondo de cada sección): `horizonte` es la altura de la línea del agua en la
 * foto, de 0 (arriba) a 1 (abajo); `foco` es el punto horizontal que se conserva cuando el
 * celular recorta los lados (0 a 1).
 */
import type { ImageMetadata } from 'astro';
import portada from './contenido/portada.json';
import casaJson from './contenido/casa.json';
import incluyeJson from './contenido/incluye.json';
import aguaJson from './contenido/agua.json';
import reservaJson from './contenido/reserva.json';
import contactoJson from './contenido/contacto.json';
import datosGaleria from './galeria.json';
import precios from './precios.json';

const archivos = import.meta.glob<ImageMetadata>(
  '../assets/fotos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
);
const porNombre = new Map(
  Object.entries(archivos).map(([ruta, img]) => [ruta.split('/').pop()!.toLowerCase(), img]),
);

/** el panel guarda la ruta completa; acá alcanza con el nombre del archivo */
const nombreDe = (ruta: unknown) => decodeURIComponent(String(ruta ?? '').split('/').pop() ?? '').toLowerCase();

/** la foto elegida en el panel o, si no existe, la de siempre */
export function foto(ruta: unknown, respaldo: string): ImageMetadata {
  const elegida = porNombre.get(nombreDe(ruta));
  if (elegida) return elegida;
  if (ruta) console.warn(`[fotos] no se encontró "${ruta}" en src/assets/fotos; se usa ${respaldo}.`);
  const img = porNombre.get(respaldo.toLowerCase());
  if (!img) throw new Error(`[fotos] falta la foto de respaldo ${respaldo}`);
  return img;
}

const entre0y1 = (n: unknown, def: number) => (typeof n === 'number' && n >= 0 && n <= 1 ? n : def);
const texto = (t: unknown, def: string) => String(t ?? '').trim() || def;

export interface FotoTitulo {
  src: ImageMetadata;
  alt: string;
  /** altura de la línea del agua en la foto (0 arriba, 1 abajo) */
  horizonte: number;
  /** punto horizontal que se conserva al recortar (0 a 1) */
  foco: number;
  /** altura de la escena (0 a 1) donde se quiere ver la línea del agua. Por defecto 0.58 (0.6 en la portada) */
  meta?: number;
  /** solo portada: imagen en public/ que marca el agua (blanco) y la casa (negro) para el agua viva */
  mascara?: string;
}

interface Fondo {
  foto?: string;
  descripcion?: string;
  horizonte?: number;
  foco?: number;
}

function fondo(f: Fondo | undefined, respaldo: string, horizonte: number, foco: number): FotoTitulo {
  return {
    src: foto(f?.foto, respaldo),
    alt: texto(f?.descripcion, 'Boat House Guatapé, sobre el embalse.'),
    horizonte: entre0y1(f?.horizonte, horizonte),
    foco: entre0y1(f?.foco, foco),
  };
}

const PORTADA = 'portada-casa-atardecer.jpg';
const fotoPortada = fondo(portada.fondo, PORTADA, 0.575, 0.58);

export const titulos = {
  portada: {
    ...fotoPortada,
    // la máscara del agua viva está dibujada para esta foto: con otra foto no se usa
    // (sin máscara, todo lo que está debajo del horizonte se mueve como agua)
    mascara: nombreDe(portada.fondo?.foto || PORTADA) === PORTADA ? 'agua/portada.png' : undefined,
  },
  incluye: fondo(incluyeJson.fondo, 'living-penol.jpg', 0.467, 0.42),
  agua: fondo(aguaJson.fondo, 'jetski-paddle-penol.jpg', 0.625, 0.6),
  galeria: fondo(datosGaleria.fondo, 'jacuzzi-espuma-panoramica.jpg', 0.437, 0.68),
  reserva: fondo(reservaJson.fondo, 'casa-noche-luces.jpg', 0.625, 0.5),
} satisfies Record<string, FotoTitulo>;

// la primera foto de La casa es un carrusel: tantas fotos como se carguen en el panel
const fotosCarrusel = (casaJson.carrusel ?? [])
  .filter((f) => f?.foto)
  .map((f) => ({ src: foto(f.foto, 'cama-penol.jpg'), alt: texto(f.descripcion, 'La casa por dentro y por fuera.') }));

export const casa = {
  carrusel: fotosCarrusel.length
    ? fotosCarrusel
    : [{ src: foto('', 'cama-penol.jpg'), alt: 'El interior de la casa.' }],
  estructura: {
    src: foto(casaJson.fotoChica?.foto, 'living-cocina.jpg'),
    alt: texto(casaJson.fotoChica?.descripcion, 'La sala de la casa.'),
  },
};

export const flyer = {
  src: foto(casaJson.flyer?.foto, 'incluye-todo.jpg'),
  alt: texto(casaJson.flyer?.descripcion, 'Todo lo que incluye la noche en Boat House Guatapé.'),
};

export const agua = {
  kayak: {
    src: foto(aguaJson.foto?.foto, 'agua-paddle.jpg'),
    alt: texto(aguaJson.foto?.descripcion, 'Paddle board en el embalse.'),
  },
  jetski: {
    src: foto(aguaJson.jetski?.foto, 'agua-jetski.jpg'),
    alt: texto(aguaJson.jetski?.descripcion, 'Jet ski junto a la casa flotante.'),
  },
};

// pieza de la clienta con las políticas de reserva (va entera, al final de la página)
export const politicas = {
  src: foto(contactoJson.politicas?.foto, 'politicas.jpg'),
  alt: texto(contactoJson.politicas?.descripcion, 'Políticas de reserva.'),
};

const respaldoPlan: Record<string, string> = {
  noche: 'casa-canoa.jpg',
  extreme: 'jetski-paddle-penol.jpg',
  sorpresa: 'sorpresa-globos.jpg',
};

export const planes: Record<string, { src: ImageMetadata; alt: string }> = Object.fromEntries(
  precios.planes.map((p) => [
    p.id,
    {
      src: foto('foto' in p ? p.foto : undefined, respaldoPlan[p.id] ?? 'casa-canoa.jpg'),
      alt: texto('descripcionFoto' in p ? p.descripcionFoto : '', p.nombre),
    },
  ]),
);

/**
 * Qué incluye: cada ítem con su ícono, su texto y la foto que lo acompaña mientras la lista
 * se recorre. `encuadre` es el object-position para que el objeto quede a la vista.
 */
export const incluyeItems = incluyeJson.items.map((i) => ({
  icono: i.icono,
  texto: texto(i.texto, ''),
  foto: i.foto
    ? { src: foto(i.foto, 'casa-canoa.jpg'), alt: texto(i.descripcion, i.texto), pos: i.encuadre || undefined }
    : undefined,
}));

export type Momento = 'dia' | 'atardecer' | 'noche' | 'interior';

export interface FotoGaleria {
  src: ImageMetadata;
  alt: string;
  momento: Momento;
  /** clip en bucle (public/videos); la foto es su primer cuadro */
  video?: string;
}

const momentos: Momento[] = ['dia', 'atardecer', 'noche', 'interior'];

// La galería: cada foto con su momento y su descripción, en el orden de la página.
// `video` (opcional) es un clip de public/videos que reemplaza a la foto en la tira;
// la foto queda como su primer cuadro mientras el video carga.
export const galeria: FotoGaleria[] = datosGaleria.fotos.flatMap((f) => {
  const src = porNombre.get(nombreDe(f.foto));
  if (!src) {
    console.warn(`[galería] no se encontró la foto "${f.foto}" en src/assets/fotos; se omite.`);
    return [];
  }
  const momento = momentos.includes(f.momento as Momento) ? (f.momento as Momento) : 'interior';
  const alt = texto(f.descripcion, 'Una foto de Boat House Guatapé.');
  const archivoVideo = 'video' in f && f.video ? String(f.video).split('/').pop() : '';
  const video = archivoVideo ? `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}videos/${archivoVideo}` : undefined;
  return [{ src, momento, alt, video }];
});
