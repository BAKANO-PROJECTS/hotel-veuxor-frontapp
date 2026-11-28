/**
 * El copy es configuración: todos los textos y datos del hotel viven acá.
 * Los componentes solo consumen y pintan.
 *
 * Datos reales: los que envió el hotel por WhatsApp el 18 nov 2026 (dirección,
 * teléfonos, correo, servicios y cuáles se venden con reserva o cotización).
 * PENDIENTE del hotel: tipos de habitación, capacidades, camas y precios
 * (price: null muestra "Tarifa según fechas"), y fotos reales de habitaciones,
 * piscina, gimnasio, business center, coworking y salones.
 */

export type Motivo = 'alojamiento' | 'restaurante' | 'evento' | 'business' | 'coworking'

export interface Room {
  id: string
  name: string
  short: string
  description: string
  guests: number
  features: string[]
  image: string
  price: number | null
}

export const site = {
  name: 'Veuxor Executive Hotel',
  shortName: 'Veuxor',
  tagline: 'Hotel ejecutivo en el corazón de Machala',
  url: 'https://hotelveuxor.com.ec',
  email: 'reservas@hotelveuxor.com.ec',
  // Solo dígitos con código de país
  whatsapp: '593980197790',
  phone: { label: '(07) 293 2423', href: 'tel:+59372932423' },
  mobile: { label: '098 019 7790', href: 'tel:+593980197790' },
  address: 'Juan Montalvo y Bolívar, esquina',
  city: 'Machala, El Oro · Ecuador',
  mapsUrl: 'https://maps.app.goo.gl/n7rUABotJSLFkCKS7',
  mapEmbed: 'https://www.google.com/maps?q=-3.2603772,-79.9593317&z=17&output=embed',
  reception: 'Recepción abierta las 24 horas',

  nav: [
    { label: 'Habitaciones', to: '/#habitaciones', image: 'hab-ejecutiva' },
    { label: 'Restaurante', to: '/#restaurante', image: 'rest-brindis' },
    { label: 'Espacios de trabajo', to: '/#trabajo', image: 'business' },
    { label: 'Bienestar', to: '/#bienestar', image: 'piscina' },
    { label: 'La terraza', to: '/#terraza', image: 'terraza-1' },
    { label: 'Ubicación', to: '/#ubicacion', image: 'terraza-4' },
  ],

  hero: {
    eyebrow: 'Machala · El Oro',
    title: ['Descanso ejecutivo,', 'a la altura de su agenda'],
    text: 'En pleno centro de Machala, con recepción las 24 horas, restaurante, salas de trabajo y una terraza para cerrar el día.',
    cta: 'Reservar estadía',
    secondary: 'Ver habitaciones',
  },

  intro: {
    eyebrow: 'El hotel',
    title: 'Todo lo que un viaje de trabajo necesita, en una sola dirección',
    text: 'Veuxor es un hotel ejecutivo en la esquina de Juan Montalvo y Bolívar. Llega, trabaja, reúnete, entrena y cena sin salir del edificio: la recepción te atiende a cualquier hora.',
    stats: [
      { value: '24 h', label: 'Recepción' },
      { value: '9', label: 'Servicios en el hotel' },
      { value: 'Centro', label: 'De Machala' },
    ],
  },

  rooms: {
    eyebrow: 'Habitaciones',
    title: 'Habitaciones para dormir bien y rendir mejor',
    text: 'Elige tu habitación, tus fechas y envíanos la solicitud: te confirmamos disponibilidad y tarifa al momento.',
    priceLabel: 'por noche',
    noPrice: 'Tarifa según fechas',
    corporate: 'Tarifas corporativas para empresas: pídelas con tu solicitud.',
    list: [
      {
        id: 'ejecutiva',
        name: 'Habitación Ejecutiva',
        short: 'Ejecutiva',
        description:
          'Cama amplia, escritorio de trabajo y silencio para descansar entre reuniones.',
        guests: 2,
        features: ['Escritorio de trabajo', 'Wi-Fi', 'Aire acondicionado'],
        image: 'hab-ejecutiva',
        price: null,
      },
      {
        id: 'doble',
        name: 'Habitación Doble',
        short: 'Doble',
        description:
          'Dos camas para viajar en equipo o en familia, con el mismo confort ejecutivo.',
        guests: 3,
        features: ['Dos camas', 'Wi-Fi', 'Aire acondicionado'],
        image: 'hab-doble',
        price: null,
      },
      {
        id: 'suite',
        name: 'Suite',
        short: 'Suite',
        description: 'Más espacio, zona de estar y la mejor vista para estadías largas.',
        guests: 2,
        features: ['Zona de estar', 'Wi-Fi', 'Aire acondicionado'],
        image: 'hab-suite',
        price: null,
      },
    ] as Room[],
  },

  restaurant: {
    eyebrow: 'Restaurante · Abierto al público',
    title: 'Cocina de autor con la ciudad de fondo',
    text: 'Cortes a la piedra, entradas frescas, sangría de la casa y postres que se comparten. Abierto a huéspedes y visitantes; para cenas especiales y grupos, reserva tu mesa.',
    cta: 'Reservar mesa',
    note: 'Las reservas de mesa y menús para grupos se cotizan al momento.',
  },

  work: {
    eyebrow: 'Espacios de trabajo',
    title: 'Reuniones, foco y eventos sin cambiar de edificio',
    items: [
      {
        motivo: 'business' as Motivo,
        name: 'Business Center',
        text: 'Sala equipada para reuniones de negocio, presentaciones y videollamadas.',
        tag: 'Con reserva',
        image: 'business',
        cta: 'Reservar',
      },
      {
        motivo: 'coworking' as Motivo,
        name: 'Salas Coworking',
        text: 'Puestos de trabajo por horas o por día, con buena luz y conexión estable.',
        tag: 'Con reserva',
        image: 'coworking',
        cta: 'Reservar',
      },
      {
        motivo: 'evento' as Motivo,
        name: 'Salones de eventos',
        text: 'Capacitaciones, lanzamientos y celebraciones con servicio del restaurante.',
        tag: 'Cotización personalizada',
        image: 'salones',
        cta: 'Cotizar evento',
      },
    ],
  },

  wellness: {
    eyebrow: 'Bienestar',
    title: 'Para soltar el día',
    text: 'Espacios exclusivos para huéspedes.',
    items: [
      { icon: 'fa-solid fa-water-ladder', name: 'Piscina', text: 'Exclusiva para huéspedes' },
      { icon: 'fa-solid fa-spa', name: 'Baño turco', text: 'Exclusivo para huéspedes' },
      { icon: 'fa-solid fa-dumbbell', name: 'Gimnasio', text: 'Exclusivo para huéspedes' },
      { icon: 'fa-solid fa-square-parking', name: 'Parqueadero', text: 'Para tu vehículo' },
    ],
  },

  terrace: {
    eyebrow: 'La terraza',
    title: 'Noches que se recuerdan',
    text: 'Cenas para dos, aniversarios y brindis sobre las luces de Machala.',
    images: [
      { name: 'terraza-1', alt: 'Pareja brindando en la terraza de noche' },
      { name: 'rest-sangria', alt: 'Copas de sangría y manos entrelazadas' },
      { name: 'terraza-4', alt: 'Pareja de pie con copas en la terraza', tall: true },
      { name: 'rest-postre', alt: 'Volcán de chocolate con helado' },
      { name: 'terraza-2', alt: 'Cena para dos en la terraza' },
      { name: 'rest-cocteles', alt: 'Cocteles de la casa', tall: true },
      { name: 'terraza-3', alt: 'Pareja compartiendo la cena con la ciudad de fondo' },
    ],
  },

  location: {
    eyebrow: 'Ubicación',
    title: 'En el centro de todo',
    cta: 'Cómo llegar',
    receptionNote: 'Para huéspedes y visitantes',
    emailNote: 'Reservas y cotizaciones',
    mapTitle: 'Mapa: Veuxor Executive Hotel en Juan Montalvo y Bolívar, Machala',
  },

  booking: {
    title: 'Solicitar reserva',
    motivos: [
      { value: 'alojamiento', label: 'Habitación', icon: 'fa-solid fa-bed' },
      { value: 'restaurante', label: 'Mesa', icon: 'fa-solid fa-utensils' },
      { value: 'business', label: 'Business Center', icon: 'fa-solid fa-briefcase' },
      { value: 'coworking', label: 'Coworking', icon: 'fa-solid fa-laptop' },
      { value: 'evento', label: 'Evento', icon: 'fa-solid fa-champagne-glasses' },
    ] as { value: Motivo; label: string; icon: string }[],
    steps: ['Fechas', 'Detalles', 'Tus datos'],
    // Pedidos de un toque en el paso "Tus datos": viajan en el mensaje de WhatsApp.
    extras: {
      alojamiento: [
        'Llego tarde (después de las 22h)',
        'Factura a empresa',
        'Cama adicional',
        'Ocasión especial',
        'Parqueadero',
      ],
      restaurante: ['Cumpleaños', 'Aniversario', 'Mesa en la terraza', 'Opción vegetariana'],
      business: ['Proyector', 'Coffee break', 'Factura a empresa'],
      coworking: ['Día completo', 'Medio día', 'Factura a empresa'],
      evento: ['Coffee break', 'Almuerzo o cena', 'Proyector y sonido', 'Factura a empresa'],
    } as Record<Motivo, string[]>,
    fields: {
      nombre: 'Nombre y apellido',
      telefono: 'Teléfono / WhatsApp',
      correo: 'Correo (opcional)',
      nota: 'Comentario (opcional)',
      extras: '¿Algo más? Toca lo que necesites',
      resumen: 'Tu solicitud',
      cambiar: 'Cambiar',
    },
    send: 'Enviar por WhatsApp',
    sendNote: 'Se abre WhatsApp con tu solicitud lista. Te confirmamos disponibilidad y tarifa.',
  },
}

export function whatsappLink(
  message = 'Hola, quiero información sobre Veuxor Executive Hotel',
): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}
