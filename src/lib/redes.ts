/**
 * Datos de contacto tal como se escriben en el panel ("+57 311 719 7851", "@boat_house_guatape")
 * convertidos a links.
 */
import general from '../data/contenido/general.json';

/** solo los dígitos, como los pide wa.me */
export const soloDigitos = (t: string) => t.replace(/\D/g, '');

/** "@usuario", "usuario" o un link entero: devuelve el usuario sin @ ni barras */
export const usuario = (t: string) =>
  t
    .trim()
    .replace(/^https?:\/\/[^/]+\//i, '')
    .replace(/^@/, '')
    .replace(/[/?#].*$/, '');

export const linkInstagram = (t: string) => `https://www.instagram.com/${usuario(t)}/`;
export const linkTiktok = (t: string) => `https://www.tiktok.com/@${usuario(t)}`;
export const linkWhatsapp = (t: string) => `https://wa.me/${soloDigitos(t)}`;

export const WHATSAPP = soloDigitos(general.whatsapp);

export const redes = [
  { nombre: 'WhatsApp', valor: general.whatsapp, href: linkWhatsapp(general.whatsapp) },
  { nombre: 'Instagram', valor: `@${usuario(general.instagram)}`, href: linkInstagram(general.instagram) },
  { nombre: 'TikTok', valor: `@${usuario(general.tiktok)}`, href: linkTiktok(general.tiktok) },
].filter((r) => r.valor.replace('@', '').trim());
