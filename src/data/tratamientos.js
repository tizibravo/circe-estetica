import heroFacial from '../assets/hero-facial.jpg';
import procedimientoCorporal from '../assets/procedimiento-corporal.jpg';
import exosomasAplicacion from '../assets/exosomas-aplicacion.jpg';
import botoxPreparacion from '../assets/botox-preparacion.jpg';
import acidoHialuronicoCirce from '../assets/acido-hialuronico-circe.jpg';
import depilacionPiernas from '../assets/depilacion-piernas.jpg';
import microneedlingFrente from '../assets/microneedling-frente.jpg';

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
    id: 'exosomas',
    index: '01',
    nombre: 'Exosomas',
    subtitulo: 'Estética regenerativa y mensajeros celulares',
    categoriaId: 'medicina-estetica',
    categoriaLabel: 'Medicina Estética',
    destacadoHero: true,
    destacadoClinico: true,
    imagen: exosomasAplicacion,
    objectPosition: '50% 42%',
    resumenCorto:
      'Vesículas biológicas cargadas de ADN, péptidos y poliribosomas que actúan como mensajeros celulares para revitalizar tejidos.',
    beneficios: [
      'Multiplican el colágeno y la elastina para firmeza total y mejora de arrugas',
      'Efecto ultra calmante: reducen el enrojecimiento y reparan la piel (ideal post-láser o microneedling)',
      'Luminosidad radical: unifican el tono, combaten manchas y cierran poros',
      'Reprograman la piel para recuperar firmeza, elasticidad y definición desde la primera sesión',
    ],
    notaClinica:
      'De "tapar" imperfecciones a darle a tu propia piel la señal biológica para repararse a sí misma.',
    whatsappMensaje:
      'Hola Circe Estética, me gustaría consultar por el tratamiento regenerativo con Exosomas y saber si es ideal para mi tipo de piel.',
  },
  {
    id: 'hifu',
    index: '02',
    nombre: 'HIFU',
    subtitulo: 'Lifting sin cirugía, sin agujas y sin recuperación',
    categoriaId: 'tecnologia',
    categoriaLabel: 'Tecnología Estética',
    destacadoHero: true,
    destacadoClinico: true,
    imagen: heroFacial,
    objectPosition: '32% 35%',
    resumenCorto:
      'Ultrasonido focalizado que tensa, reafirma y estimula colágeno desde las capas más profundas sin tiempo de recuperación.',
    beneficios: [
      'Efecto lifting sin bisturí ni agujas',
      'Tensa y reafirma los tejidos faciales y redefine el contorno',
      'Reduce papada y trata arrugas y líneas de expresión',
      'Tratamiento indoloro que puede realizarse en cualquier época del año',
    ],
    notaClinica:
      'Estimulación profunda de colágeno sin tiempo de recuperación posterior.',
    whatsappMensaje:
      'Hola Circe Estética, me gustaría recibir información y disponibilidad para tratamiento HIFU.',
  },
  {
    id: 'botox',
    index: '03',
    nombre: 'Botox',
    subtitulo: 'OnabotulinumtoxinA · Allergan',
    categoriaId: 'medicina-estetica',
    categoriaLabel: 'Medicina Estética',
    destacadoHero: true,
    destacadoClinico: false,
    imagen: botoxPreparacion,
    objectPosition: '55% 45%',
    resumenCorto:
      'Aplicación médica con toxina botulínica de calidad certificada para suavizar arrugas y mejorar la textura cutánea.',
    beneficios: [
      'Elimina y suaviza las arrugas de expresión',
      'Cierra los poros del rostro',
      'Disminuye la flacidez facial',
      'Mejora la calidad general de la piel',
    ],
    notaClinica: 'En Circe trabajamos con OnabotulinumtoxinA (Botox Allergan).',
    whatsappMensaje:
      'Hola Circe Estética, quiero realizar una consulta médica por aplicación de Botox.',
  },
  {
    id: 'acido-hialuronico-pomulos',
    index: '04',
    nombre: 'Ácido Hialurónico · Pómulos y Labios',
    subtitulo: 'Línea Belotero (Balance · Intense · Volume)',
    categoriaId: 'medicina-estetica',
    categoriaLabel: 'Medicina Estética',
    destacadoHero: true,
    destacadoClinico: false,
    imagen: acidoHialuronicoCirce,
    objectPosition: '42% 52%',
    resumenCorto:
      'Rellenos de ácido hialurónico Belotero para modelar el contorno facial, redefinir el óvalo y armonizar volúmenes.',
    beneficios: [
      'Belotero Balance: corrige líneas y surcos moderados',
      'Belotero Intense: corrige surcos severos y aumento/definición de labios',
      'Belotero Volume: modela pómulos y recupera volúmenes faciales',
      'Redefinición del óvalo facial y mejora de la densidad dérmica',
    ],
    notaClinica:
      'Protocolo adaptado según zona anatómica con la línea completa Belotero.',
    whatsappMensaje:
      'Hola Circe Estética, me interesa consultar por rellenos de Ácido Hialurónico Belotero (pómulos / labios / contorno).',
  },
  {
    id: 'depilacion-laser',
    index: '05',
    nombre: 'Depilación Láser',
    subtitulo: 'Tecnología láser por zonas',
    categoriaId: 'tecnologia',
    categoriaLabel: 'Tecnología Láser',
    destacadoHero: false,
    destacadoClinico: false,
    imagen: depilacionPiernas,
    objectPosition: '45% 40%',
    resumenCorto:
      'Sesiones de depilación láser con evaluación personalizada según fototipo y zona a tratar.',
    beneficios: [
      'Atención personalizada por zonas corporales y faciales',
      'Seguimiento sesión a sesión',
    ],
    notaClinica: null,
    whatsappMensaje:
      'Hola Circe Estética, quisiera consultar zonas disponibles y turnos para Depilación Láser.',
  },
  {
    id: 'prp-facial',
    index: '06',
    nombre: 'PRP Facial',
    subtitulo: 'Bioestimulación autóloga',
    categoriaId: 'regenerativa',
    categoriaLabel: 'Medicina Regenerativa',
    destacadoHero: false,
    destacadoClinico: false,
    imagen: microneedlingFrente,
    objectPosition: '50% 68%',
    resumenCorto:
      'Plasma Rico en Plaquetas facial orientado a revitalizar la piel y mejorar su textura y luminosidad.',
    beneficios: [
      'Estimula la regeneración celular natural de la piel',
      'Mejora la textura, firmeza y calidad dérmica',
    ],
    notaClinica: null,
    whatsappMensaje:
      'Hola Circe Estética, quiero consultar por sesiones de PRP Facial.',
  },
  {
    id: 'plasma-capilar',
    index: '07',
    nombre: 'Plasma Capilar',
    subtitulo: 'Bioestimulación folicular',
    categoriaId: 'regenerativa',
    categoriaLabel: 'Medicina Regenerativa',
    destacadoHero: false,
    destacadoClinico: false,
    imagen: null,
    objectPosition: '50% 50%',
    resumenCorto:
      'Tratamiento regenerativo aplicado en cuero cabelludo para fortalecer el folículo piloso.',
    beneficios: [
      'Estimulación directa del cuero cabelludo mediante factores de crecimiento',
      'Evaluación médica previa según cada paciente',
    ],
    notaClinica: null,
    whatsappMensaje:
      'Hola Circe Estética, me gustaría consultar por Plasma Capilar.',
  },
  {
    id: 'drenaje-linfatico',
    index: '08',
    nombre: 'Drenaje Linfático',
    subtitulo: 'Estética corporal',
    categoriaId: 'corporal',
    categoriaLabel: 'Estética Corporal',
    destacadoHero: false,
    destacadoClinico: false,
    imagen: procedimientoCorporal,
    objectPosition: '42% 45%',
    resumenCorto:
      'Técnica corporal orientada a favorecer el drenaje y bienestar tisular.',
    beneficios: [
      'Sesiones corporales personalizadas',
      'Complemento ideal dentro de protocolos estéticos corporales',
    ],
    notaClinica: null,
    whatsappMensaje:
      'Hola Circe Estética, quisiera consultar disponibilidad para Drenaje Linfático.',
  },
];
