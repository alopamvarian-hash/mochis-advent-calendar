/* =====================================================================
   CONTENIDO DE LOS 24 DÍAS  (aquí es donde editas las sorpresas)
   ---------------------------------------------------------------------
   Cada día es un bloque entre llaves { ... }. Solo cambia el texto
   que está entre comillas "...". No borres comillas, comas ni llaves.
   Para escribir varios párrafos, deja una línea vacía dentro del texto
   usando \n\n  (ejemplo: "Primer párrafo.\n\nSegundo párrafo.")

   TIPOS DISPONIBLES (campo "tipo"):
   carta             -> titulo, texto
   foto              -> titulo, imagen ("assets/images/foto1.jpg"), alt, texto
   galeria           -> titulo, imagenes (["assets/images/a.jpg","assets/images/b.jpg"]), texto
   audio             -> titulo, audio ("assets/audio/mensaje.mp3"), texto
   cancion           -> titulo, enlace ("https://..."), texto
   video             -> titulo, enlace ("https://..."), texto
   poema             -> titulo, texto (cada salto de línea = un verso)
   recuerdo          -> titulo, fecha ("Verano de 2024"), texto
   cupon             -> titulo, cupon ("Una cena a elección"), texto
   juego             -> titulo, texto, pregunta, opciones (["A","B","C"]),
                        correcta (0 es la primera opción, 1 la segunda...), acierto, fallo
   especial          -> titulo, destacado (frase grande), texto
   scrapbook         -> titulo, subtitulo, botonAbrir, principal, esquinas, texto, firma
   cuatro_regalos    -> titulo, intro, botonAbrir, sobres
   antes_de_nosotros -> titulo, intro, fotoPrincipal, altFoto, momentos, cierre, firma
   first_time        -> titulo, artista, leyenda, imagenFondo, seccionCanciones, canciones
   nuestro_universo  -> titulo, mensajeBienvenida, botonIniciar, aciertoTexto, falloTexto,
                        preguntas, cierreTitulo, cierreTexto, firma, botonReiniciar

   Cuando termines un día, quita la línea  demo: true,  para que
   desaparezca el aviso de "contenido de demostración".
   ===================================================================== */

