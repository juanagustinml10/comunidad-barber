/**
 * Datos editables del evento.
 *
 * El evento está en etapa de planificación: la fecha, la sede, la programación
 * y los invitados todavía no están confirmados. Este archivo concentra los
 * textos y datos de contacto para poder actualizarlos sin tocar los
 * componentes.
 */
export const EVENT = {
  name: 'Jornada de Barbería Contemporánea',
  shortName: 'Jornada de Barbería',
  kicker: 'Encuentro profesional',
  status: 'Próximamente',

  // Frase principal del hero. Se muestra en tres líneas fijas.
  headline: ['Mucho más que', 'una jornada', 'de barbería.'] as const,
  description: 'Un día para compartir, aprender y disfrutar el oficio.',

  // Textos breves de "Sobre el encuentro".
  about1:
    'Jornada de Barbería reúne a profesionales, estudiantes y apasionados del rubro en un mismo espacio.',
  about2:
    'Un día para intercambiar experiencias, aprender de otros y crecer juntos. La programación se irá confirmando.',

  // Texto breve de "La experiencia".
  experienceIntro:
    'Actividades, capacitaciones, intercambio de experiencias y networking. Todo en una misma jornada.',

  /**
   * Capacidad provisional, usada únicamente en el panel administrativo para
   * calcular los cupos disponibles. Ajustar cuando se confirme.
   */
  capacity: 200,

  whatsapp: '5493865587302',
  whatsappLabel: '+54 9 3865 587302',
  instagram: 'https://instagram.com/alexis_barberr06',
  instagramHandle: '@alexis_barberr06',

  // Datos del organizador y la localidad.
  organizer: 'Alexis Campos',
  location: 'Aguilares, Tucumán',
} as const
