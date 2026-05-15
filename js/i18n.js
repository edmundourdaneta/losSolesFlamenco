/* ════════════════════════════════════════════════════════════════════
   LOS SOLES · i18n
   English ↔ Spanish translation map + toggle controller.

   Markup convention:
     data-i18n="key"        → replaces textContent
     data-i18n-html="key"   → replaces innerHTML (for fragments with <em>/<br>)
     data-i18n-attr="key:attr,key:attr"  → replaces named attributes
   ════════════════════════════════════════════════════════════════════ */

const I18N = {
  /* — Navigation — */
  'nav.collective':   { en: 'The Collective',  es: 'El Colectivo' },
  'nav.experiences':  { en: 'Experiences',     es: 'Experiencias' },
  'nav.artists':      { en: 'Artists',         es: 'Artistas' },
  'nav.gallery':      { en: 'Gallery',         es: 'Galería' },
  'nav.voices':       { en: 'Voices',          es: 'Reseñas' },
  'nav.contact':      { en: 'Contact',         es: 'Contacto' },
  'nav.enquire':      { en: 'Enquire',         es: 'Reservar' },
  'nav.openMenu':     { en: 'Open menu',       es: 'Abrir menú' },

  /* — Preloader — */
  'preloader.tagline': { en: 'Tablao Flamenco', es: 'Tablao Flamenco' },

  /* — Hero — */
  'hero.eyebrow': {
    en: 'Tablao Flamenco · Andalucía',
    es: 'Tablao Flamenco · Andalucía'
  },
  'hero.title':   {
    en: '<span class="line"><span>An evening of</span></span><span class="line"><em>fire</em>,<span>&nbsp;woven from</span></span><span class="line"><span>the threads of</span> <em>Andalucía</em>.</span>',
    es: '<span class="line"><span>Una noche de</span></span><span class="line"><em>fuego</em>,<span>&nbsp;tejida con</span></span><span class="line"><span>los hilos de</span> <em>Andalucía</em>.</span>'
  },
  'hero.lead':    {
    en: 'A small ensemble. The unguarded grain of a tradition lived from the inside — delivered with the precision and momentum of a living tradition to your hotel, wedding, or private evening.',
    es: 'Un cuadro pequeño. La verdad sin adornos de una tradición vivida desde dentro — llevada con la precisión y el ímpetu de una tradición viva a su hotel, su boda o su velada privada.'
  },
  'hero.cta1': { en: 'Book the experience', es: 'Reservar la experiencia' },
  'hero.cta2': { en: 'Watch the film',      es: 'Ver el film' },
  'hero.meta2.k': { en: 'Ensemble', es: 'Cuadro' },
  'hero.meta2.v': { en: 'Cante · Guitarra · Baile', es: 'Cante · Guitarra · Baile' },
  'hero.meta3.k': { en: 'Format',   es: 'Formato' },
  'hero.meta3.v': { en: '60–90 min · Shaped to the room',
                    es: '60–90 min · Hecho a la sala' },
  'hero.scroll':  { en: 'Scroll', es: 'Desliza' },

  /* — About — */
  'about.kicker': { en: '·  01 · The Collective', es: '·  01 · El Colectivo' },
  'about.title':  {
    en: 'Born of <em>duende</em>, <br/>carried with care.',
    es: 'Nacidos del <em>duende</em>,<br/>llevados con cuidado.'
  },
  'about.lede':   {
    en: 'Los Soles is a small collective of flamenco artists from Sevilla, Jerez and Cádiz — assembled to invoke the electricity of a private tablao and the rigor of high culture.',
    es: 'Los Soles es un pequeño colectivo de artistas flamencos de Sevilla, Jerez y Cádiz — reunidos para invocar la electricidad de un tablao privado y el rigor de la alta cultura'
  },
  'about.p1': {
    en: 'The work began at home, in late-night sessions, and now travels by invitation — to hotels, private estates and cultural evenings. Every performance is shaped for the room: the repertoire, the staging, the light, the length. Art that burns in close quarters.',
    es: 'El trabajo comenzó en casa, en sesiones de madrugada, y hoy viaja por invitación — a hoteles, fincas privadas y veladas culturales. Cada actuación se moldea para la sala: el repertorio, la puesta en escena, la luz, la duración. Arte que quema en la corta distancia.'
  },
  'about.p2': {
    en: 'We do not perform <em>flamenco for tourists</em>. We bring the form home to itself — and invite your guests to witness it.',
    es: 'No hacemos <em>flamenco para turistas</em>. Devolvemos el género a su raíz — e invitamos a sus huéspedes a presenciarlo.'
  },
  'about.fact1.k': { en: 'Ensemble',  es: 'Cuadro' },
  'about.fact1.v': { en: 'Cante · Guitarra · <em>Baile</em>',
                     es: 'Cante · Guitarra · <em>Baile</em>' },
  'about.fact2.k': { en: 'Programme', es: 'Programa' },
  'about.fact2.v': { en: '60–90 minutes', es: '60–90 minutos' },
  'about.fact3.k': { en: 'Spoken in', es: 'Idiomas' },
  'about.fact3.v': { en: 'Español · English', es: 'Español · English' },
  'about.sign':  { en: 'Sole · Artistic Direction', es: 'Sole · Dirección Artística' },
  'about.plate.cap': {
    en: 'Plate I &nbsp;·&nbsp; <em>El toque</em>',
    es: 'Lámina I &nbsp;·&nbsp; <em>El toque</em>'
  },

  /* — Services — */
  'svc.kicker': { en: '·  02 · Experiences', es: '·  02 · Experiencias' },
  'svc.title':  {
    en: 'Seven occasions, <em>one craft</em>.',
    es: 'Siete ocasiones, <em>un mismo oficio</em>.'
  },
  'svc.lead':   {
    en: 'Each production is shaped around the room, the hour and the audience — from an intimate cocktail prelude to a full evening programme.',
    es: 'Cada producción se moldea según la sala, la hora y el público — desde un preludio íntimo en el cóctel hasta un programa completo de noche.'
  },
  'svc.1.title':  { en: 'Hotel Performances', es: 'Hoteles' },
  'svc.1.blurb':  {
    en: 'Residencies and one-night soirées for boutique houses, lobby concerts, and rooftop nocturnos.',
    es: 'Residencias y veladas únicas para hoteles boutique, conciertos de lobby y nocturnos en azotea.'
  },
  'svc.1.detail': {
    en: 'From a discreet trio at golden hour to the full <em>cuadro</em> after dinner.',
    es: 'Desde un trío discreto al atardecer hasta el <em>cuadro</em> completo tras la cena.'
  },
  'svc.2.title':  { en: 'Corporate Events', es: 'Eventos Corporativos' },
  'svc.2.blurb':  {
    en: 'Galas, conferences and brand activations that need an arrival moment of genuine art.',
    es: 'Galas, congresos y activaciones de marca que necesitan un momento de arte genuino.'
  },
  'svc.2.detail': {
    en: 'Scaled from a 20-minute opener to a 90-minute headline.',
    es: 'Desde una apertura de 20 minutos hasta un cabeza de cartel de 90.'
  },
  'svc.3.title':  { en: 'Weddings', es: 'Bodas' },
  'svc.3.blurb':  {
    en: 'A guitar serenade at the ceremony, a vibrant sevillana under the stars.',
    es: 'Una serenata de guitarra en la ceremonia, unas sevillanas vibrantes bajo las estrellas.'
  },
  'svc.3.detail': {
    en: 'Choreographed to the couple — entrance, first dance, encore.',
    es: 'Coreografiada para la pareja — entrada, primer baile, bis.'
  },
  'svc.4.title':  { en: 'Private Luxury Events', es: 'Eventos Privados de Lujo' },
  'svc.4.blurb':  {
    en: 'Yachts, villas, country estates — intimate audiences who expect the unrepeatable.',
    es: 'Yates, villas, fincas — públicos íntimos que esperan lo irrepetible.'
  },
  'svc.4.detail': {
    en: 'NDA-bound. Logistics handled by a dedicated production lead.',
    es: 'Con NDA. Logística a cargo de un responsable de producción dedicado.'
  },
  'svc.5.title':  { en: 'Flamenco Shows', es: 'Espectáculos Flamencos' },
  'svc.5.blurb':  {
    en: 'Traditional <em>tablao</em> programmes — soleá, alegrías, bulería — staged for theatres and venues.',
    es: 'Programas tradicionales de <em>tablao</em> — soleá, alegrías, bulería — para teatros y salas.'
  },
  'svc.5.detail': {
    en: 'Stage, sound and light specs delivered turnkey on request.',
    es: 'Especificaciones de escenario, sonido y luz entregadas llave en mano si se pide.'
  },
  'svc.6.title':  { en: 'Cultural Experiences', es: 'Experiencias Culturales' },
  'svc.6.blurb':  {
    en: 'Lecture-performances and masterclasses for museums, embassies and cultural institutions.',
    es: 'Conferencias-actuación y clases magistrales para museos, embajadas e instituciones.'
  },
  'svc.6.detail': {
    en: 'Bilingual presentation (ES / EN, FR on request).',
    es: 'Presentación bilingüe (ES / EN, FR bajo petición).'
  },
  'svc.7.title':  { en: 'Touring Productions', es: 'Producciones en Gira' },
  'svc.7.blurb':  {
    en: 'Multi-city runs, with full technical rider, advance team and travel coordination.',
    es: 'Giras multi-ciudad con rider técnico completo, equipo de avanzada y coordinación de viaje.'
  },
  'svc.7.detail': {
    en: 'Per-diem, accommodation, ground & air managed end-to-end.',
    es: 'Dietas, alojamiento, tierra y aire gestionados de principio a fin.'
  },
  'svc.close.title': {
    en: 'Tell us what<br/>you’re imagining.',
    es: 'Cuéntenos lo que<br/>imagina.'
  },
  'svc.close.blurb': {
    en: 'If your occasion doesn’t fit a card on this page, write — we design new ones for every season.',
    es: 'Si su ocasión no encaja en ninguna tarjeta, escríbanos — diseñamos nuevas para cada temporada.'
  },

  /* — Why — */
  'why.kicker': { en: '·  03 · Why Los Soles', es: '·  03 · Por qué Los Soles' },
  'why.title':  {
    en: 'Built for rooms that <br/>do not <em>improvise</em>.',
    es: 'Pensados para salas que <br/>no <em>improvisan</em>.'
  },
  'why.1.t': { en: 'World-class musicians', es: 'Músicos de primer nivel' },
  'why.1.b': {
    en: 'Conservatory studied and <em>peña</em> raised. Each artist is at home in the old repertoire of Andalucía, and at ease with the technical brief of a careful production team.',
    es: 'Formados en conservatorio y criados en la <em>peña</em>. Cada artista se mueve en el repertorio viejo de Andalucía, y se entiende sin esfuerzo con el equipo técnico más cuidadoso.'
  },
  'why.2.t': { en: 'Quiet rigour', es: 'Rigor sereno' },
  'why.2.b': {
    en: 'We travel light. Our own riders, our own discipline. The work is rehearsed; the stage feels unrehearsed.',
    es: 'Viajamos ligeros. Nuestros propios riders, nuestra propia disciplina. El trabajo se ensaya; el escenario parece no ensayado.'
  },
  'why.3.t': { en: 'Tailored productions', es: 'Producciones a medida' },
  'why.3.b': {
    en: 'Programme, length, language, lighting, costume palette — chosen together, slowly, before we name a fee. Your evening becomes something only your guests have seen.',
    es: 'Programa, duración, idioma, iluminación, paleta de vestuario — elegidos junto a usted, sin prisa, antes de hablar de tarifa. Su velada termina siendo algo que sólo sus invitados han visto.'
  },
  'why.4.t': { en: 'Andalusian root', es: 'Raíz andaluza' },
  'why.4.b': {
    en: 'Soleá, seguiriya, bulería, tangos, alegrías. We play the canon as it is sung at home — not the simplified version made for export.',
    es: 'Soleá, seguiriya, bulería, tangos, alegrías. Tocamos el repertorio como se canta en casa — no la versión simplificada hecha para la exportación.'
  },
  'why.5.t': { en: 'Adaptable staging', es: 'Puesta adaptable' },
  'why.5.b': {
    en: 'A garden, a courtyard, a salon, a small theatre. Stage built, sound mixed, monitors set — by our team or yours, however you prefer to work.',
    es: 'Un jardín, un patio, un salón, un teatro pequeño. Escenario montado, sonido mezclado, monitores en su sitio — por nuestro equipo o el suyo, como prefiera trabajar.'
  },
  'why.6.t': { en: 'Hospitality-grade discretion', es: 'Discreción de alta hostelería' },
  'why.6.b': {
    en: 'Quiet load-in, NDAs as standard, no logos on our cases. Your guests notice the performance, not the production.',
    es: 'Carga silenciosa, NDA por defecto, sin logos en las maletas. Sus invitados perciben la actuación, no la producción.'
  },

  /* — Artists — */
  'art.kicker': { en: '·  04 · The Ensemble', es: '·  04 · El Cuadro' },
  'art.title':  {
    en: 'Multiple voices, <em>one breath</em>.',
    es: 'Múltiples voces, <em>un solo aliento</em>.'
  },
  'art.lead':   {
    en: 'The faces shown reflect the caliber and purity of our collective. The final ensemble for each evening is bespoke-curated for the occasion.',
    es: 'Los rostros mostrados reflejan el calibre y la pureza de nuestro colectivo. El elenco final de cada velada es seleccionado a medida para la ocasión.'
  },
  'art.1.role': { en: 'Cantaor', es: 'Cantaor' },
  'art.1.bio':  {
    en: 'A voice from Jerez de la Frontera, raised inside the cante of his family’s peña.',
    es: 'Una voz de Jerez de la Frontera, criada en el cante de la peña familiar.'
  },
  'art.1.sub':  { en: 'Cantaor · <em>El cante</em>', es: 'Cantaor · <em>El cante</em>' },
  'art.2.role': { en: 'Guitarra', es: 'Guitarra' },
  'art.2.bio':  {
    en: 'From Cádiz. He composes most of the company’s repertoire.',
    es: 'De Cádiz. Compone la mayor parte del repertorio de la compañía.'
  },
  'art.2.sub':  { en: 'Guitarra · <em>El toque</em>', es: 'Guitarra · <em>El toque</em>' },
  'art.4.role': { en: 'Bailaor', es: 'Bailaor' },
  'art.4.bio':  {
    en: 'Rooted in soleá and seguiriya. He speaks with his hands; the floor answers with his feet.',
    es: 'Arraigado en la soleá y la seguiriya. Habla con las manos; el suelo responde con los pies.'
  },
  'art.4.sub':  { en: 'Bailaor · <em>El baile</em>', es: 'Bailaor · <em>El baile</em>' },

  /* — Gallery — */
  'gal.kicker': { en: '·  05 · Stills', es: '·  05 · Imágenes' },
  'gal.title':  {
    en: 'Fragments of <em>the night</em>.',
    es: 'Fragmentos de <em>la noche</em>.'
  },
  'gal.lead':   {
    en: 'Quiet moments, gathered from recent engagements.',
    es: 'Momentos serenos, reunidos de actuaciones recientes.'
  },
  /* Tile labels */
  'gal.bul':  { en: 'Bulerías',  es: 'Bulerías' },
  'gal.pal':  { en: 'Palmas',    es: 'Palmas' },
  'gal.toq':  { en: 'El&nbsp;toque',  es: 'El&nbsp;toque' },
  'gal.sol':  { en: 'Soleá',     es: 'Soleá' },
  'gal.com':  { en: 'El&nbsp;compás', es: 'El&nbsp;compás' },
  'gal.conc': { en: 'Concierto', es: 'Concierto' },
  'gal.can':  { en: 'El&nbsp;cante',  es: 'El&nbsp;cante' },
  'gal.ale':  { en: 'Alegrías',  es: 'Alegrías' },
  /* Tile locations */
  'gal.l.and':     { en: 'Andalucía',     es: 'Andalucía' },
  'gal.l.estate':  { en: 'Private estate', es: 'Finca privada' },
  'gal.l.salon':   { en: 'Salon',         es: 'Salón' },
  'gal.l.sev':     { en: 'Sevilla',       es: 'Sevilla' },
  'gal.l.tablao':  { en: 'Tablao',        es: 'Tablao' },
  'gal.l.courty':  { en: 'Courtyard',     es: 'Patio' },
  'gal.l.jer':     { en: 'Jerez',         es: 'Jerez' },
  'gal.l.wedding': { en: 'Wedding',       es: 'Boda' },
  /* Lightbox captions */
  'gal.cap.bul':  { en: 'Bulerías · Andalucía',          es: 'Bulerías · Andalucía' },
  'gal.cap.pal':  { en: 'Palmas · Private estate',       es: 'Palmas · Finca privada' },
  'gal.cap.toq':  { en: 'El toque · Salon',              es: 'El toque · Salón' },
  'gal.cap.sol':  { en: 'Soleá · Sevilla',               es: 'Soleá · Sevilla' },
  'gal.cap.com':  { en: 'El compás · Tablao residency',  es: 'El compás · Residencia en tablao' },
  'gal.cap.conc': { en: 'Concierto · Courtyard',         es: 'Concierto · Patio' },
  'gal.cap.can':  { en: 'El cante · Jerez',              es: 'El cante · Jerez' },
  'gal.cap.ale':  { en: 'Alegrías · Wedding',            es: 'Alegrías · Boda' },

  /* — Video — */
  'vid.kicker': { en: '·  06 · The Film', es: '·  06 · El Film' },
  'vid.title':  {
    en: 'A few minutes <br/>of <em>Los Soles</em>.',
    es: 'Unos minutos <br/>con <em>Los Soles</em>.'
  },
  'vid.t1':     {
    en: '<em>Los Soles</em> · A short film',
    es: '<em>Los Soles</em> · Un cortometraje'
  },
  'vid.t2':     {
    en: 'In edit · Filmed across Andalucía',
    es: 'En edición · Rodado en Andalucía'
  },
  'vid.soon':   {
    en: 'Film coming soon — currently in final colour grade.',
    es: 'Film en camino — actualmente en etalonaje final.'
  },

  /* — Testimonials — */
  'testi.kicker': { en: '·  07 · Voices', es: '·  07 · Reseñas' },
  'testi.title':  {
    en: 'What stays in the room, <br/>after the <em>last note</em>.',
    es: 'Lo que queda en la sala <br/>tras la <em>última nota</em>.'
  },
  'testi.1.q': {
    en: 'They arrived early, started with sacred concentration, and played for an hour. When the music ended, no one moved for a long time. The final outburst was the true gift.',
    es: 'Llegaron temprano, empezaron con una concentración sagrada y tocaron durante una hora. Cuando la música cesó, nadie se movió en mucho tiempo. El estallido final fue el verdadero regalo.'
  },
  'testi.1.a': { en: 'A host',  es: 'Una anfitriona' },
  'testi.1.r': { en: 'Private evening · Andalucía',
                 es: 'Velada privada · Andalucía' },
  'testi.2.q': {
    en: 'We had asked for music for the cocktail hour. We received an evening. The next morning, the guests still spoke of nothing else.',
    es: 'Habíamos pedido música para el cóctel. Recibimos una velada. A la mañana siguiente, los invitados seguían hablando sólo de eso.'
  },
  'testi.2.a': { en: 'A couple', es: 'Una pareja' },
  'testi.2.r': { en: 'Wedding · Mediterranean coast',
                 es: 'Boda · Costa mediterránea' },
  'testi.3.q': {
    en: 'They understood the room before the room understood them. The performance felt as though it had always belonged there.',
    es: 'Entendieron la sala antes de que la sala los entendiera a ellos. La actuación parecía haber estado siempre allí.'
  },
  'testi.3.a': { en: 'A hotel director', es: 'Un director de hotel' },
  'testi.3.r': { en: 'Boutique hotel · Europe',
                 es: 'Hotel boutique · Europa' },
  'testi.4.q': {
    en: 'Tension behind the curtain. Fire in front of it.',
    es: 'Tensión tras la cortina. Fuego frente a ella.'
  },
  'testi.4.a': { en: 'A cultural programmer', es: 'Una programadora cultural' },
  'testi.4.r': { en: 'Cultural evening · Asia',
                 es: 'Velada cultural · Asia' },

  /* — Designed For — */
  'designed.kicker': { en: '·  08 · Designed for', es: '·  08 · Pensado para' },
  'designed.title':  {
    en: 'Rooms that <em>vibrate</em> with authenticity.',
    es: 'Salas que <em>vibran</em> con lo auténtico.'
  },
  'designed.1': { en: 'Luxury hotels',          es: 'Hoteles de lujo' },
  'designed.2': { en: 'Historic venues',        es: 'Lugares históricos' },
  'designed.3': { en: 'Destination weddings',   es: 'Bodas de destino' },
  'designed.4': { en: 'Rooftop gatherings',     es: 'Encuentros en azotea' },
  'designed.5': { en: 'Private estates',        es: 'Fincas privadas' },
  'designed.6': { en: 'Cultural evenings',      es: 'Veladas culturales' },
  'designed.7': { en: 'Boutique hospitality',   es: 'Hostelería boutique' },

  /* — Contact — */
  'contact.kicker': { en: '·  09 · Begin the conversation',
                       es: '·  09 · Empecemos la conversación' },
  'contact.title':  { en: 'Tell us your <br/>occasion.',
                       es: 'Cuéntenos su <br/>ocasión.' },
  'contact.lead':   {
    en: 'A reply, in person, within one working day. For dates inside three weeks, message us on WhatsApp — we will move faster.',
    es: 'Una respuesta, en persona, en menos de un día laborable. Para fechas dentro de tres semanas, escríbanos por WhatsApp — iremos más rápido.'
  },
  'contact.quote':  {
    en: '“An unforgettable evening of music and dance — the quiet spirit of Andalucía, brought to your room.”',
    es: '“Una velada inolvidable de música y baile — el espíritu sereno de Andalucía, llevado a su sala.”'
  },
  'contact.ch.wa':   { en: 'WhatsApp',   es: 'WhatsApp' },
  'contact.ch.mail': { en: 'Email',      es: 'Correo' },
  'contact.ch.ig':   { en: 'Instagram',  es: 'Instagram' },

  'form.name':     { en: 'Name',         es: 'Nombre' },
  'form.email':    { en: 'Email',        es: 'Correo' },
  'form.type':     { en: 'Event type',   es: 'Tipo de evento' },
  'form.type.ph':  { en: 'Select',       es: 'Elegir' },
  'form.type.1':   { en: 'Hotel performance',        es: 'Actuación en hotel' },
  'form.type.2':   { en: 'Corporate event',          es: 'Evento corporativo' },
  'form.type.3':   { en: 'Wedding',                  es: 'Boda' },
  'form.type.4':   { en: 'Private luxury event',     es: 'Evento privado de lujo' },
  'form.type.5':   { en: 'Flamenco show / theatre',  es: 'Espectáculo flamenco / teatro' },
  'form.type.6':   { en: 'Cultural / institutional', es: 'Cultural / institucional' },
  'form.type.7':   { en: 'Touring production',       es: 'Producción en gira' },
  'form.location': { en: 'Location',     es: 'Ubicación' },
  'form.loc.ph':   { en: 'City, country', es: 'Ciudad, país' },
  'form.date':     { en: 'Date',         es: 'Fecha' },
  'form.guests':   { en: 'Guests',       es: 'Invitados' },
  'form.budget':   { en: 'Budget',       es: 'Presupuesto' },
  'form.budget.ph':{ en: 'Range',        es: 'Rango' },
  'form.budget.5': { en: 'Prefer to discuss', es: 'Prefiero conversarlo' },
  'form.msg':      { en: 'Tell us about the evening', es: 'Háblenos de la velada' },
  'form.send':     { en: 'Send enquiry', es: 'Enviar solicitud' },
  'form.err.req':  {
    en: 'Please share your name, email and event type to begin.',
    es: 'Por favor, indique nombre, correo y tipo de evento para comenzar.'
  },
  'form.err.mail': {
    en: 'Please share a valid email so we can reply.',
    es: 'Por favor, indique un correo válido para poder responderle.'
  },
  'form.sending':  { en: 'Sending your enquiry…',
                     es: 'Enviando su solicitud…' },
  'form.ok':       {
    en: 'Thank you, {name}. We will write to you, in person, within one working day.',
    es: 'Gracias, {name}. Le escribiremos, en persona, en menos de un día laborable.'
  },

  /* — Footer — */
  'foot.statement':  {
    en: '<em>Llevamos el sol con nosotros.</em><br/>We carry the sun with us.',
    es: '<em>Llevamos el sol con nosotros.</em><br/>Dondequiera que vayamos.'
  },
  'foot.h.nav':      { en: 'Navigate',  es: 'Navegar' },
  'foot.h.reach':    { en: 'Reach us',  es: 'Contacto' },
  'foot.h.follow':   { en: 'Follow',    es: 'Síganos' },
  'foot.nav.about':  { en: 'The Collective', es: 'El Colectivo' },
  'foot.nav.svc':    { en: 'Experiences',    es: 'Experiencias' },
  'foot.nav.art':    { en: 'Artists',        es: 'Artistas' },
  'foot.nav.gal':    { en: 'Gallery',        es: 'Galería' },
  'foot.nav.wa':     { en: 'WhatsApp',       es: 'WhatsApp' },
  'foot.nav.ig':     { en: 'Instagram',      es: 'Instagram' },
  'foot.nav.vimeo':  { en: 'Vimeo',          es: 'Vimeo' },
  'foot.nav.press':  { en: 'Press kit',      es: 'Dossier de prensa' },
  'foot.bot.where':  { en: 'Sevilla  ·  Touring by invitation.',
                       es: 'Sevilla  ·  En gira por invitación.' },
  'foot.bot.credit': { en: 'Site designed in-house.',
                       es: 'Sitio diseñado en casa.' },

  /* — Lang toggle aria — */
  'lang.toggle': { en: 'Cambiar a español', es: 'Switch to English' }
};

