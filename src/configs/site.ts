import type { Feature, FooterColumn, HeroLayout, NavLink } from '../types';

const address = 'Las Heras 3776';
const neighborhood = 'Lomas del Mirador';
const mapsQuery = `${address}, ${neighborhood}, Buenos Aires`;

export const site = {
  name: "Gabriel's",
  fullName: "Gabriel's Coffee",
  tagline: 'COFFEE · DESDE EL BARRIO',
  description:
    'Café de especialidad tostado en Lomas del Mirador. Envíos a todo el país o retiralo en el local.',
  heroLayout: 'split' as HeroLayout,
  showAnnouncement: true,
  freeShippingFrom: 30000,
  location: {
    address,
    neighborhood,
    region: 'Buenos Aires, Argentina',
    hours: { days: 'Lunes a viernes', time: 'de 9 a 18 h' },
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`,
    embedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&z=16&output=embed`,
  },
};

export const mainNav: NavLink[] = [
  { label: 'Tienda', href: '#tienda' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Menú', href: '#local' },
  { label: 'Contacto', href: '#local' },
];

export const features: Feature[] = [
  { icon: 'truck', title: 'Envío a todo el país', detail: 'Gratis desde $30.000' },
  { icon: 'flame', title: 'Tostado semanal', detail: 'Siempre fresco' },
  { icon: 'card', title: 'Pagá en cuotas', detail: 'Mercado Pago y tarjetas' },
  { icon: 'pin', title: 'Retiro en el local', detail: address },
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'TIENDA',
    links: [
      { label: 'Café en grano', href: '#' },
      { label: 'Café molido', href: '#' },
      { label: 'Accesorios', href: '#' },
      { label: 'Suscripción', href: '#suscripcion' },
    ],
  },
  {
    title: 'AYUDA',
    links: [
      { label: 'Envíos', href: '#' },
      { label: 'Cambios y devoluciones', href: '#' },
      { label: 'Preguntas frecuentes', href: '#' },
      { label: 'Contacto', href: '#local' },
    ],
  },
  {
    title: 'SEGUINOS',
    links: [
      { label: 'Instagram', href: '#' },
      { label: 'WhatsApp', href: '#' },
    ],
  },
];

export const paymentMethods = ['Mercado Pago', 'Visa', 'Mastercard', 'Transferencia'];

export const legalLinks: NavLink[] = [
  { label: 'Términos y condiciones', href: '#' },
  { label: 'Privacidad', href: '#' },
  { label: 'Defensa del consumidor', href: '#' },
];
