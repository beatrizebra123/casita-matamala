/**
 * "Qué hacer": recomendaciones de la guía de bienvenida de Bea
 * (restaurantes, tiendas y qué ver), traducidas al español, con los enlaces
 * que trae la guía. Solo información pública: nada de cómo llegar a la casa,
 * accesos, códigos ni el enlace de ubicación de la casa.
 */
export interface PlanLink {
  label: string;
  url: string;
}

export interface Plan {
  title: string;
  note?: string;
  /** Enlace del título. */
  url?: string;
  /** Enlaces adicionales (p. ej. varios restaurantes de un mismo pueblo). */
  links?: PlanLink[];
}

export interface PlanGroup {
  id: string;
  label: string;
  items: Plan[];
}

const mapsSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const planGroups: PlanGroup[] = [
  {
    id: 'restaurantes',
    label: 'Restaurantes',
    items: [
      {
        title: 'El Rincón de la Posada de Mingaseda',
        url: 'https://posadamingaseda.es/',
        note: 'Nuestro favorito de la zona. Reservas: 921 506 902.',
      },
      { title: 'Tasca GH · Cañicosa', note: 'Un paseo precioso desde Matamala. 921 50 41 71.' },
      { title: 'La Bonita de Martín Cano', url: 'https://labonitademartincano.es/', note: 'Gallegos / Martín Cano.' },
      {
        title: 'Pedraza',
        links: [
          { label: 'El Soportal', url: 'https://restaurantesdepedraza.com/' },
          { label: 'Casa Taberna', url: 'https://casataberna.com/' },
          { label: 'La Olma', url: 'https://laolma.com/' },
        ],
      },
      {
        title: 'Arcones',
        links: [
          { label: 'La Cerca', url: 'https://www.hostalacerca.es/' },
          { label: 'La Pepi', url: 'https://la-pepi.es/' },
        ],
      },
    ],
  },
  {
    id: 'tiendas',
    label: 'Tiendas',
    items: [
      {
        title: 'Panadería Juan Sanz · Santo Tomé del Puerto',
        url: 'https://panaderiajuansanz.es/',
        note: 'Pan excelente, magdalenas, cruasanes, conservas, helados y yogures.',
      },
      { title: 'Martín San José · Prádena', url: 'https://www.martinsanjose.es/' },
      { title: 'Alimentación Sanz Vegas · Prádena', url: 'https://alimentacionsanzvegas.com/', note: 'Supermercado.' },
      { title: 'Tienda de la plaza · Arcones', note: 'Tienda pequeña con un poco de todo.' },
      { title: 'El Enebral · El Arenal', url: 'https://www.biobardales.com/', note: 'La mejor carne de la zona.' },
      { title: 'Mercadillo de Prádena', note: 'Los viernes por la mañana, con fruta excelente.' },
      { title: 'Mercadillo de Santa Marta', note: 'Los sábados por la mañana.' },
    ],
  },
  {
    id: 'ver',
    label: 'Qué ver',
    items: [
      { title: 'Sotosalbos', url: mapsSearch('Sotosalbos, Segovia'), note: 'Imprescindible: un pueblo precioso.' },
      { title: 'Iglesias románicas', note: 'Sotosalbos, Duratón, Sepúlveda y Pedraza.' },
      {
        title: 'Collado Hermoso',
        url: 'https://share.google/wGdwJjdR9504VYRzi',
        note: 'Ruinas del monasterio cisterciense de Santa María de la Sierra.',
      },
      { title: 'La Granja de San Ildefonso', url: mapsSearch('Real Sitio de San Ildefonso, Segovia') },
      { title: 'Sepúlveda y las Hoces del Duratón', url: 'https://hocesduraton.org/' },
      {
        title: 'Ruta por el río Cega',
        url: 'https://maps.app.goo.gl/pR7MHdYanjb9vqWq6',
        note: 'Desde El Molino de la Velilla.',
      },
      {
        title: 'El Chorro de Navafría',
        url: 'https://www.segoviaunbuenplan.com/naturaleza/chorro-navafria/',
      },
      { title: 'Segovia', note: 'A 35 km. Patrimonio de la Humanidad por la UNESCO.' },
    ],
  },
];

/**
 * Fotos de la zona para la tira de "Qué hacer". NO son fotos propias:
 * vienen de Wikimedia Commons con licencia libre y deben mostrar su crédito.
 * Ahora se enlazan desde Commons (demo); antes de publicar, descargarlas
 * (con permiso), optimizarlas y servirlas desde la propia web.
 */
export interface AreaPhoto {
  place: string;
  src: string;
  alt: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
}

export const areaPhotos: AreaPhoto[] = [
  {
    place: 'Segovia',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/AcueductoSegovia04.JPG/1280px-AcueductoSegovia04.JPG',
    alt: 'Acueducto romano de Segovia',
    author: 'Manuel González Olaechea y Franco',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:AcueductoSegovia04.JPG',
  },
  {
    place: 'La Granja de San Ildefonso',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Palacio_y_Jardines_de_la_Granja%2C_vista_frontal.jpg/1280px-Palacio_y_Jardines_de_la_Granja%2C_vista_frontal.jpg',
    alt: 'Palacio y jardines de La Granja de San Ildefonso',
    author: 'Miguel Ángel García',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Palacio_y_Jardines_de_la_Granja,_vista_frontal.jpg',
  },
  {
    place: 'Sotosalbos',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Iglesia_San_Miguel_en_Sotosalbos.jpg/1280px-Iglesia_San_Miguel_en_Sotosalbos.jpg',
    alt: 'Iglesia románica de San Miguel en Sotosalbos',
    author: 'Lmpecharroman',
    license: 'CC BY-SA 3.0 ES',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/es/',
    source: 'https://commons.wikimedia.org/wiki/File:Iglesia_San_Miguel_en_Sotosalbos.jpg',
  },
];