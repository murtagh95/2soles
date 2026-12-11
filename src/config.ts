// CONFIGURACIÓN: número de teléfono con código de país y área, sin + ni espacios
export const TELEFONO_WHATSAPP = '5492612528971'

// Redes sociales del pie de página. Con null, esa red no se muestra.
export const REDES = {
  facebook: 'https://www.facebook.com/share/1CEy275qzw/?mibextid=wwXIfr' as string | null,
  instagram: 'https://www.instagram.com/dossoles.eventos/' as string | null,
  tiktok: null as string | null,
}

export const HORARIO = '10 a 20 hs'

// Lo que se entrega con el alquiler (sección "Qué incluye")
// El precio es para este grupo; para más personas se evalúa y se cotiza aparte
export const CAPACIDAD_MAXIMA = 30
export const CAPACIDAD = `25 a ${CAPACIDAD_MAXIMA}`
export const INCLUYE = [
  'Quincho techado',
  'Pileta',
  'Sombrilla',
  `Mesa y sillas para ${CAPACIDAD} personas`,
  'Parrilla',
  'Baños',
  'Heladera con freezer',
  'Wifi',
  'Mesa de ping pong',
  'Cartas y jenga',
  'Pelota de fútbol y de vóley',
]

// Precios que se usan hasta que se carguen desde el panel de admin (/admin → Precios)
export const PRECIOS_POR_DEFECTO = {
  semana: 100000,
  finDeSemanaYFeriado: 120000,
  especiales: {},
}

export const IMAGENES = {
  // Ancho y alto reales de cada archivo, para que el navegador reserve el espacio antes de cargarlas
  portada: { src: '/images/portada.webp', ancho: 1024, alto: 768 },
  quincho: { src: '/images/quincho.webp', ancho: 1024, alto: 768 },
  pileta: { src: '/images/pileta.webp', ancho: 1024, alto: 768 },
  parque: { src: '/images/parque.webp', ancho: 1024, alto: 768 },
}

// Fotos 360 equirectangulares (2:1) del Tour 360°, en el orden de los botones. Con la lista vacía, la sección no se muestra.
// Achicadas a 6000×3000 para que las muestren también los celulares; los originales de 12000×6000 están en _original/.
// preview: versión liviana de 1400×700 que se ve mientras carga la grande.
export const PANORAMAS: { nombre: string; src: string; preview: string }[] = [
  { nombre: 'Quincho', src: '/images/360/quincho.webp', preview: '/images/360/quincho-preview.webp' },
  { nombre: 'Parque y pileta', src: '/images/panorama360.webp', preview: '/images/panorama360-preview.webp' },
]

export const UBICACION = {
  direccion: 'Belgrano y Ruta 60, Russell, Maipú, Mendoza',
  // Ficha de Dos Soles en Google Maps (opiniones, fotos, horarios)
  linkFicha: 'https://maps.google.com/?cid=8434415992512938487',
  // Coordenadas: -33.027243, -68.730593
  // Abre Google Maps con el recorrido hasta el lugar
  linkGoogleMaps: 'https://www.google.com/maps/dir/?api=1&destination=-33.027243,-68.730593',
  // Google Maps → Compartir → Incorporar un mapa → copiar el src del iframe
  embedMapa:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d263.7867177470402!2d-68.73059287979301!3d-33.02724327469488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e73002ee8d579%3A0x750d10a8619b81f7!2sDos%20soles!5e1!3m2!1ses-419!2sar!4v1793981590390!5m2!1ses-419!2sar',
}

// Fotos de la galería, en webp. En la grilla se recortan a 4:3; al ampliarlas se ven enteras.
// Los originales están en _original/.
export const GALERIA = [
  { src: '/images/galeria/8.webp', alt: 'Quincho con mesas, tablones y sillas' },
  { src: '/images/galeria/9.webp', alt: 'Mesas con manteles y bancos de madera bajo el quincho' },
  { src: '/images/galeria/10.webp', alt: 'Mesa larga con sillas mirando al parque desde el quincho' },
  { src: '/images/galeria/11.webp', alt: 'Mesas del quincho con vista al parque y la parrilla' },
  { src: '/images/galeria/12.webp', alt: 'Quincho iluminado con mesas y sillas' },
  { src: '/images/galeria/13.webp', alt: 'Parque con mesitas para chicos y el quincho al fondo' },
  { src: '/images/galeria/14.webp', alt: 'Parrilla tipo tambor y barra de madera' },
  { src: '/images/galeria/15.webp', alt: 'Mesitas y sillas para chicos en el parque' },
  { src: '/images/galeria/16.webp', alt: 'Parque con la pileta cercada al fondo' },
  { src: '/images/galeria/17.webp', alt: 'Mate en la hamaca paraguaya con vista al parque' },
  { src: '/images/galeria/19.webp', alt: 'Heladera con freezer y estante con pava eléctrica en el quincho' },
  { src: '/images/galeria/18.webp', alt: 'Baño con inodoro y lavatorio' },
  { src: '/images/galeria/1.webp', alt: 'Quincho, parque y baños vistos desde el fondo del predio' },
  { src: '/images/galeria/2.webp', alt: 'Baños y parque con árboles' },
  { src: '/images/galeria/3.webp', alt: 'Parque con juegos y la pileta cercada al fondo' },
  { src: '/images/galeria/4.webp', alt: 'Parque y pileta cercada con álamos al fondo' },
  { src: '/images/galeria/5.webp', alt: 'Camino de entrada al predio' },
  { src: '/images/galeria/6.webp', alt: 'Quincho visto desde el costado del parque' },
  { src: '/images/galeria/7.webp', alt: 'Parque y baños vistos desde el alambrado' },
]

