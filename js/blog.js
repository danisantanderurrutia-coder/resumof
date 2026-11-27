/* ==========================================================================
   BLOG Y NOTICIAS - ARTÍCULOS, BORRADORES Y CAJA DE COMENTARIOS
   ========================================================================== */

const initialBlogPosts = [
  {
    id: 'post-libro-prelanzamiento',
    cat: 'Campañas',
    isDraft: false,
    titulo: 'Prelanzamiento del Libro Colectivo «Chile en Llamas»: 22 capítulos y encuentros en UdeC y Talcahuano',
    fecha: 'Noviembre, 2026',
    autor: 'Comité Editorial ReSuMoF (D. Santander, S. Ceballos, R. Rivera, Y. Figueroa)',
    territorio: 'Concepción (UdeC) / Talcahuano / Centro-Sur',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    resumen: 'Presentamos la arquitectura de 6 módulos y 22 capítulos del libro colectivo de la Red contra los megaincendios agravados por monocultivos forestales, rumbo a sus dos hitos de presentación en el Biobío.',
    contenido: `
      <p>La <strong>Red por la Superación del Modelo Forestal</strong> inicia la fase de prelanzamiento de su libro colectivo <strong>«Chile en Llamas: Relatos, evidencias y acciones frente al modelo forestal»</strong>, una obra concebida como herramienta política, de educación ambiental popular y de articulación territorial para las comunidades del centro-sur de Chile.</p>
      <p>El libro reúne <strong>22 artículos, crónicas e investigaciones</strong> estructurados en <strong>6 módulos temáticos</strong> que ponen en diálogo el rigor científico con la memoria vivida en las cuencas:</p>
      <ul style="margin-left:20px;margin-bottom:16px;">
        <li><strong>Módulo I · Dinámicas Ecológicas y Climáticas:</strong> Forzamiento radiativo, carbono negro sobre glaciares andinos, emisión de dioxinas y furanos, hidrofobicidad del suelo y ecología del fuego (Daniel Santander, Claudio Donoso, Roberto Trincado y Matías Reyes).</li>
        <li><strong>Módulo II · Relatos Territoriales en Terreno:</strong> Crónicas vivenciales desde el Biobío y el Valle del Itata (Nicolás Salazar, Verónica González, Isaura Vega, Francisca Jara Osses, Valeria Becerra y Felipe Mattos).</li>
        <li><strong>Módulo III · Vulnerabilidad, Solastalgia y Ruralidad:</strong> Secuelas psicosociales y de género post-incendio, paisajes inflamables y contaminación por humo (Verónica González y Marién González-Hidalgo, Robinson Torres y Nicolás Suazo, Javiera Rodríguez Olguín).</li>
        <li><strong>Módulo IV · Ecología Política e Historia Crítica:</strong> El rol del DL 701, la concentración de la propiedad rural como concentradora del fuego y la des-ordenación territorial en Nahuelbuta (Rodrigo Araneda, Rayén Rivera, Jorge Félez, Lucio Cuenca / OLCA).</li>
        <li><strong>Módulo V · Transiciones, Restauración y Derechos de la Naturaleza:</strong> La Naturaleza como sujeto de derechos, el Tribunal Internacional por los Derechos de la Naturaleza en el Biobío y la defensa del Cerro Isla y humedales de Talcahuano (Yanny Figueroa Ayala, María Cristina Huerta et al., Bárbara Jerez, Pedro Fernández).</li>
        <li><strong>Módulo VI · Conexión Internacional:</strong> Espejos territoriales y extractivismo global entre Colombia, California y Chile (Daniela Mendoza y Linda González / CENSAT, Gary Hughes / BiofuelWatch, Sergio Baffoni / EPN).</li>
      </ul>
      <h4 style="color:var(--bosque-profundo);margin:18px 0 8px;">📍 Dos Encuentros de Presentación Pública en la Región del Biobío</h4>
      <p>Como parte de nuestra estrategia comunicacional y territorial, el lanzamiento del libro contará con dos encuentros presenciales abiertos en el Gran Concepción:</p>
      <ol style="margin-left:20px;margin-bottom:16px;">
        <li><strong>Encuentro en la Universidad de Concepción (UdeC):</strong> Foro académico-ciudadano centrado en la evidencia climática, ecológica, cartográfica y de políticas públicas frente a los monocultivos.</li>
        <li><strong>Encuentro Territorial en Talcahuano:</strong> Asamblea y diálogo comunitario enfocado en la interfaz urbano-forestal, la defensa de los humedales y cerros isla, la salud mental comunitaria y los Derechos de la Naturaleza.</li>
      </ol>
      <p>Te invitamos a revisar y comentar los <strong>borradores de capítulos abiertos a discusión</strong> en esta misma sección del Blog y a dejarnos tus sugerencias o inscripción para los encuentros en el Biobío.</p>
    `,
    comentarios: [
      {
        autor: 'Silvana Ceballos',
        territorio: 'Comité Editorial ReSuMoF',
        fecha: 'Noviembre, 2026',
        texto: 'Invitamos a todas las organizaciones del Biobío, Ñuble, Maule y La Araucanía a sumarse a los encuentros en la UdeC y en Talcahuano para hacer de este libro una herramienta viva en cada junta de vecinos.'
      }
    ]
  },
  {
    id: 'post-libro-clima',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR CAPÍTULO LIBRO] Ambiente, Clima y riesgo de Incendios en tiempos de Monocultivos Forestales',
    fecha: 'Noviembre 2026 (Adelanto Módulo I - Libro Chile en Llamas)',
    autor: 'Daniel Sebastián Santander Urrutia (Geofísico & Permacultor)',
    territorio: 'Centro-Sur de Chile / Andes Centrales',
    img: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    resumen: 'Adelanto abierto a comentarios del capítulo sobre forzamiento climático de los megaincendios, deposición de carbono negro en glaciares, síntesis de dioxinas/furanos, hidrofobicidad del suelo y diseño hidrológico regenerativo.',
    contenido: `
      <p><strong>ADELANTO EN REVISIÓN DEL LIBRO COLECTIVO «CHILE EN LLAMAS» (MÓDULO I)</strong></p>
      <p>Los megaincendios en paisajes dominados por monocultivos de <em>Pinus radiata</em> y <em>Eucalyptus globulus</em> no son únicamente desastres locales: operan como potentes forzadores del sistema climático regional y fuentes masivas de contaminación ecotoxicológica.</p>
      <h4 style="color:var(--bosque-profundo);margin:16px 0 8px;">1. Química Atmosférica, Carbono Negro y Criósfera Andina</h4>
      <p>La combustión masiva inyecta a la tropósfera dióxido de carbono (CO₂), monóxido de carbono (CO), metano (CH₄), compuestos orgánicos volátiles (COV) y óxidos de nitrógeno (NOₓ), alterando el balance radiativo. Además, el hollín o <strong>carbono negro (<em>black carbon</em>)</strong> se transporta hacia la cordillera y se deposita sobre la nieve y los glaciares andinos, reduciendo el albedo superficial y acelerando el derretimiento glaciar en plena crisis hídrica.</p>
      <h4 style="color:var(--bosque-profundo);margin:16px 0 8px;">2. Contaminantes Orgánicos Persistentes: Dioxinas y Furanos</h4>
      <p>Un aspecto crítico omitido en los inventarios convencionales es la combustión de biomasa forestal que ha crecido en suelos históricamente expuestos a herbicidas y pesticidas organoclorados. La pirólisis incompleta de tejidos ricos en lignina en presencia de cloro favorece la síntesis <em>de novo</em> de <strong>policlorodibenzodioxinas (PCDD) y policlorodibenzofuranos (PCDF)</strong>, junto con material particulado ultrafino (PM₂.₅ y PM₀.₁) que impacta severamente la salud respiratoria, cardiovascular y microbiológica de las cuencas.</p>
      <h4 style="color:var(--bosque-profundo);margin:16px 0 8px;">3. Hidrofobicidad del Suelo y Propuestas de Restauración Hidrológica</h4>
      <p>Las altas temperaturas del fuego en monocultivos volatilizan ceras y resinas que se condensan en los poros del suelo, creando una capa <strong>hidrofóbica (repelente al agua)</strong>. Al llegar las lluvias invernales, el agua no infiltra hacia los acuíferos: escurre superficialmente arrastrando la ceniza y el suelo fértil hacia los ríos. Frente a ello, el capítulo propone cuatro ejes de transición territorial:</p>
      <ul style="margin-left:20px;margin-bottom:16px;">
        <li><strong>Rediseño del paisaje y gestión de carga combustible:</strong> Zonificación agroecológica y permacultura a escala de cuenca con franjas heterogéneas que rompan la continuidad horizontal y vertical del combustible.</li>
        <li><strong>Restauración pasiva y activa (Rewilding ecológico):</strong> Prohibición de replantar especies pirófilas en cabeceras de cuenca y laderas de alta pendiente, priorizando especies nativas resistentes al fuego (peumo, quillay, boldo, maqui, roble).</li>
        <li><strong>Rehumedecimiento de cuencas:</strong> Cosecha de aguas lluvias, zanjas de infiltración en curvas de nivel, diseño <em>Keyline</em>, bio-diques y protección de vegas y menokos.</li>
        <li><strong>Superación definitiva del DL 701:</strong> Ordenamiento territorial vinculante con gobernanza comunitaria de cuencas.</li>
      </ul>
      <p><em>Deja tus comentarios, observaciones técnicas o experiencias territoriales abajo para enriquecer la edición final de este capítulo.</em></p>
    `,
    comentarios: [
      {
        autor: 'Yanny Figueroa',
        territorio: 'Comité Editorial · Biobío',
        fecha: 'Noviembre, 2026',
        texto: 'Un aporte científico-técnico de alto nivel que explica con claridad sistémica cómo los megaincendios en monocultivos son motores de retroalimentación climática, emisiones tóxicas y colapso hídrico.'
      }
    ]
  },
  {
    id: 'post-libro-territorios',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR CAPÍTULOS LIBRO] Ecología Política, Solastalgia y Defensa Comunitaria: Del Itata a Talcahuano',
    fecha: 'Noviembre 2026 (Adelanto Módulos II al V - Libro Chile en Llamas)',
    autor: 'Autores Colectivos ReSuMoF (Araneda, Rivera, Félez, Cuenca, González, Figueroa, Huerta, Fernández y más)',
    territorio: 'Biobío / Nahuelbuta / Valle del Itata / Talcahuano',
    img: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    resumen: 'Síntesis en discusión de los capítulos sobre concentración de la tierra, des-ordenación en Nahuelbuta, salud mental y solastalgia, Tribunal por los Derechos de la Naturaleza y Parque Ecológico en Talcahuano.',
    contenido: `
      <p><strong>ADELANTO COLECTIVO EN DISCUSIÓN — MÓDULOS TERRITORIALES DEL LIBRO «CHILE EN LLAMAS»</strong></p>
      <p>Compartimos con las comunidades los ejes centrales de los capítulos territoriales, históricos y de justicia socioambiental que integran el libro colectivo, actualmente en etapa de edición final:</p>
      <ol style="margin-left:20px;margin-bottom:16px;">
        <li><strong>Concentrar la tierra es concentrar el fuego (Rodrigo Araneda & Rayén Rivera):</strong> Desmonta con evidencia empírica los dos grandes mitos de la industria forestal —que las plantaciones surgieron para frenar la erosión y que operan como sumideros climáticos inocuos—, demostrando cómo el subsidio estatal del DL 701 homogenizó el paisaje con especies pirófitas.</li>
        <li><strong>Des-ordenación territorial y especulación en Nahuelbuta (Jorge Félez & Lucio Cuenca - OLCA):</strong> Cartografía crítica de cómo el monocultivo forestal opera como antesala de la especulación inmobiliaria en el borde costero nahuelbutano y radiografía de las nuevas estrategias de expansión del modelo a 2026.</li>
        <li><strong>Solastalgia, memoria y relatos desde las cenizas (Verónica González, Marién González-Hidalgo, Nicolás Salazar, Isaura Vega, Francisca Jara):</strong> El dolor psicosocial, corporal y de género ante la pérdida del paisaje vital (<em>solastalgia</em>), la memoria campesina del Valle del Itata y la autoorganización comunitaria como refugio y resistencia política.</li>
        <li><strong>Derechos de la Naturaleza y defensa de la interfaz en Talcahuano (Yanny Figueroa, María Cristina Huerta et al., Bárbara Jerez, Pedro Fernández):</strong> El hito del Tribunal Internacional por los Derechos de la Naturaleza convocado en el Biobío tras los megaincendios de 2023 y la propuesta comunitaria del <strong>Parque Ecológico en Talcahuano</strong> para resguardar los cerros isla y humedales frente al fuego y la presión industrial.</li>
      </ol>
      <p><em>Estos ejes serán el corazón de nuestros encuentros presenciales en la <strong>Universidad de Concepción (UdeC)</strong> y en <strong>Talcahuano</strong>. ¡Comparte tus comentarios y testimonios en el formulario inferior!</em></p>
    `,
    comentarios: [
      {
        autor: 'Rayén Rivera',
        territorio: 'Comité Editorial ReSuMoF',
        fecha: 'Noviembre, 2026',
        texto: 'La conexión entre concentración de la tierra, pérdida de soberanía hídrica y riesgo en la interfaz urbano-rural demuestra que la prevención real exige transformar el modelo de tenencia y uso del suelo.'
      }
    ]
  },
  {
    id: 'post-1',
    cat: 'Comunicados',
    isDraft: false,
    titulo: 'Rechazo ciudadano a nueva ampliación industrial en el Biobío',
    fecha: '28 de Agosto, 2026',
    autor: 'Mesa Coordinadora de la Red',
    territorio: 'Golfo de Arauco / Concepción',
    img: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80',
    resumen: 'Las organizaciones de la Red firman una declaración exigiendo al Servicio de Evaluación Ambiental el rechazo del proyecto de ampliación de riles en el Golfo de Arauco.',
    contenido: `
      <p>Frente al reingreso del proyecto de ampliación del sistema de descarga de residuos industriales líquidos al mar por parte de la industria celulosa, las más de 40 organizaciones agrupadas en la Red por la Superación del Modelo Forestal manifestamos nuestro categórico rechazo.</p>
      <p>Las comunidades pesqueras artesanales y lafkenche de la zona han documentado durante más de dos décadas la pérdida sostenida de bancos naturales de mariscos y la acidificación localizada de las aguas costeras. Exigimos una moratoria inmediata a nuevas inversiones contaminantes y la reconversión de los procesos productivos.</p>
      <p>Convocamos a una asamblea abierta en el puerto de Coronel este sábado 12 de septiembre para definir el plan de movilización birregional.</p>
    `,
    comentarios: [
      {
        autor: 'Marcos Cayupi',
        territorio: 'Lof Mapu Arauco',
        fecha: '29 de Agosto, 2026',
        texto: 'Total respaldo desde Arauco. No permitiremos más ductos en el mar que destruyan la pesca de subsistencia.'
      },
      {
        autor: 'Camila Retamal',
        territorio: 'Coronel Despierta',
        fecha: '30 de Agosto, 2026',
        texto: 'Excelente declaración. Estaremos presentes en la asamblea con la delegación juvenil.'
      }
    ]
  },
  {
    id: 'post-2',
    cat: 'Investigación',
    isDraft: false,
    titulo: 'Catastro 2026: El 82% del agua en camiones aljibe va a comunas forestales',
    fecha: '15 de Agosto, 2026',
    autor: 'Equipo Técnico & SIG de la Red',
    territorio: 'Regiones de Maule a La Araucanía',
    img: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    resumen: 'Análisis de presupuestos municipales revela el gasto millonario que el Fisco desembolsa anualmente para compensar el desecamiento provocado por el monocultivo de eucalipto.',
    contenido: `
      <p>Un exhaustivo cruce de datos de la Subdere, municipios rurales y la Dirección General de Aguas (DGA) realizado por el equipo de investigación de la Red comprobó una correlación directa y alarmante: el 82% del gasto público en camiones aljibe se concentra en comunas donde las plantaciones de pino y eucalipto superan el 50% de la superficie comunal.</p>
      <p>Mientras las empresas forestales continúan exportando celulosa y madera aserrada con amplias utilidades, el Estado de Chile y los municipios deben gastar más de 38 mil millones de pesos anuales para llevar 50 litros diarios por persona a familias que antes contaban con vertientes vivas y esteros caudalosos.</p>
    `,
    comentarios: [
      {
        autor: 'Ing. Rodrigo Valenzuela',
        territorio: 'Hidrología Comunitaria',
        fecha: '16 de Agosto, 2026',
        texto: 'El dato de los 50 litros por persona es demoledor. Es el estándar de supervivencia de la OMS en zonas de guerra aplicado en pleno campo chileno.'
      }
    ]
  },
  {
    id: 'post-3',
    cat: 'Campañas',
    isDraft: false,
    titulo: 'Campaña "1.000 Metros de Vida": Cortafuegos obligatorios para los pueblos',
    fecha: '20 de Julio, 2026',
    autor: 'Comité de Prevención Territorial Santa Juana',
    territorio: 'Santa Juana / Purén / Tomé',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    resumen: 'Iniciativa ciudadana para exigir que las empresas forestales retiren plantaciones de alta inflamabilidad de los perímetros urbanos antes de la próxima temporada estival.',
    contenido: `
      <p>La tragedia de los megaincendios de 2017 y 2023 demostró que los cortafuegos tradicionales de 15 o 30 metros son completamente inútiles frente a tormentas de fuego con pavesas que vuelan a más de 800 metros de distancia impulsadas por vientos puelche.</p>
      <p>Nuestra propuesta de ley ciudadana '1.000 Metros de Vida' establece una zona de amortiguación de un kilómetro libre de pino y eucalipto alrededor de todas las áreas pobladas, escuelas rurales y centros de salud, reemplazándolos por agricultura campesina, huertos y bosque nativo higrófilo.</p>
    `,
    comentarios: [
      {
        autor: 'Gladys Morales',
        territorio: 'Junta de Vecinos San Ramón, Santa Juana',
        fecha: '21 de Julio, 2026',
        texto: 'En 2023 perdimos todo porque los pinos estaban a 10 metros del patio de mi casa. Los 1.000 metros son cuestión de vida o muerte.'
      },
      {
        autor: 'Bernardo San Martín',
        territorio: 'Purén',
        fecha: '23 de Julio, 2026',
        texto: 'Adherimos desde Purén. Tenemos que presentar este proyecto con urgencia en el Congreso.'
      }
    ]
  },
  {
    id: 'post-4',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR EN REVISIÓN] Protocolo Vecinal: Cómo auditar fajas cortafuego antes del verano',
    fecha: 'Septiembre 2026 (Borrador de Trabajo)',
    autor: 'Comisión de Emergencia & Defensa Civil',
    territorio: 'Secano Interior y Cordillera de la Costa',
    img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    resumen: 'Guía técnica en elaboración para que juntas de vecinos rurales y comités de seguridad puedan medir y denunciar la falta de fajas preventivas en predios colindantes.',
    contenido: `
      <p><strong>DOCUMENTO DE TRABAJO COMUNITARIO - ENVIAR OBSERVACIONES</strong></p>
      <p>Este protocolo provee los pasos técnicos y jurídicos para que las comunidades rurales identifiquen predios en estado de abandono o con biomasa excesiva de pino insigne y eucalipto sin despeje perimetral reglamentario:</p>
      <ol style="margin-left:20px;margin-bottom:16px;">
        <li>Identificación de rol del predio mediante el portal del SII y mapas comunales abiertos.</li>
        <li>Medición de distancia mínima entre faja de copas y cierres perimetrales perimetrales de viviendas (mínimo exigible según ordenanzas municipales vigentes).</li>
        <li>Generación de ficha fotográfica georreferenciada con marca de tiempo.</li>
        <li>Ingreso coordinado de denuncias ante la Conaf, Juzgado de Policía Local y delegación presidencial provincial.</li>
      </ol>
      <p><em>Por favor deja en los comentarios tus sugerencias de redacción para la versión final que se imprimirá para los territorios.</em></p>
    `,
    comentarios: [
      {
        autor: 'Esteban Pino',
        territorio: 'Brigada Comunitaria Quillón',
        fecha: 'Hace 2 días',
        texto: 'Sugiero añadir una plantilla descargable para la carta de denuncia al juzgado de policía local para facilitar el trámite a las dirigentas.'
      }
    ]
  },
  {
    id: 'post-5',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR TÉCNICO] Estudio de Humedad: Bosque Nativo vs Eucaliptal en Secano Costero',
    fecha: 'Septiembre 2026 (Borrador de Trabajo)',
    autor: 'Grupo de Ecología y Restauración Aplicada',
    territorio: 'Cordillera de la Costa (Maule y Biobío)',
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    resumen: 'Mediciones preliminares de sensores de humedad en los primeros 40 cm de suelo demuestran que el sotobosque nativo retiene hasta un 340% más agua en pleno enero.',
    contenido: `
      <p><strong>BORRADOR PREVIO A PUBLICACIÓN CIENTÍFICA CIUDADANA</strong></p>
      <p>Durante la temporada estival 2025-2026 se instalaron 18 estaciones de monitoreo continuo de humedad volumétrica de suelo y temperatura a nivel de hojarasca en dos parcelas colindantes en la comuna de Empedrado: una de renoval nativo de hualo (<em>Nothofagus glauca</em>) y otra de plantación comercial de <em>Eucalyptus globulus</em> de 14 años.</p>
      <p>Resultados preliminares clave:</p>
      <ul style="margin-left:20px;margin-bottom:16px;">
        <li>El suelo bajo dosel nativo mantuvo un promedio de 22% de humedad volumétrica durante la ola de calor de enero, mientras que el eucaliptal descendió a 6.4%, ingresando en punto de marchitez permanente.</li>
        <li>La temperatura en la superficie del suelo bajo eucaliptal alcanzó los 44.8 °C con hojarasca altamente pirogénica, frente a los 26.2 °C bajo dosel nativo multiespecie.</li>
      </ul>
      <p>Este informe será presentado como sustento técnico para declarar zonas de exclusión forestal en cabeceras de cuenca.</p>
    `,
    comentarios: [
      {
        autor: 'Dra. Verónica Sanhueza',
        territorio: 'U. de Concepción',
        fecha: 'Ayer',
        texto: 'Excelente rigurosidad. Recomiendo agregar el gráfico de déficit de presión de vapor (VPD) para correlacionar con la probabilidad de ignición de pavesas.'
      }
    ]
  },
  {
    id: 'post-6',
    cat: 'Borradores',
    isDraft: true,
    titulo: '[BORRADOR DECLARACIÓN] Minuta Política: Posición ante el Proyecto de Ley de Fomento Forestal',
    fecha: 'Septiembre 2026 (Borrador de Trabajo)',
    autor: 'Equipo Jurídico & Político de la Red',
    territorio: 'Nivel Nacional / Congreso',
    img: 'https://images.unsplash.com/photo-1494825514961-674db1ac2700?auto=format&fit=crop&w=800&q=80',
    resumen: 'Minuta de indicaciones para parlamentarios: exigencia de derogación definitiva de cualquier subsidio directo o indirecto a monocultivos y reorientación de fondos a restauración ecológica comunitaria.',
    contenido: `
      <p><strong>PROPUESTA DE ARTICULADO Y MINUTA DE DEBATE LEGISLATIVO</strong></p>
      <p>Ante la tramitación del nuevo marco legal de fomento, la Red plantea tres ejes intransables:</p>
      <ol style="margin-left:20px;margin-bottom:16px;">
        <li><strong>Fin a los subsidios al raleo y poda para grandes patrimonios:</strong> El Estado no puede continuar financiando la mitigación del riesgo inherente a un modelo de negocio privado altamente rentable y destructivo.</li>
        <li><strong>Fondo Nacional de Restauración Hidrológica:</strong> Los recursos deben ser transferidos directamente a comités de agua potable rural y municipios para adquirir franjas de amortiguación y plantar bosque nativo.</li>
        <li><strong>Responsabilidad Civil Objetiva por Incendios:</strong> Las empresas tenedoras de predios forestales continuos deben responder económicamente por los daños a terceros cuando el fuego se origine o propague a través de sus monocultivos sin planes preventivos certificados.</li>
      </ol>
    `,
    comentarios: [
      {
        autor: 'Héctor Nahuelcura',
        territorio: 'Comunidades del Lanalhue',
        fecha: 'Hace 5 horas',
        texto: 'Fundamental recalcar el punto 3 de responsabilidad civil. Hasta ahora las forestales cobran seguros y el costo social lo pagan las familias quemadas.'
      }
    ]
  }
];

