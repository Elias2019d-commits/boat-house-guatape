/**
 * Fotos del sitio.
 *
 * Fotos originales de la clienta (noviembre 2026). Tres siguen siendo provisorias del kit:
 * agua-paddle, agua-jetski y galeria-jacuzzi-noche. TODO(clienta): originales de esas tres.
 * Para reemplazar una foto: pisa el archivo en `src/assets/fotos/` con el mismo nombre
 * y, si es foto de título, ajusta `horizonte`: la altura de la línea del agua, de 0 (arriba)
 * a 1 (abajo). Ejemplo: 0.56 = el agua toca las montañas al 56 % de la altura de la foto.
 * `foco` es el punto horizontal que se conserva cuando el celular recorta los lados (0 a 1).
 */
import type { ImageMetadata } from 'astro';
import datosGaleria from './galeria.json';

// TODO(clienta): original en alta de esta foto. La del kit (720 × 1280) se reescaló x2 con
// superresolución (FSRCNN) mientras tanto.
import jacuzziAtardecer from '../assets/fotos/jacuzzi-atardecer.jpg';
// fotos nuevas de la clienta (noviembre 2026)
import portadaCasa from '../assets/fotos/portada-casa-atardecer.jpg';
import casaNocheEstrellas from '../assets/fotos/casa-noche-estrellas.jpg';
import jacuzziPanoramica from '../assets/fotos/jacuzzi-espuma-panoramica.jpg';
import casaNocheLuces from '../assets/fotos/casa-noche-luces.jpg';
import zonaBbq from '../assets/fotos/zona-bbq.jpg';
import livingPenol from '../assets/fotos/living-penol.jpg';
import bano from '../assets/fotos/bano.jpg';
// pieza de la clienta con precios y todo lo que incluye (va entera, sin recortar)
import incluyeTodo from '../assets/fotos/incluye-todo.jpg';
import politicasImg from '../assets/fotos/politicas.jpg';

// pieza de la clienta con las políticas de reserva (va entera, al final de la página)
export const politicas = {
  src: politicasImg,
  alt: 'Políticas de reserva. Confirmación: la reserva se confirma únicamente con el pago del 50 % del valor total. Cambios de fecha: se permite un cambio de fecha con al menos 5 días de anticipación, sujeto a disponibilidad. No realizamos reembolsos por cancelaciones: en caso de no poder asistir, el cliente puede solicitar un cambio de fecha con al menos 5 días de anticipación, sujeto a disponibilidad; si el cliente no se presenta el día de la reserva, no hay reembolso ni cambio de fecha. No nos hacemos responsables por factores externos (clima, imprevistos personales) que impidan asistir a la reserva.',
};

export const flyer = {
  src: incluyeTodo,
  alt: 'Boat House Guatapé. Semana, lunes a jueves: $550.000 por pareja por noche. Fin de semana, viernes a domingo: $700.000 por pareja por noche. Check-in 3:00 p. m., check-out 12:00 m. Incluye: embalse de Guatapé, jacuzzi privado, ingredientes para el desayuno, kayak, cama queen, zona BBQ, wifi y TV, malla catamarán, cocina dotada, parlante JBL, paddle board y transporte en lancha. Mini-bar con bebidas y mecato con valor adicional.',
};
import jetskiPaddlePenol from '../assets/fotos/jetski-paddle-penol.jpg';
import camaPenol from '../assets/fotos/cama-penol.jpg';
import livingCocina from '../assets/fotos/living-cocina.jpg';
import casaCanoa from '../assets/fotos/casa-canoa.jpg';
import sorpresaGlobos from '../assets/fotos/sorpresa-globos.jpg';
import livingJacuzzi from '../assets/fotos/living-jacuzzi.jpg';
import interiorNoche from '../assets/fotos/interior-noche.jpg';
import cocinaCama from '../assets/fotos/cocina-cama.jpg';
// provisorias del kit que siguen en uso (sin original de la clienta todavía)
import aguaPaddle from '../assets/fotos/agua-paddle.jpg';
// TODO(clienta): original de la lancha (esta sale de una captura de Instagram, reescalada x2)
import lancha from '../assets/fotos/lancha.jpg';
import aguaJetski from '../assets/fotos/agua-jetski.jpg';
// del Instagram de la casa (sin el texto sobreimpreso y reescalada)

export interface FotoTitulo {
  src: ImageMetadata;
  alt: string;
  horizonte: number;
  /** punto horizontal que se conserva al recortar (0 a 1) */
  foco: number;
  /** altura de la escena (0 a 1) donde se quiere ver la línea del agua. Por defecto 0.58 (0.6 en la portada) */
  meta?: number;
  /** solo portada: imagen en public/ que marca el agua (blanco) y la casa (negro) para el agua viva */
  mascara?: string;
}