/* ── Controller ─────────────────────────────────────────────────── */
(function() {
  const STORAGE_KEY = 'lossoles.lang';
  const SUPPORTED = ['en', 'es'];

  function getInitialLang() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED.includes(stored)) return stored;
    } catch (e) { /* ignored */ }
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : 'en';
  }

  function tr(key, lang) {
    const entry = I18N[key];
    if (!entry) return null;
    return entry[lang] != null ? entry[lang] : entry.en;
  }

  function applyLang(lang) {
    document.documentElement.setAttribute('lang', lang);

    // textContent
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = tr(el.dataset.i18n, lang);
      if (v != null) el.textContent = v;
    });

    // innerHTML
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const v = tr(el.dataset.i18nHtml, lang);
      if (v != null) el.innerHTML = v;
    });

    // attributes
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(',').forEach(pair => {
        const [key, attr] = pair.split(':').map(s => s.trim());
        const v = tr(key, lang);
        if (v != null && attr) el.setAttribute(attr, v);
      });
    });

    // Toggle UI
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.dataset.lang = lang;
      const enEl = btn.querySelector('[data-lang-opt="en"]');
      const esEl = btn.querySelector('[data-lang-opt="es"]');
      if (enEl) enEl.classList.toggle('is-active', lang === 'en');
      if (esEl) esEl.classList.toggle('is-active', lang === 'es');
      const aria = tr('lang.toggle', lang);
      if (aria) btn.setAttribute('aria-label', aria);
    });

    // Footer year token
    const yearEl = document.querySelector('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignored */ }
    window.__lang = lang;
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function init() {
    const lang = getInitialLang();
    applyLang(lang);

    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.addEventListener('click', e => {
        const opt = e.target.closest('[data-lang-opt]');
        if (opt) {
          applyLang(opt.dataset.langOpt);
        } else {
          applyLang(btn.dataset.lang === 'en' ? 'es' : 'en');
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.LosSolesI18n = { tr: k => tr(k, window.__lang || 'en'), applyLang };
})();