// Gestión de artículos en memoria y localStorage (sincronizando nuevos artículos base)
function getBlogPosts() {
  const local = localStorage.getItem('rf_blog_posts');
  if (local) {
    try {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) {
        let changed = false;
        // Incorporar artículos nuevos del código base (ej. prelanzamiento y borradores del libro) si no existen en localStorage
        for (let i = initialBlogPosts.length - 1; i >= 0; i--) {
          const basePost = initialBlogPosts[i];
          if (!parsed.some(p => p.id === basePost.id)) {
            parsed.unshift(basePost);
            changed = true;
          }
        }
        parsed.forEach(p => {
          if (p.img && p.img.includes('1511497584788')) {
            p.img = 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80';
            changed = true;
          }
        });
        if (changed) saveBlogPosts(parsed);
        return parsed;
      }
    } catch (e) {
      console.error(e);
    }
  }
  return initialBlogPosts;
}

function saveBlogPosts(posts) {
  try {
    localStorage.setItem('rf_blog_posts', JSON.stringify(posts));
  } catch (e) {
    console.error(e);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const blogContainer = document.getElementById('blogPostsContainer');
  if (!blogContainer) return;

  let currentCategory = 'todos';
  let posts = getBlogPosts();

  function renderBlog(cat) {
    posts = getBlogPosts();
    let filtered = posts;

    if (cat === 'Borradores') {
      filtered = posts.filter(p => p.isDraft);
    } else if (cat !== 'todos') {
      filtered = posts.filter(p => p.cat === cat);
    }

    blogContainer.innerHTML = filtered.map(post => {
      const commentCount = post.comentarios ? post.comentarios.length : 0;
      return `
        <article class="post-card ${post.isDraft ? 'draft-post' : ''}" id="${post.id}">
          <div class="post-image-wrapper">
            <img src="${post.img}" alt="${post.titulo}" loading="lazy">
            <span class="post-category-tag">${post.cat}</span>
          </div>
          <div class="post-body">
            ${post.isDraft ? '<span class="post-draft-badge">📝 BORRADOR EN REVISIÓN</span>' : ''}
            <span class="post-date">📅 ${post.fecha} · 💬 ${commentCount} comentarios</span>
            <h3 style="font-size:1.22rem;line-height:1.25;margin:6px 0 10px;">${post.titulo}</h3>
            <p style="font-size:0.92rem;color:#565C58;margin-bottom:14px;">${post.resumen}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;border-top:1px solid #EFECE4;padding-top:12px;">
              <span style="font-size:0.78rem;font-family:'IBM Plex Mono',monospace;color:#2F5946;">📍 ${post.territorio}</span>
              <button class="btn btn-outline-dark" style="padding:6px 12px;font-size:0.82rem;" onclick="openArticleModal('${post.id}')">
                Leer & Comentar →
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Filtrado de pestañas
  document.querySelectorAll('.blog-pill').forEach(pill => {
    pill.addEventListener('click', function() {
      document.querySelectorAll('.blog-pill').forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      currentCategory = this.dataset.cat;
      renderBlog(currentCategory);
    });
  });

  renderBlog('todos');

  // Deep-linking por hash (ej. blog.html#post-libro-clima o blog.html#borradores)
  function handleBlogHash() {
    const rawHash = (window.location.hash || '').replace(/^#/, '');
    if (!rawHash) return;
    if (rawHash.toLowerCase() === 'borradores') {
      const draftPill = document.querySelector('.blog-pill[data-cat="Borradores"]');
      if (draftPill) draftPill.click();
      return;
    }
    const allPosts = getBlogPosts();
    if (allPosts.some(p => p.id === rawHash)) {
      setTimeout(() => {
        if (typeof window.openArticleModal === 'function') {
          window.openArticleModal(rawHash);
        }
      }, 120);
    }
  }
  window.addEventListener('hashchange', handleBlogHash);
  setTimeout(handleBlogHash, 150);

  // MODAL DETALLADO DE LECTURA Y CAJA DE COMENTARIOS
  window.openArticleModal = function(postId) {
    posts = getBlogPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    let modal = document.getElementById('articleReaderModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal-overlay';
      modal.id = 'articleReaderModal';
      modal.innerHTML = `
        <div class="modal-card" style="max-width:760px;max-height:90vh;overflow-y:auto;">
          <button class="modal-close-btn" id="closeArticleModalBtn" aria-label="Cerrar modal">×</button>
          <div id="articleModalInnerContent"></div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.querySelector('#closeArticleModalBtn').addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    const modalContent = document.getElementById('articleModalInnerContent');
    const commentCount = post.comentarios ? post.comentarios.length : 0;

    const commentsListHtml = (post.comentarios || []).map(c => `
      <div class="comment-card">
        <div class="comment-top">
          <div>
            <span class="comment-author">${c.autor}</span>
            <span class="comment-territory">📍 ${c.territorio}</span>
          </div>
          <span class="comment-time">${c.fecha}</span>
        </div>
        <p class="comment-text">${c.texto}</p>
      </div>
    `).join('');

    modalContent.innerHTML = `
      <div style="margin-bottom:14px;">
        <span class="mono-badge ${post.isDraft ? 'badge-amber' : ''}">${post.cat}</span>
        ${post.isDraft ? '<span class="post-draft-badge" style="margin-left:8px;">BORRADOR DE DISCUSIÓN</span>' : ''}
      </div>
      <h2 style="font-size:1.75rem;line-height:1.2;color:var(--bosque-profundo);margin-bottom:10px;">${post.titulo}</h2>
      <div style="font-family:'IBM Plex Mono',monospace;font-size:0.82rem;color:var(--gris-ceniza);margin-bottom:20px;border-bottom:1px solid #EFECE4;padding-bottom:12px;">
        ✍️ Por: <strong>${post.autor}</strong> · 📍 ${post.territorio} · 📅 ${post.fecha}
      </div>
      <div style="font-size:1rem;line-height:1.65;color:#2A2F2C;margin-bottom:30px;">
        ${post.contenido}
      </div>

      <!-- SECCIÓN INTERACTIVA DE COMENTARIOS -->
      <section class="comments-section" id="commentsSection">
        <div class="comments-header">
          <h4 style="font-size:1.25rem;color:var(--bosque-profundo);margin:0;">Comentarios & Testimonios</h4>
          <span class="comments-count-pill" id="currentCommentsCount">💬 ${commentCount} opiniones</span>
        </div>

        <div class="comments-list" id="modalCommentsList">
          ${commentsListHtml.length > 0 ? commentsListHtml : '<p style="font-size:0.9rem;color:#8D948F;font-style:italic;">Aún no hay comentarios en este artículo. ¡Sé el primero en compartir tu testimonio o aporte!</p>'}
        </div>

        <!-- FORMULARIO DE COMENTARIO -->
        <div class="add-comment-box">
          <h5>Dejar un comentario o aporte territorial</h5>
          <form id="articleCommentForm" data-post-id="${post.id}">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px;">
              <div class="form-group" style="margin-bottom:0;">
                <label style="font-size:0.8rem;color:#565C58;display:block;margin-bottom:4px;">Tu Nombre o Colectivo</label>
                <input type="text" id="commAuthor" required placeholder="Ej. Camila Morales" style="width:100%;padding:8px 12px;border:1px solid #DDD;border-radius:4px;">
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label style="font-size:0.8rem;color:#565C58;display:block;margin-bottom:4px;">Comuna o Territorio</label>
                <input type="text" id="commTerritory" required placeholder="Ej. Santa Juana, Biobío" style="width:100%;padding:8px 12px;border:1px solid #DDD;border-radius:4px;">
              </div>
            </div>
            <div class="form-group" style="margin-bottom:14px;">
              <label style="font-size:0.8rem;color:#565C58;display:block;margin-bottom:4px;">Comentario / Observación al borrador</label>
              <textarea id="commText" required placeholder="Escribe aquí tu aporte, propuesta de cambio o testimonio del territorio..." style="width:100%;min-height:80px;padding:8px 12px;border:1px solid #DDD;border-radius:4px;font-family:inherit;"></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="padding:8px 18px;font-size:0.88rem;">
              Publicar Comentario
            </button>
          </form>
        </div>
      </section>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Manejar envío del formulario de comentarios (SISTEMA DE MODERACIÓN PREVIA)
    const form = document.getElementById('articleCommentForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('commAuthor').value.trim();
      const territory = document.getElementById('commTerritory').value.trim();
      const text = document.getElementById('commText').value.trim();

      if (!author || !territory || !text) return;

      const pendingComment = {
        id: 'comm-' + Date.now(),
        postId: post.id,
        postTitle: post.titulo,
        autor: author,
        territorio: territory,
        fecha: new Date().toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' }),
        texto: text,
        status: 'pending',
        submittedAt: new Date().toISOString()
      };

      // Guardar en cola de moderación de comentarios pendientes
      let pendingList = [];
      try {
        pendingList = JSON.parse(localStorage.getItem('rf_pending_comments') || '[]');
      } catch (err) {
        pendingList = [];
      }
      pendingList.unshift(pendingComment);
      localStorage.setItem('rf_pending_comments', JSON.stringify(pendingList));

      // Limpiar formulario y mostrar aviso de moderación pendiente
      form.reset();

      // Mostrar banner de confirmación de moderación
      let noticeBox = document.getElementById('commentPendingNotice');
      if (!noticeBox) {
        noticeBox = document.createElement('div');
        noticeBox.id = 'commentPendingNotice';
        form.parentNode.insertBefore(noticeBox, form.nextSibling);
      }
      noticeBox.innerHTML = `
        <div style="background:#FFF9EB;border:1px solid #EBD5A0;color:#785A14;padding:14px 18px;border-radius:6px;margin-top:16px;font-size:0.88rem;line-height:1.5;animation:fadeIn 0.3s ease;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="font-size:1.2rem;">⏳</span>
            <strong style="color:#5C4309;">Comentario en espera de autorización</strong>
          </div>
          <p style="margin:0;">
            Gracias <strong>${author}</strong> (${territory}). Tu aporte ha ingresado a la cola de moderación para evitar spam y comentarios ofensivos. Será publicado en este artículo una vez autorizado por el equipo administrador (<a href="mailto:superacionmodeloforestal@gmail.com" style="color:#5C4309;font-weight:600;text-decoration:underline;">superacionmodeloforestal@gmail.com</a>).
          </p>
        </div>
      `;

      alert('¡Comentario enviado! Por seguridad comunitaria, está en espera de autorización del administrador antes de publicarse.');
    });
  };
});