export const titulos = {
  portada: {
    src: portadaCasa,
    alt: 'La casa flotante de dos niveles sobre el agua quieta al atardecer, con la palma y el parasol en la terraza.',
    horizonte: 0.575,
    foco: 0.58,
    // TODO: si se cambia la foto de portada, rehacer esta máscara (o quitarla: sin ella todo
    // lo que está debajo del horizonte se mueve como agua)
    mascara: 'agua/portada.png',
  },
  casa: {
    src: casaNocheEstrellas,
    alt: 'La casa flotante iluminada de noche bajo un cielo con estrellas, con las luces del pueblo reflejadas en el agua.',
    horizonte: 0.553,
    foco: 0.62,
  },
  incluye: {
    src: livingPenol,
    alt: 'La sala con el sofá y los ventanales abiertos al jacuzzi, la malla y el embalse, con la Piedra del Peñol al fondo.',
    horizonte: 0.467,
    foco: 0.42,
  },
  agua: {
    src: jetskiPaddlePenol,
    alt: 'Dos jet ski amarrados junto a la casa y un paddle board apoyado en la pared, con el Peñol a lo lejos.',
    horizonte: 0.625,
    foco: 0.6,
  },
  galeria: {
    src: jacuzziPanoramica,
    alt: 'El jacuzzi lleno de espuma en la cubierta, frente al embalse al atardecer.',
    horizonte: 0.437,
    foco: 0.68,
  },
  reserva: {
    src: casaNocheLuces,
    alt: 'La casa flotante al anochecer, con las luces encendidas adentro y el bosque detrás.',
    horizonte: 0.625,
    foco: 0.5,
  },
} satisfies Record<string, FotoTitulo>;

export const casa = {
  interior: {
    src: camaPenol,
    alt: 'La cama frente a los ventanales abiertos, con el sofá, el embalse y el Peñol al fondo.',
  },
  estructura: {
    src: livingCocina,
    alt: 'La sala con el mini-bar y las puertas de vidrio abiertas hacia el comedor de la cubierta.',
  },
};

export const agua = {
  kayak: {
    src: aguaPaddle,
    alt: 'Una huésped de espaldas, arrodillada sobre un paddle board en el agua verde del embalse.',
  },
  jetski: {
    src: aguaJetski,
    alt: 'Jet skis junto a la casa flotante, con el Peñol a lo lejos.',
  },
};

export const planes: Record<string, { src: ImageMetadata; alt: string }> = {
  noche: { src: casaCanoa, alt: 'La casa flotante de día con su canoa amarrada.' },
  extreme: { src: jetskiPaddlePenol, alt: 'Jet ski listo junto a la casa.' },
  sorpresa: { src: sorpresaGlobos, alt: 'Cama decorada con globos rojos en forma de corazón.' },
};

export type Momento = 'dia' | 'atardecer' | 'noche' | 'interior';

export interface FotoGaleria {
  src: ImageMetadata;
  alt: string;
  momento: Momento;
  /** clip en bucle (public/videos); la foto es su primer cuadro */
  video?: string;
}

// La galería se edita desde el panel (Pages CMS) en src/data/galeria.json:
// cada foto es un archivo de src/assets/fotos, su momento y su descripción.
// `video` (opcional) es un clip de public/videos que reemplaza a la foto en la tira;
// la foto queda como su primer cuadro mientras el video carga.
// El orden del archivo es el orden en la página.
const archivos = import.meta.glob<ImageMetadata>(
  '../assets/fotos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
);
const porNombre = new Map(
  Object.entries(archivos).map(([ruta, img]) => [ruta.split('/').pop()!.toLowerCase(), img]),
);
const momentos: Momento[] = ['dia', 'atardecer', 'noche', 'interior'];

export const galeria: FotoGaleria[] = datosGaleria.fotos.flatMap((f) => {
  // el panel puede guardar la ruta completa o solo el nombre: se busca por nombre
  const nombre = decodeURIComponent(String(f.foto ?? '').split('/').pop() ?? '').toLowerCase();
  const src = porNombre.get(nombre);
  if (!src) {
    console.warn(`[galería] no se encontró la foto "${f.foto}" en src/assets/fotos; se omite.`);
    return [];
  }
  const momento = momentos.includes(f.momento as Momento) ? (f.momento as Momento) : 'interior';
  const alt = String(f.descripcion ?? '').trim() || 'Una foto de Boat House Guatapé.';
  const archivoVideo = 'video' in f && f.video ? String(f.video).split('/').pop() : '';
  const video = archivoVideo ? `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}videos/${archivoVideo}` : undefined;
  return [{ src, momento, alt, video }];
});

/**
 * Qué incluye: la foto que acompaña a cada ítem mientras la lista se recorre.
 * Solo fotos que muestran de verdad ese ítem.
 * `pos` es el encuadre (object-position) para que el objeto quede a la vista.
 */
export const incluyeFotos: Partial<Record<string, { src: ImageMetadata; alt: string; pos?: string }>> = {
  lancha: { src: lancha, alt: 'La lancha del traslado amarrada al muelle, con la Piedra del Peñol al fondo.', pos: '50% 60%' },
  jacuzzi: { src: jacuzziAtardecer, alt: 'El jacuzzi privado encendido en la cubierta, frente al atardecer.', pos: '50% 62%' },
  kayak: { src: casaCanoa, alt: 'El kayak blanco amarrado al deck de la casa.', pos: '62% 70%' },
  paddle: { src: aguaPaddle, alt: 'Una huésped sobre el paddle board en el embalse.', pos: '50% 62%' },
  malla: { src: livingJacuzzi, alt: 'La malla catamarán tendida sobre el agua junto a la cubierta.', pos: '20% 62%' },
  bbq: { src: zonaBbq, alt: 'La zona BBQ en la terraza, con la parrilla, una mesa y vista al embalse.', pos: '60% 60%' },
  cocina: { src: cocinaCama, alt: 'La cocina dotada, con estufa, lavaplatos y nevera.', pos: '62% 55%' },
  wifi: { src: interiorNoche, alt: 'La TV encendida de noche, vista desde la cama.', pos: '72% 40%' },
  cama: { src: camaPenol, alt: 'La cama queen frente a los ventanales y el Peñol.', pos: '50% 62%' },
};