// Seña para confirmar las reservas de fechas desde "desde" (YYYY-MM-DD), inclusive
export const SENA = { desde: '2027-01-01', monto: 50000 }

// Preguntas frecuentes. Mientras la lista esté vacía, la sección no se muestra.
// Ejemplo: { pregunta: '¿Cuántas personas entran?', respuesta: 'Hasta 30 personas.' },
export const PREGUNTAS_FRECUENTES: { pregunta: string; respuesta: string }[] = [
  {
    pregunta: '¿Para cuántas personas es el lugar?',
    respuesta: `Tiene capacidad para ${CAPACIDAD} personas, con mesa y sillas para todos, quincho techado, parrilla y pileta. El precio es para ese grupo; si son más, también se puede: escribinos y te pasamos el valor según la cantidad.`,
  },
  {
    pregunta: '¿Hay que dejar seña para reservar?',
    respuesta: `Para fechas hasta el 31 de diciembre de 2026, no. Para fechas desde el 1 de enero de 2027 se pide una seña de $50.000 para confirmar la reserva. Elegí la fecha en el calendario y escribinos por WhatsApp para confirmarla.`,
  },
  {
    pregunta: '¿Qué pasa si llueve o hace mal tiempo?',
    respuesta:
      'La reserva no se cancela ni se reprograma por mal clima. El quincho es techado y tiene lugar para todos, así que el día se disfruta igual: el asado, la mesa y la charla siguen bajo techo. Además, el lugar cuenta con cartas, jenga y mesa de ping pong para entretenerse.',
  },
  {
    pregunta: '¿Se aceptan perros?',
    respuesta: 'Sí, podés venir con tu perro.',
  },
]

// Opiniones de Google Maps. Copiá a mano las que quieras mostrar (texto tal cual, nombre como figura en Google).
// promedio y cantidad: los que muestra la ficha. Con cantidad en null se muestra solo el promedio.
// Ejemplo de opinión: { autor: 'María G.', estrellas: 5, texto: 'Hermoso lugar, volvemos seguro.' },
export const OPINIONES = {
  promedio: 5,
  cantidad: 14 as number | null,
  lista: [
    {
      autor: 'Teresa F.',
      estrellas: 5,
      texto: 'Hermoso lugar para pasar el día, la pileta es grande y está bien cuidada',
    },
    { autor: 'Carolina C.', estrellas: 5, texto: 'Hermoso lugar tranquilo el canto de los pájaros mucha privacidad' },
    {
      autor: 'Yamila V.',
      estrellas: 5,
      texto:
        'Fuimos ayer y la pasamos muy bien!!\nEl lugar es súper cómodo, no hace falta nada . Nos olvidamos las cartas de truco y ahí me sorprendieron que tenían cartas nuevas , unos genios!\nLa pileta limpia y el baño también! Además súper fresco el lugar 💓…',
    },
    {
      autor: 'Lautaro D.',
      estrellas: 5,
      texto:
        'Excelente lugar para ir a pasar una tarde entre amigos, comer un buen asado y meterse a la pileta! Super recomendado la verdad 10 puntos',
    },
    { autor: 'Oscar A.', estrellas: 5, texto: 'Hermoso lugar para pasar el finde los dueños son muy amistosos' },
    {
      autor: 'Pilar L.',
      estrellas: 5,
      texto: 'Excelente lugar para pasar el dia en familia. Un lugar donde la tranquilidad es única!!!!',
    },
    { autor: 'Mariana C.', estrellas: 5, texto: 'Festejamos un cumpleaños y todo hermoso! 100% recomendable' },
    {
      autor: 'Mariel C.',
      estrellas: 5,
      texto: 'Hermoso lugar para disfrutar en familia, una pileta para pasar un día de calor, Hermoso',
    },
    { autor: 'María del Carmen S.', estrellas: 5, texto: 'Muy lindo el lugar ..cómodo para festejar un cumple ..' },
  ] as { autor: string; estrellas: number; texto: string }[],
}
