const DAYS = [
  {
    type: 'letter',
    tag: 'Día 1 · 1 de diciembre',
    title: 'El inicio de nuestro diciembre',
    body: [
      'Mi niña, empieza diciembre y quería que tuvieras un rincón cálido esperándote cada día.',
      'Gracias por cada momento compartido y por hacer que los días se sientan más ligeros contigo.',
      'Con mucho cariño,\nTu Cat Noir. 🐈‍⬛'
    ]
  },
  {
    type: 'scrapbook',
    tag: 'Día 2 · 2 de diciembre',
    title: 'Nuestros pequeños recuerdos',
    subtitle: 'Un rincón guardado para volver a mirar lo bonito que hemos construido.'
  },
  {
    type: 'poem',
    tag: 'Día 3 · 3 de diciembre',
    title: 'Entre luces de invierno',
    body: [
      'Cae la noche azul y fría,',
      'brilla el hielo en su quietud,',
      'y en medio de tanta calma,',
      'mi lugar favorito eres tú.'
    ]
  },
  {
    type: 'coupon',
    tag: 'Día 4 · 4 de diciembre',
    title: 'Un vale especial para ti',
    couponTitle: 'Vale por una tarde de mimos y película',
    body: [
      'Canjeable cuando tú lo decidas, sin prisa y con tu bebida favorita.'
    ]
  },
  {
    type: 'letter',
    tag: 'Día 5 · 5 de diciembre',
    title: 'Lo que admiro de ti',
    body: [
      'Me encanta tu forma de ver el mundo, tu autenticidad y la manera tan tuya de sentir las cosas.',
      'Hoy solo quería recordarte lo valiosa que eres tal como eres.'
    ]
  },
  {
    type: 'letter',
    tag: 'Día 6 · 6 de diciembre',
    title: 'Un respiro en medio del mes',
    body: [
      'Si hoy el día va rápido o pesa un poquito, haz una pausa aquí.',
      'Este espacio es tuyo para descansar y sentirte acompañada.'
    ]
  },
  {
    type: 'quiz',
    tag: 'Día 7 · 7 de diciembre',
    title: 'Nuestro pequeño universo',
    welcomeMessage: 'Cinco preguntas pequeñas para celebrar lo que compartimos.',
    questions: [
      {
        q: '¿Qué nos hace reír casi sin darnos cuenta?',
        opts: ['Nuestras ocurrencias', 'El clima frío', 'Madrugar', 'Las filas largas'],
        right: 0,
        okMsg: 'Siempre encontramos la forma de sacarnos una sonrisa.',
        softMsg: 'Casi, pero nuestras ocurrencias tienen un lugar especial.'
      },
      {
        q: '¿Qué no puede faltar en un buen plan juntos?',
        opts: ['Prisa por todo', 'Buena compañía y charla', 'Silencio incómodo', 'Alarmas sonando'],
        right: 1,
        okMsg: 'Estar juntos ya hace que el plan valga la pena.',
        softMsg: 'Lo mejor siempre es la compañía y el rato compartido.'
      },
      {
        q: '¿Cómo se siente este rincón de diciembre?',
        opts: ['Cercano y cálido', 'Lejano', 'Apurado', 'Vacío'],
        right: 0,
        okMsg: 'Hecho con cariño para acompañarte este mes.',
        softMsg: 'La idea es que se sienta cercano y cálido.'
      },
      {
        q: '¿Qué vale más en los días complicados?',
        opts: ['Fingir que nada pasa', 'Apoyo y comprensión', 'Estar solos', 'Ignorarlo'],
        right: 1,
        okMsg: 'Acompañarnos con sinceridad siempre ayuda.',
        softMsg: 'El apoyo y la comprensión marcan la diferencia.'
      },
      {
        q: '¿Quién te manda este saludo de invierno?',
        opts: ['Un visitante del norte', 'Tu Cat Noir', 'Un pingüino distraído', 'El viento de diciembre'],
        right: 1,
        okMsg: '¡Exacto! Siempre cerquita para acompañarte.',
        softMsg: 'Por aquí anda tu Cat Noir mandándote un saludo.'
      }
    ],
    resultTitle: 'Un recorrido muy nuestro',
    resultFooter: 'Con mucho cariño,\nTu Cat Noir. 🐈‍⬛'
  },
  {
    type: 'abrazo-lady',
    tag: 'Día 8 · 8 de diciembre',
    title: 'Un lugar donde puedes ser tú',
    envelopeLabel: 'Para mi Lady',
    headline: 'No tienes que estar bien para sentirte querida',
    body: [
      'Mi Lady:',
      'Quiero que recuerdes algo, especialmente en esos días en los que ni tú misma sabes cómo te sientes.',
      'No importa si hoy estás feliz, si estás estresada, si algo te hizo enojar, si estás triste o si simplemente tienes uno de esos días en los que nada parece salir bien. No tienes que esconderlo conmigo, ni fingir una sonrisa, ni sentir que debes estar bien todo el tiempo.',
      'Quiero que puedas ser tú, con todas tus emociones, tus días bonitos y también los complicados. Si necesitas hablar, quiero escucharte. Si necesitas desahogarte, aquí tienes a alguien que te acompañará. Y si no quieres decir nada, también puedo quedarme a tu lado en silencio.',
      'No siempre voy a tener las palabras perfectas ni podré solucionar todo lo que te pase, pero sí quiero que sepas que voy a apoyarte, que voy a escucharte y que nunca tienes que sentir vergüenza por necesitar un poquito de cariño.',
      'Y, por supuesto, los abrazos están disponibles siempre que los quieras. Todos los que necesites, sin límite de existencias. Aunque debo admitir que tienen una condición: puedes solicitarlos con tus berrinchitos, que aparentemente los hacen todavía más adorables. Jijijiji.',
      'No tienes que ser una versión distinta de ti para que quiera estar contigo. Me gusta poder conocerte tal como eres.',
      'Así que, cuando el mundo se ponga un poquito pesado, recuerda que aquí tienes unos brazos dispuestos a recibirte.'
    ],
    signature: 'Con mucho cariño,\nTu Cat Noir. 🐈‍⬛',
    hugButtonLabel: 'Necesito un abrazo',
    hugResponse: 'Solicitud recibida. Tu Cat Noir ha sido notificado. Abrazo aprobado, duración: hasta que tú quieras. ❤️'
  },
  {
    type: 'letter',
    tag: 'Día 9 · 9 de diciembre',
    title: 'Pequeñas luces',
    body: ['Seguimos avanzando en diciembre, un día a la vez.']
  },
  {
    type: 'letter',
    tag: 'Día 10 · 10 de diciembre',
    title: 'A tu ritmo',
    body: ['No hay prisa; cada día tiene su propio encanto.']
  },
  {
    type: 'letter',
    tag: 'Día 11 · 11 de diciembre',
    title: 'Pensando en ti',
    body: ['Un saludo suave para acompañarte hoy.']
  },
  {
    type: 'letter',
    tag: 'Día 12 · 12 de diciembre',
    title: 'Noche de invierno',
    body: ['Que la calma te rodee en esta etapa del mes.']
  },
  {
    type: 'letter',
    tag: 'Día 13 · 13 de diciembre',
    title: 'Casi a mitad de diciembre',
    body: ['Gracias por seguir abriendo estas ventanitas.']
  },
  {
    type: 'letter',
    tag: 'Día 14 · 14 de diciembre',
    title: 'Un detalle tranquilo',
    body: ['Hoy solo un recordatorio de lo mucho que importas.']
  },
  {
    type: 'letter',
    tag: 'Día 15 · 15 de diciembre',
    title: 'Mitad del camino',
    body: ['Llegamos a la mitad de diciembre con buenos momentos.']
  },
  {
    type: 'letter',
    tag: 'Día 16 · 16 de diciembre',
    title: 'Copos y estrellas',
    body: ['Un instante sereno en medio de la rutina.']
  },
  {
    type: 'letter',
    tag: 'Día 17 · 17 de diciembre',
    title: 'Siempre presente',
    body: ['Aquí sigo, acompañándote en cada paso.']
  },
  {
    type: 'letter',
    tag: 'Día 18 · 18 de diciembre',
    title: 'Calidez en el frío',
    body: ['Un abrazo de invierno para este día.']
  },
  {
    type: 'letter',
    tag: 'Día 19 · 19 de diciembre',
    title: 'Cada vez más cerca',
    body: ['Los días avanzan y seguimos sumando instantes.']
  },
  {
    type: 'letter',
    tag: 'Día 20 · 20 de diciembre',
    title: 'Veinte ventanitas',
    body: ['Ya son veinte días compartidos en este calendario.']
  },
  {
    type: 'letter',
    tag: 'Día 21 · 21 de diciembre',
    title: 'Inicio del invierno',
    body: ['Que este día te traiga paz y sonrisas.']
  },
  {
    type: 'letter',
    tag: 'Día 22 · 22 de diciembre',
    title: 'Recta final',
    body: ['Muy cerca de las fiestas, guardando lo mejor.']
  },
  {
    type: 'letter',
    tag: 'Día 23 · 23 de diciembre',
    title: 'Un día antes',
    body: ['Gracias por hacer especial este diciembre.']
  },
  {
    type: 'letter',
    tag: 'Día 24 · 24 de diciembre',
    title: 'Noche especial',
    body: ['Llegamos al cierre del calendario con todo mi cariño.']
  }
];