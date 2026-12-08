24 PEQUEÑOS MOTIVOS PARA SONREÍR - Calendario de Adviento 2026
==============================================================

CONTENIDO DE LA CARPETA
  index.html   La página (no hace falta tocarla).
  styles.css   Colores y diseño.
  script.js    Funcionamiento (fechas, sobres, nieve, música).
  content.js   AQUÍ EDITAS LAS SORPRESAS de los 24 días.
  assets/images/  Tus fotos (.jpg/.png).
  assets/audio/   Tus audios (.mp3).

1) ABRIR EN VISUAL STUDIO CODE
  - Descomprime el ZIP (clic derecho > Extraer todo).
  - Abre VS Code > Archivo > Abrir carpeta > elige "advent-calendar".
  - A la izquierda verás los archivos. Haz clic en content.js para editar.

2) VERLO EN CHROME
  - Doble clic en index.html (o clic derecho > Abrir con > Chrome).
  - Tras cada cambio: guarda (Ctrl+S) y refresca Chrome (F5).
  - PARA PROBAR DÍAS FUTUROS (solo tú): añade al final de la dirección
    ?preview=10  (abre hasta el día 10) o ?preview=24 (todos).
    Ejemplo local: .../index.html?preview=24
    Con Netlify: https://tu-sitio.netlify.app/?preview=24
    OJO: ella también podría hacerlo si conoce el truco (ver "Limitaciones").

3) CAMBIAR EL CONTENIDO DE LOS DÍAS
  - En content.js cada día es un bloque { ... }. Cambia solo lo que está
    entre comillas. Las instrucciones y tipos disponibles están arriba
    del archivo (carta, foto, galería, audio, canción, vídeo, poema,
    recuerdo, cupón, juego, mensaje especial).
  - Cuando termines un día, borra la línea "demo: true," de ese día.
  - Cuidado: no borres comillas ni comas. Si algo deja de funcionar,
    revisa la coma al final de cada bloque (menos el último).

4) AÑADIR FOTOS Y AUDIOS
  - Copia la foto a assets/images/ (nombre sin espacios ni tildes,
    ej.: playa.jpg). Mejor si pesa menos de 1 MB.
  - En el día elegido escribe:  imagen: "assets/images/playa.jpg",
  - Audios: copia el .mp3 a assets/audio/ y escribe:
    audio: "assets/audio/mensaje.mp3",
  - Canciones y vídeos: pega el enlace (YouTube, Spotify...) en "enlace".

5) PUBLICAR GRATIS EN NETLIFY
  - Entra en https://app.netlify.com/drop e inicia sesión (gratis).
  - Arrastra la CARPETA "advent-calendar" completa a la zona indicada.
  - En unos segundos aparece una dirección (algo.netlify.app).
  - Para cambiarle el nombre: Site configuration > Change site name.
  - Para actualizar contenido: pestaña Deploys y arrastra de nuevo la carpeta.

6) COMPARTIR POR WHATSAPP
  - Copia la dirección de Netlify y envíala por WhatsApp.
  - Conviene que ella la abra en el móvil. Si lo prefieres, usa en
    Netlify un nombre corto y bonito para que el enlace sea fácil.

LIMITACIONES (importante, sin letra pequeña)
  - Es una página estática: todo el contenido viaja al navegador de ella.
    Cualquiera que sepa "Ver código fuente" puede leer los mensajes
    futuros, aunque estén bloqueados en pantalla.
  - La fecha se calcula en zona horaria de Bolivia (UTC-4) a partir del
    reloj del dispositivo. Si se cambia la hora del móvil/PC, se podrían
    abrir días antes. NO existe protección real contra eso sin servidor.
  - Los días "abiertos" y el progreso se guardan en el propio navegador;
    si borra los datos del navegador o cambia de dispositivo, se reinician.
  - Consejo práctico: si quieres secreto real, añade cada día su contenido
    en content.js y vuelve a publicar justo ese día.
  - La música ambiental se genera en el navegador (no usa archivos) y
    solo suena si ella pulsa el botón "Música".
  - Proyecto de fans: no es un producto oficial de Miraculous.