var DAYS = [
  { // DÍA 1
    tipo: "carta",
    titulo: "El comienzo de algo bonito",
    texto: "Hola, mi niña.\n\nSi estás leyendo esto, significa que acabas de abrir la primera ventanita de algo que preparé especialmente para ti.\n\nQuería que diciembre tuviera algo diferente. No quería limitarme a desearte una feliz Navidad cuando llegara el día 24. Quería acompañarte un poquito durante todo el camino.\n\nAsí que preparé 24 pequeñas sorpresas. Algunas son recuerdos, otras son palabras que quizás no te digo lo suficiente, algunas son tonterías que seguramente te harán reír y otras son pequeños pedacitos de lo mucho que significas para mí.\n\nNo tienes que hacer nada especial, no tienes que responder de ninguna manera ni sentirte obligada a nada. Simplemente quiero que tengas un rinconcito al que puedas venir cada día y encontrar algo bonito.\n\nPorque si algo quiero regalarte este diciembre, además de estas pequeñas sorpresas, es la certeza de que hay alguien que disfruta muchísimo coincidir contigo en esta vida.\n\nBienvenida a nuestro pequeño diciembre, mi Dalia.\n\nCon muchísimo cariño, tu Cat Noir."
  },
  { // DÍA 2
    tipo: "scrapbook",
    titulo: "Nuestro pequeño rincón",
    subtitulo: "Hay caminos que uno no planea, pero que termina eligiendo.",
    botonAbrir: "Abrir nuestros recuerdos",
    principal: "assets/images/day-2/foto-principal.jpg",
    alt: "Nuestro pequeño rincón",
    esquinas: [
      "assets/images/day-2/foto-esquina-1.jpg",
      "assets/images/day-2/foto-esquina-2.jpg",
      "assets/images/day-2/foto-esquina-3.jpg",
      "assets/images/day-2/foto-esquina-4.jpg"
    ],
    texto: "No somos caminos separados, tú eres mi camino.\n\nY siempre vas a ser mi camino\n\nSe que hay mil razones por las que no debemos estar juntos\n\nPero estoy harto de ellas\n\nEstoy harto de todas esas razones…\n\nBueno ahora te elijo.\n\nTe voy a seguir, te voy a seguir a todas partes,\n\nTe voy a seguir el resto de mi vida…",
    firma: "Con cariño, tu Cat Noir."
  },
  { // DÍA 3
    tipo: "foto",
    titulo: "Día 3",
    imagen: "assets/images/day-2/kiss.jpg",
    alt: "Día 3",
    texto: "esto se para mi bogaboo, mi lady, mi prrrincesa, mi ladybug"
  },
  { // DÍA 4
    tipo: "cuatro_regalos",
    titulo: "Cuatro pequeños regalos para ti",
    intro: "Preparé cuatro sorpresitas para ti. Abre cada sobre y descubre qué puedes canjear conmigo. No tienes que elegir uno solo... ¡los cuatro son tuyos!",
    botonAbrir: "Abrir mi carta",
    sobres: [
      {
        numero: "01",
        etiqueta: "Sesión de besos",
        titulo: "Vale por una sesión de besos",
        descripcion: "Una sesión de besos conmigo, sin prisas y con todos los mimos que quieras.",
        detalle: "Canjeable cuando tú quieras."
      },
      {
        numero: "02",
        etiqueta: "Día de Miraculous",
        titulo: "Vale por un día de Miraculous",
        descripcion: "Un día para disfrutar juntos de Miraculous, compartir teorías, reírnos y pasar tiempo juntos.",
        detalle: "Tú eliges cuándo hacemos nuestra maratón."
      },
      {
        numero: "03",
        etiqueta: "Chocolatada y panetones",
        titulo: "Vale por una chocolatada y panetones",
        descripcion: "Una chocolatada calentita, panetones y una tarde bonita contigo.",
        detalle: "Incluye compañía, mimos y una buena dosis de Navidad."
      },
      {
        numero: "04",
        etiqueta: "Papas teriyaki",
        titulo: "Vale por unas papas teriyaki",
        descripcion: "Unas deliciosas papitas teriyaki para disfrutar juntos.",
        detalle: "Porque sé que te gustan y quería incluirlas en tus regalos."
      }
    ]
  },
  { // DÍA 5
    tipo: "antes_de_nosotros",
    titulo: "Antes de ser nosotros",
    intro: "Una pequeña cápsula del tiempo con los pasos que nos acercaron antes de ser oficialmente pareja.",
    fotoPrincipal: "assets/images/day-2/foto-principal.jpg",
    altFoto: "Fotografía del recuerdo de Tobas",
    momentos: [
      {
        fecha: "Primer martes de ensayos",
        titulo: "Aquel primer martes de ensayos",
        texto: "Todo comenzó con aquella discusión del primer martes de ensayos. En ese momento no imaginaba que algo así terminaría acercándonos tanto. Aunque me molesté, aquella discusión fue uno de los primeros pasos para que empezáramos a encontrarnos de una manera diferente."
      },
      {
        fecha: "21 de septiembre",
        titulo: "Las primeras flores",
        texto: "Llegaron mis primeras flores para ti: varias rojas y una amarilla en el centro. Para entonces ya comenzabas a hacerme sentir algo especial. También llegó Born With a Broken Heart, de Damiano David, una canción que te dediqué porque empezabas a tocar algo dentro de mí."
      },
      {
        fecha: "Paso a paso",
        titulo: "Todo empezó a cambiar",
        texto: "Poco a poco llegaron más conversaciones, más cercanía, abrazos, besos y caricias. Sin darnos cuenta, estábamos construyendo algo que iba mucho más allá de nuestra amistad."
      },
      {
        fecha: "27 de septiembre",
        titulo: "Tobas",
        texto: "Después de aquel baile de Tobas llegó ese beso. Para mí significó muchísimo: fue el momento en que todo lo que veníamos sintiendo comenzó a convertirse en nuestra historia.",
        destacarFoto: true
      },
      {
        fecha: "Antes de todo eso",
        titulo: "Nuestro primer beso",
        texto: "Y antes de todo eso, también estuvo aquel primer beso en la esquina de tu casa. Todavía éramos amigos, teníamos muchísimo amor por descubrir y no sabíamos qué nos esperaba."
      }
    ],
    cierre: "Hoy miro aquella fotografía y no veo solamente una noche. Veo todo el camino que nos trajo hasta aquí. Qué bonito fue encontrarte y qué bonito sigue siendo elegirte.",
    firma: "Tu Cat Noir."
  },
  { // DÍA 6
    tipo: "first_time",
    titulo: "The First Time",
    artista: "Damiano David",
    leyenda: "«Porque contigo esos pequeños miedos se vuelven en pequeños sueños que quiero cumplir contigo... por primera vez...»",
    imagenFondo: "assets/images/day-2/the-first-time.jpg",
    seccionCanciones: "Dos canciones para ti",
    canciones: [
      {
        titulo: "The First Time",
        artista: "Damiano David",
        enlace: "https://youtu.be/n1Hzf_is8tI",
        etiqueta: "Primera canción",
        botonEscuchar: "Ir a The First Time ♪"
      },
      {
        titulo: "Zombie Lady",
        artista: "Damiano David",
        enlace: "https://youtu.be/LP2nqXYwl6Q",
        etiqueta: "Segunda canción",
        botonEscuchar: "Ir a Zombie Lady ♪"
      }
    ]
  },
  { // DÍA 7
    tipo: "nuestro_universo",
    titulo: "¿Cuánto conoces nuestro pequeño universo?",
    mensajeBienvenida: "«Hoy tengo un pequeño reto para ti, mi Lady. Vamos a ver cuánto recuerdas de nuestra pequeña historia. ¿Preparada?»",
    botonIniciar: "Comenzar el juego",
    aciertoTexto: "¡Correcto, mi Lady!",
    falloTexto: "¡Casi, mi Lady! Vamos con la siguiente",
    preguntas: [
      {
        pregunta: "¿Qué canción te dediqué cuando comenzabas a hacerme sentir algo especial?",
        opciones: [
          { letra: "A", texto: "The First Time" },
          { letra: "B", texto: "Born With a Broken Heart" },
          { letra: "C", texto: "Zombie Lady" },
          { letra: "D", texto: "I Wanna Be Your Slave" }
        ],
        correcta: 1
      },
      {
        pregunta: "¿Qué flores te regalé aquel 21 de septiembre?",
        opciones: [
          { letra: "A", texto: "Rosas completamente amarillas" },
          { letra: "B", texto: "Tulipanes blancos" },
          { letra: "C", texto: "Varias flores rojas y una amarilla en el centro" },
          { letra: "D", texto: "Un ramo de flores blancas" }
        ],
        correcta: 2
      },
      {
        pregunta: "¿Después de qué baile llegó aquel beso del 27 de septiembre?",
        opciones: [
          { letra: "A", texto: "Vals" },
          { letra: "B", texto: "Tobas" },
          { letra: "C", texto: "Tinku" },
          { letra: "D", texto: "Caporales" }
        ],
        correcta: 1
      },
      {
        pregunta: "¿Qué personaje de Miraculous representa a tu Gonza?",
        opciones: [
          { letra: "A", texto: "Carapace" },
          { letra: "B", texto: "Viperion" },
          { letra: "C", texto: "Cat Noir" },
          { letra: "D", texto: "Hawk Moth" }
        ],
        correcta: 2
      },
      {
        pregunta: "¿Qué canción también forma parte de las dedicatorias musicales del día 6?",
        opciones: [
          { letra: "A", texto: "Zombie Lady" },
          { letra: "B", texto: "Beggin'" },
          { letra: "C", texto: "Coraline" },
          { letra: "D", texto: "Gossip" }
        ],
        correcta: 0
      }
    ],
    cierreTitulo: "¡Terminaste nuestro pequeño reto!",
    cierreTexto: "«No importa cuántas respuestas acertaste. Hay cosas de nuestra historia que no necesitan preguntas ni respuestas. Me basta con seguir escribiéndolas contigo».",
    firma: "Tu Cat Noir.",
    botonReiniciar: "Volver a jugar"
  },
  { // DÍA 8
    dia: 8,
    tipo: "abrazo-lady",
    titulo: "Un lugar donde puedes ser tú",
    inscripcion: "Para mi Lady",
    frasePrincipal: "No tienes que estar bien para sentirte querida",
    texto: [
      "A veces sientes que tienes que tener todo bajo control, sonreír aunque por dentro estés cansada o cargar con días pesados en silencio. Aquí no hace falta nada de eso.",
      "Este rincón es tuyo tal como estés hoy: con tus dudas, con tus días grises, con tus silencios o con tus ganas de que alguien simplemente te abrace sin hacer preguntas.",
      "No tienes que ganarte mi cariño ni demostrar que puedes con todo. Te quiero en tus días brillantes y también en los que solo quieres respirar y soltar el peso."
    ],
    firma: "Tu Cat Noir. 🐈‍⬛",
    botonAbrazo: "Necesito un abrazo",
    respuestaAbrazo: "Solicitud recibida. Tu Cat Noir ha sido notificado. Abrazo aprobado, duración: hasta que tú quieras. ❤️"
  },
  { // DÍA 9
    tipo: "carta", demo: true,
    titulo: "Una carta (demo)",
    texto: "Escribe aquí tu carta.\n\nPuedes usar varios párrafos."
  },
  { // DÍA 10
    tipo: "audio", demo: true,
    titulo: "Un audio (demo)",
    audio: "",
    texto: "Graba un mensaje de voz, guárdalo en assets/audio/ y escribe su ruta en \"audio\"."
  },
  { // DÍA 11
    tipo: "galeria", demo: true,
    titulo: "Una galería (demo)",
    imagenes: [],
    texto: "Añade varias rutas de fotos dentro de los corchetes."
  },
  { // DÍA 12
    tipo: "video", demo: true,
    titulo: "Un vídeo (demo)",
    enlace: "https://www.youtube.com/",
    texto: "Pega el enlace de un vídeo y escribe unas palabras."
  },
  { tipo: "carta", demo: true, titulo: "Día 13 (demo)", texto: "Escribe aquí tu mensaje del día 13." },
  { tipo: "poema", demo: true, titulo: "Día 14 (demo)", texto: "Un poema corto\npara este día." },
  { tipo: "cupon", demo: true, titulo: "Día 15 (demo)", cupon: "Escribe aquí tu cupón", texto: "Una nota divertida." },
  { tipo: "recuerdo", demo: true, titulo: "Día 16 (demo)", fecha: "Fecha del recuerdo", texto: "Cuenta un recuerdo." },
  { tipo: "foto", demo: true, titulo: "Día 17 (demo)", imagen: "", alt: "", texto: "Una foto y unas palabras." },
  { tipo: "especial", demo: true, titulo: "Día 18 (demo)", destacado: "Una frase grande", texto: "Y unas palabras más." },
  { tipo: "cancion", demo: true, titulo: "Día 19 (demo)", enlace: "https://www.youtube.com/", texto: "Otra canción vuestra." },
  { tipo: "juego", demo: true, titulo: "Día 20 (demo)", texto: "Otro quiz.", pregunta: "¿Cuántas ventanitas tiene este calendario?", opciones: ["12", "24", "31"], correcta: 1, acierto: "¡Exacto!", fallo: "Cuéntalas otra vez 😉" },
  { tipo: "carta", demo: true, titulo: "Día 21 (demo)", texto: "Escribe aquí el mensaje del día 21." },
  { tipo: "galeria", demo: true, titulo: "Día 22 (demo)", imagenes: [], texto: "Varias fotos juntas." },
  { tipo: "audio", demo: true, titulo: "Día 23 (demo)", audio: "", texto: "Un mensaje de voz." },
  { // DÍA 24
    tipo: "especial", demo: true,
    titulo: "Nochebuena (demo)",
    destacado: "Escribe aquí tu mensaje final",
    texto: "El último día merece la carta más especial."
  }
];