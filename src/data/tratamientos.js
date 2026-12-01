export const BRAND_DATA = {
  name: 'CIRCE ESTÉTICA',
  shortName: 'CIRCE',
  specialty: 'Medicina estética',
  tagline: 'Ayudamos a resaltar tu belleza',
  instagramHandle: '@circe.estetica_',
  instagramUrl: 'https://www.instagram.com/circe.estetica_/',
  whatsappNumber: '5492477626917',
  whatsappDisplay: '+54 9 2477 62-6917',
  postalCode: '2700',
  city: 'Pergamino, Buenos Aires',
};

export function buildWhatsAppUrl(customMessage) {
  const text =
    customMessage ||
    'Hola Circe Estética, quiero consultar por turnos y tratamientos disponibles.';
  return `https://wa.me/${BRAND_DATA.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const CATEGORIAS = [
  { id: 'todos', label: 'Todos' },
  { id: 'medicina-estetica', label: 'Medicina Estética' },
  { id: 'tecnologia', label: 'HIFU & Láser' },
  { id: 'regenerativa', label: 'PRP & Capilar' },
  { id: 'corporal', label: 'Estética Corporal' },
];

export const TRATAMIENTOS = [
  {
    id: 'hifu',
    index: '01',
    nombre: 'HIFU',
    categoriaId: 'tecnologia',
    categoriaLabel: 'Tecnología Estética',
    destacadoHero: true,
    whatsappMensaje:
      'Hola Circe Estética, me gustaría recibir información y disponibilidad para tratamiento HIFU.',
  },
  {
    id: 'exosomas',
    index: '02',
    nombre: 'Exosomas',
    categoriaId: 'medicina-estetica',
    categoriaLabel: 'Medicina Estética',
    destacadoHero: true,
    whatsappMensaje:
      'Hola Circe Estética, me gustaría consultar por el tratamiento con Exosomas.',
  },
  {
    id: 'depilacion-laser',
    index: '03',
    nombre: 'Depilación Láser',
    categoriaId: 'tecnologia',
    categoriaLabel: 'Tecnología Láser',
    destacadoHero: true,
    whatsappMensaje:
      'Hola Circe Estética, quisiera consultar zonas disponibles y turnos para Depilación Láser.',
  },
  {
    id: 'botox',
    index: '04',
    nombre: 'Botox',
    categoriaId: 'medicina-estetica',
    categoriaLabel: 'Medicina Estética',
    destacadoHero: true,
    whatsappMensaje:
      'Hola Circe Estética, quiero realizar una consulta médica por aplicación de Botox.',
  },
  {
    id: 'pomulos',
    index: '05',
    nombre: 'Pómulos',
    categoriaId: 'medicina-estetica',
    categoriaLabel: 'Medicina Estética',
    destacadoHero: false,
    whatsappMensaje:
      'Hola Circe Estética, me interesa consultar por tratamiento de Pómulos.',
  },
  {
    id: 'prp-facial',
    index: '06',
    nombre: 'PRP Facial',
    categoriaId: 'regenerativa',
    categoriaLabel: 'Medicina Regenerativa',
    destacadoHero: false,
    whatsappMensaje:
      'Hola Circe Estética, quiero consultar por sesiones de PRP Facial.',
  },
  {
    id: 'plasma-capilar',
    index: '07',
    nombre: 'Plasma Capilar',
    categoriaId: 'regenerativa',
    categoriaLabel: 'Medicina Regenerativa',
    destacadoHero: false,
    whatsappMensaje:
      'Hola Circe Estética, me gustaría consultar por Plasma Capilar.',
  },
  {
    id: 'drenaje-linfatico',
    index: '08',
    nombre: 'Drenaje Linfático',
    categoriaId: 'corporal',
    categoriaLabel: 'Estética Corporal',
    destacadoHero: false,
    whatsappMensaje:
      'Hola Circe Estética, quisiera consultar disponibilidad para Drenaje Linfático.',
  },
];