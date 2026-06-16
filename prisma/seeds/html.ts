import { ExerciseType } from "@prisma/client";

import { prisma } from "../../lib/prisma";

interface ExerciseSeed {
  type: ExerciseType;
  order: number;
  title: string;
  description: string;
  starterCode: string;
  evaluationRubric: string;
}

interface LessonSeed {
  slug: string;
  title: string;
  order: number;
  theory: string;
  exercises: ExerciseSeed[];
}

function rubric(checks: string[], hints: string[]): string {
  return JSON.stringify({ checks, hints });
}

const lessons: LessonSeed[] = [
  {
    slug: "first-heading",
    title: "Tu Primer Encabezado HTML",
    order: 1,
    theory:
      "<h2>Qué es HTML y por qué importan los encabezados</h2><p>HTML es el lenguaje que define la estructura de una página web. Cada parte del contenido se marca con etiquetas, por ejemplo <code>&lt;h1&gt;</code> para el título principal o <code>&lt;p&gt;</code> para un párrafo. Los encabezados <code>&lt;h1&gt;</code> a <code>&lt;h6&gt;</code> no existen para hacer texto grande: existen para indicar jerarquía. Pensalos como el índice de un libro. El <code>&lt;h1&gt;</code> presenta el tema principal de la página, los <code>&lt;h2&gt;</code> abren secciones y los <code>&lt;h3&gt;</code> subdividen esas secciones cuando hace falta.</p><p>Una buena práctica es tener un solo <code>&lt;h1&gt;</code> por página, porque eso ayuda a los buscadores a entender el tema central y también mejora la experiencia de personas que usan lectores de pantalla. Esas herramientas suelen recorrer los encabezados para navegar rápido por el contenido. Si salteás niveles o usás encabezados solo por apariencia, rompés esa navegación.</p><pre><code>Correcto:\n&lt;h1&gt;Mi portafolio&lt;/h1&gt;\n&lt;h2&gt;Sobre mí&lt;/h2&gt;\n&lt;h2&gt;Proyectos&lt;/h2&gt;\n\nIncorrecto:\n&lt;h3&gt;Bienvenidos&lt;/h3&gt;\n&lt;h1&gt;Mi portafolio&lt;/h1&gt;\n&lt;h4&gt;Proyectos&lt;/h4&gt;</code></pre><p>La idea es simple: primero la estructura, después el estilo con CSS. Si entendés eso desde el principio, vas a escribir HTML mucho más profesional.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Agregá un h1 principal y dos h2 para las secciones, respetando una jerarquía correcta de encabezados.",
        starterCode:
          "<main>\n  <!-- Agregá un h1 para el título principal de la página -->\n  <section>\n    <!-- Agregá un h2: Sobre mí -->\n    <p>Estoy aprendiendo HTML.</p>\n  </section>\n  <section>\n    <!-- Agregá un h2: Metas -->\n    <p>Quiero crear sitios web.</p>\n  </section>\n</main>",
        evaluationRubric: rubric(
          ["Tiene exactamente un h1", "Tiene dos etiquetas h2", "La jerarquía es h1 -> h2"],
          ["Usá un solo título principal", "Los títulos de sección deben ser h2"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Encontrá y corregí los problemas de orden y semántica en los encabezados del ejemplo.",
        starterCode:
          "<main>\n  <h3>Bienvenido</h3>\n  <h1>Mi Portafolio</h1>\n  <h4>Proyectos</h4>\n</main>",
        evaluationRubric: rubric(
          ["El primer encabezado es un h1", "No hay saltos innecesarios de nivel", "Mantiene un orden semántico correcto"],
          ["Empezá con h1", "Usá h2 antes de h3 o h4"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Creá una mini página personal con un h1, al menos un h2 y un párrafo que presente quién sos o qué estás aprendiendo.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Incluye h1 y h2", "Tiene un párrafo con contenido significativo", "Todas las etiquetas cierran correctamente"],
          ["Escribí primero la estructura", "Después agregá el contenido"]
        ),
      },
    ],
  },
  {
    slug: "paragraphs",
    title: "Párrafos y Texto",
    order: 2,
    theory:
      "<h2>Cómo organizar texto legible en HTML</h2><p>La etiqueta <code>&lt;p&gt;</code> representa un párrafo, es decir, una unidad de texto con sentido propio. Cuando escribís contenido normal en una página, casi siempre debería estar dentro de párrafos. El navegador ya agrega separación visual entre ellos, por eso no hace falta meter muchos <code>&lt;br&gt;</code> para simular espacio. <code>&lt;br&gt;</code> sirve para un salto de línea dentro del mismo bloque, por ejemplo en una dirección postal o un poema, pero no para reemplazar un nuevo párrafo.</p><p>También es importante distinguir significado de apariencia. <code>&lt;strong&gt;</code> marca importancia y <code>&lt;em&gt;</code> marca énfasis; en cambio <code>&lt;b&gt;</code> e <code>&lt;i&gt;</code> solo cambian la presentación visual y, en la mayoría de los casos de contenido educativo o informativo, no son la mejor opción. Si querés comunicar que una palabra es clave, usá semántica antes que decoración.</p><pre><code>&lt;section&gt;\n  &lt;p&gt;HTML define la estructura del contenido.&lt;/p&gt;\n  &lt;p&gt;&lt;strong&gt;Practicar todos los días&lt;/strong&gt; acelera el aprendizaje.&lt;/p&gt;\n  &lt;p&gt;Podés usar &lt;em&gt;énfasis&lt;/em&gt; cuando una idea necesita destacarse.&lt;/p&gt;\n&lt;/section&gt;</code></pre><p>La regla de oro es esta: si cambia la idea, probablemente necesitás un nuevo <code>&lt;p&gt;</code>; si solo cambia la línea, quizá alcanza con <code>&lt;br&gt;</code>. No uses HTML para inventar espaciado: eso le corresponde a CSS.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Encerrá cada oración en un párrafo correcto para que el texto quede bien estructurado.",
        starterCode:
          "<section>\n  Bienvenido a mi diario de aprendizaje.\n  Practico todos los días.\n  Escribo apuntes después de cada lección.\n</section>",
        evaluationRubric: rubric(
          ["Usa etiquetas p para cada oración", "No quedan nodos de texto sueltos dentro de section"],
          ["Cada idea debería ir en su propio párrafo"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Hay saltos de línea y etiquetas incorrectas: corregilos usando párrafos y énfasis semántico.",
        starterCode:
          "<section>\n  <p>HTML da estructura.<br><br>CSS da estilo.</p>\n  <b>La práctica importa</b>\n</section>",
        evaluationRubric: rubric(
          ["Elimina el espaciado con doble br", "Usa strong en lugar de b", "Los párrafos quedan separados correctamente"],
          ["Usá p para bloques de texto", "Usá strong para indicar importancia"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Escribí una sección con un título y tres párrafos significativos, incluyendo al menos un <strong> o <em> para dar énfasis.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Tiene un título de sección", "Contiene tres párrafos", "Incluye al menos un strong o em"],
          ["Primero pensá las ideas", "Después envolvelas con etiquetas p"]
        ),
      },
    ],
  },
  {
    slug: "links",
    title: "Enlaces e Hipervínculos",
    order: 3,
    theory:
      "<h2>Cómo conectar páginas, recursos y acciones</h2><p>La web existe gracias a los enlaces. La etiqueta <code>&lt;a&gt;</code> crea un hipervínculo y el atributo <code>href</code> indica el destino. Si el destino es otra página de tu mismo sitio, normalmente usás una ruta relativa como <code>/cursos</code> o <code>./contacto.html</code>. Si apuntás a otro dominio, usás una URL absoluta como <code>https://developer.mozilla.org</code>. Elegir bien entre relativo y absoluto te ayuda a construir navegación clara y mantenible.</p><p>Cuando abrís un enlace en una nueva pestaña con <code>target=&quot;_blank&quot;</code>, también deberías agregar <code>rel=&quot;noopener noreferrer&quot;</code>. Eso evita problemas de seguridad y rendimiento, porque la página externa no puede manipular la pestaña de origen tan fácilmente. Además, un buen enlace necesita texto descriptivo. &quot;Ver documentación HTML&quot; comunica mucho más que &quot;hacé clic acá&quot;.</p><p>No todos los enlaces van a páginas. También podés crear un correo con <code>mailto:</code> o iniciar una llamada con <code>tel:</code>. Eso sigue siendo navegación, solo que hacia otra acción.</p><pre><code>&lt;nav&gt;\n  &lt;a href=&quot;/inicio&quot;&gt;Inicio&lt;/a&gt;\n  &lt;a href=&quot;/lecciones&quot;&gt;Lecciones&lt;/a&gt;\n  &lt;a href=&quot;https://developer.mozilla.org&quot; target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot;&gt;MDN&lt;/a&gt;\n  &lt;a href=&quot;mailto:hola@devlearn.com&quot;&gt;Escribinos&lt;/a&gt;\n  &lt;a href=&quot;tel:+5491112345678&quot;&gt;Llamar&lt;/a&gt;\n&lt;/nav&gt;</code></pre><p>Si entendés que un enlace no es solo estilo azul subrayado sino una promesa de navegación clara, ya estás escribiendo HTML de calidad.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá los href de enlaces internos y externos, y asegurá el enlace que abre en una pestaña nueva.",
        starterCode:
          "<nav>\n  <a href=\"\">Inicio</a>\n  <a href=\"\">Lecciones</a>\n  <a href=\"\" target=\"_blank\">Documentación MDN</a>\n</nav>",
        evaluationRubric: rubric(
          ["Todos los enlaces tienen href", "El enlace externo incluye un rel seguro", "Los textos de los enlaces son claros"],
          ["Usá / para rutas internas", "Agregá noopener noreferrer"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Buscá y corregí los problemas de accesibilidad y seguridad en las etiquetas anchor.",
        starterCode:
          "<nav>\n  <a>Acerca de</a>\n  <a href=\"https://example.com\" target=\"_blank\">Externo</a>\n</nav>",
        evaluationRubric: rubric(
          ["Los anchor incluyen href", "El target blank usa rel", "La navegación sigue siendo legible"],
          ["Todo anchor necesita destino", "Los atributos de seguridad son obligatorios"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Creá un menú de recursos con tres enlaces internos y un enlace externo seguro dentro de una navegación semántica (sin usar listas).",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa nav con enlaces", "Tiene cuatro enlaces", "El enlace externo es seguro"],
          ["Preferí nav > a", "Usá target blank solo cuando sea necesario"]
        ),
      },
    ],
  },
  {
    slug: "lists",
    title: "Listas Ordenadas y Desordenadas",
    order: 4,
    theory:
      "<h2>Cuándo usar ul, ol y otras estructuras de lista</h2><p>Las listas sirven para agrupar elementos relacionados. Usás <code>&lt;ul&gt;</code> cuando el orden no importa, como un menú de navegación o una lista de tecnologías. En cambio, usás <code>&lt;ol&gt;</code> cuando la secuencia sí importa, por ejemplo una receta o una serie de pasos para completar una tarea. En ambos casos, cada elemento debe vivir dentro de una etiqueta <code>&lt;li&gt;</code>. Si ponés un <code>&lt;p&gt;</code> o texto suelto como hijo directo de una lista, la estructura queda mal.</p><p>También podés anidar listas para representar categorías y subcategorías. Eso es útil en menús, planes de estudio o árboles de contenido. Y hay una tercera estructura menos conocida: la lista de definiciones, formada por <code>&lt;dl&gt;</code>, <code>&lt;dt&gt;</code> y <code>&lt;dd&gt;</code>, ideal para glosarios o preguntas frecuentes.</p><pre><code>&lt;nav&gt;\n  &lt;ul&gt;\n    &lt;li&gt;Inicio&lt;/li&gt;\n    &lt;li&gt;Cursos&lt;/li&gt;\n    &lt;li&gt;Contacto&lt;/li&gt;\n  &lt;/ul&gt;\n&lt;/nav&gt;\n\n&lt;ol&gt;\n  &lt;li&gt;Abrir el editor&lt;/li&gt;\n  &lt;li&gt;Escribir el HTML&lt;/li&gt;\n  &lt;li&gt;Guardar el archivo&lt;/li&gt;\n&lt;/ol&gt;\n\n&lt;dl&gt;\n  &lt;dt&gt;HTML&lt;/dt&gt;\n  &lt;dd&gt;Lenguaje de estructura para la web.&lt;/dd&gt;\n&lt;/dl&gt;</code></pre><p>La pregunta correcta no es “qué se ve mejor”, sino “qué significa mejor”. Si el orden comunica algo, usá <code>&lt;ol&gt;</code>; si no, <code>&lt;ul&gt;</code>.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Agregá los elementos li que faltan para describir una rutina diaria de estudio.",
        starterCode:
          "<h2>Rutina de estudio</h2>\n<ul>\n  <!-- Agregá 4 elementos de lista -->\n</ul>",
        evaluationRubric: rubric(
          ["Tiene cuatro elementos li", "Todos los li están dentro de ul", "Los elementos tienen sentido"],
          ["Cada li debería representar una acción"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Hay problemas de estructura en listas ordenadas y desordenadas: encontralos y corregilos.",
        starterCode:
          "<ol>\n  <p>Paso 1</p>\n  <li>Paso 2</li>\n</ol>\n<li>Elemento afuera</li>",
        evaluationRubric: rubric(
          ["No hay p como hijo directo de ol para representar ítems", "No hay li huérfanos fuera de una lista", "La estructura de la lista es válida"],
          ["Solo li puede ser hijo directo de ol o ul"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Creá una lista con categorías y una sublista anidada dentro de uno de los elementos principales.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Contiene una ul u ol principal", "Incluye una lista anidada", "Usa una estructura semántica con li"],
          ["Anidá la segunda lista dentro de un li"]
        ),
      },
    ],
  },
  {
    slug: "images",
    title: "Imágenes y Recursos Visuales",
    order: 5,
    theory:
      "<h2>Cómo insertar imágenes sin romper accesibilidad ni rendimiento</h2><p>La etiqueta <code>&lt;img&gt;</code> permite mostrar una imagen y casi siempre necesita, como mínimo, dos atributos: <code>src</code>, que indica la ruta del archivo, y <code>alt</code>, que describe la imagen cuando no puede verse o cuando una persona usa un lector de pantalla. El texto alternativo no es un detalle menor: es parte del contenido accesible. Si la imagen aporta información, el <code>alt</code> debe explicar esa información; si es solo decorativa, conviene usar <code>alt=&quot;&quot;</code> para que la tecnología asistiva la ignore.</p><p>También es recomendable incluir <code>width</code> y <code>height</code> para reservar espacio y evitar saltos visuales mientras carga la página. Según el caso, podés usar formatos como JPG para fotos, PNG para imágenes con transparencia, WebP para mejor compresión y SVG para gráficos vectoriales o íconos. Cuando necesitás adaptarte a distintas pantallas, <code>srcset</code> te ayuda a servir versiones diferentes de una misma imagen.</p><p>Cuando querés asociar de forma semántica una imagen con su descripción o título, podés envolverla en la etiqueta <code>&lt;figure&gt;</code> y añadir una descripción con <code>&lt;figcaption&gt;</code>. Esto ayuda a agrupar el contenido visual y su contexto.</p><pre><code>&lt;img src=&quot;/images/mario.webp&quot; alt=&quot;Mario estudiando HTML frente a una notebook&quot; width=&quot;640&quot; height=&quot;360&quot; srcset=&quot;/images/mario-320.webp 320w, /images/mario-640.webp 640w, /images/mario-960.webp 960w&quot; sizes=&quot;(max-width: 640px) 100vw, 640px&quot; /&gt;</code></pre><p>Una imagen bien escrita no solo se ve: también se entiende, carga mejor y se adapta mejor.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá los atributos alt, width y height, y agregá un figcaption que describa la imagen.",
        starterCode:
          "<figure>\n  <img src=\"https://picsum.photos/400/240\" alt=\"\" />\n  <figcaption>\n    <!-- Agregá una descripción breve -->\n  </figcaption>\n</figure>",
        evaluationRubric: rubric(
          ["El texto alt es descriptivo", "Incluye width y height", "El caption tiene contenido significativo"],
          ["Describí lo que comunica la imagen"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Revisá la accesibilidad y la estructura del figure: hay detalles mal resueltos que tenés que arreglar.",
        starterCode:
          "<figure>\n  <figcaption>Vista de la montaña</figcaption>\n  <img src=\"/images/mountain.jpg\">\n</figure>",
        evaluationRubric: rubric(
          ["La imagen tiene atributo alt", "Usa una sintaxis válida", "El orden de figure es lógico"],
          ["Poné la imagen primero y el caption después", "Incluí siempre el atributo alt"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Armá una mini galería con dos figuras, cada una con imagen, texto alternativo claro y pie de foto.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Contiene dos figure", "Cada imagen tiene alt", "Cada imagen tiene figcaption"],
          ["Usá figure y figcaption juntos"]
        ),
      },
    ],
  },
  {
    slug: "forms",
    title: "Formularios y Entradas de Datos",
    order: 6,
    theory:
      "<h2>Cómo pedir información al usuario de forma clara</h2><p>Los formularios son la base de cualquier interacción donde el usuario envía datos: iniciar sesión, escribir un mensaje, registrarse o completar una encuesta. La etiqueta <code>&lt;form&gt;</code> agrupa esos controles y suele incluir atributos como <code>action</code>, que indica a dónde se envían los datos, y <code>method</code>, que define si se mandan con GET o POST. Dentro del formulario aparecen distintos tipos de campos. Con <code>&lt;input type=&quot;text&quot;&gt;</code> capturás texto general, con <code>email</code> obtenés validación básica para correos, con <code>password</code> ocultás contraseñas, con <code>number</code> restringís valores numéricos, y con <code>checkbox</code> o <code>radio</code> manejás opciones.</p><p>La accesibilidad arranca con <code>&lt;label&gt;</code>. Cada campo debería tener una etiqueta vinculada mediante <code>for</code> e <code>id</code>, porque eso mejora la lectura en tecnologías asistivas y además agranda el área clickeable. El placeholder puede ayudar, pero nunca reemplaza a la etiqueta. Para acciones, usá <code>&lt;button type=&quot;submit&quot;&gt;</code> de forma explícita. Si necesitás listas desplegables, existe <code>&lt;select&gt;</code>; si necesitás texto largo, <code>&lt;textarea&gt;</code>.</p><p>Para crear listas desplegables de opciones, la etiqueta <code>&lt;select&gt;</code> actúa como contenedor de los elementos <code>&lt;option&gt;</code>, que definen cada una de las alternativas y sus respectivos valores (<code>value</code>).</p><pre><code>&lt;form action=&quot;/contacto&quot; method=&quot;post&quot;&gt;\n  &lt;label for=&quot;nombre&quot;&gt;Nombre&lt;/label&gt;\n  &lt;input id=&quot;nombre&quot; name=&quot;nombre&quot; type=&quot;text&quot; required /&gt;\n\n  &lt;label for=&quot;email&quot;&gt;Correo electrónico&lt;/label&gt;\n  &lt;input id=&quot;email&quot; name=&quot;email&quot; type=&quot;email&quot; required /&gt;\n\n  &lt;label for=&quot;mensaje&quot;&gt;Mensaje&lt;/label&gt;\n  &lt;textarea id=&quot;mensaje&quot; name=&quot;mensaje&quot;&gt;&lt;/textarea&gt;\n\n  &lt;button type=&quot;submit&quot;&gt;Enviar&lt;/button&gt;\n&lt;/form&gt;</code></pre><p>Un formulario bueno no pide datos “porque sí”: guía, valida y comunica claramente qué espera de cada campo.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Agregá labels y atributos required a un formulario simple, y asegurá que el botón envíe el formulario.",
        starterCode:
          "<form>\n  <input id=\"name\" type=\"text\" />\n  <input id=\"email\" type=\"email\" />\n  <button>Enviar</button>\n</form>",
        evaluationRubric: rubric(
          ["Cada input tiene un label", "Nombre y email son obligatorios", "El botón tiene type submit"],
          ["Usá pares label for/id", "Definí el type de manera explícita"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Hay asociaciones de labels y detalles de validación mal resueltos dentro del formulario: corregilos.",
        starterCode:
          "<form>\n  <label>Nombre</label>\n  <input type=\"text\" placeholder=\"Tu nombre\" />\n  <textarea placeholder=\"Mensaje\"></textarea>\n  <button>Enviar</button>\n</form>",
        evaluationRubric: rubric(
          ["Los labels están asociados a los campos", "El textarea tiene label", "El botón tiene type explícito"],
          ["Agregá id a los controles", "Vinculá labels con for"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Construí un formulario de contacto completo con nombre, email, asunto en un select, mensaje y botón de envío.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Incluye text, email, select y textarea", "Usa required en los campos clave", "Todos los controles tienen label"],
          ["Primero definí los campos", "Después conectá correctamente cada label"]
        ),
      },
    ],
  },
  {
    slug: "semantic-html",
    title: "HTML Semántico y Accesibilidad",
    order: 7,
    theory:
      "<h2>Menos divitis, más significado real</h2><p>Cuando todo en una página es un <code>&lt;div&gt;</code>, el navegador puede mostrarlo, sí, pero el documento pierde significado. A eso muchas veces se lo llama divitis: usar contenedores genéricos para todo. HTML semántico propone lo contrario: elegir etiquetas que expliquen la función de cada región. <code>&lt;header&gt;</code> identifica el encabezado del sitio o de una sección, <code>&lt;nav&gt;</code> contiene navegación, <code>&lt;main&gt;</code> agrupa el contenido principal único de la página, <code>&lt;section&gt;</code> organiza bloques temáticos, <code>&lt;article&gt;</code> representa contenido independiente, <code>&lt;aside&gt;</code> guarda información complementaria y <code>&lt;footer&gt;</code> cierra la página o una sección.</p><p>Esta semántica mejora SEO porque los buscadores entienden mejor la estructura, y mejora accesibilidad porque los lectores de pantalla pueden saltar entre regiones importantes. Además, un documento semántico se mantiene mejor con el tiempo. Como regla general, debería haber un solo <code>&lt;main&gt;</code> por página y las secciones relevantes deberían tener encabezados. En algunos casos también podés reforzar significado con atributos ARIA, por ejemplo <code>aria-label</code> en una navegación cuando el contexto no es obvio.</p><pre><code>&lt;header&gt;\n  &lt;h1&gt;DevLearn&lt;/h1&gt;\n  &lt;nav aria-label=&quot;Navegación principal&quot;&gt;...&lt;/nav&gt;\n&lt;/header&gt;\n&lt;main&gt;\n  &lt;section&gt;\n    &lt;h2&gt;Cursos destacados&lt;/h2&gt;\n    &lt;article&gt;Curso de HTML&lt;/article&gt;\n  &lt;/section&gt;\n  &lt;aside&gt;Recursos extra&lt;/aside&gt;\n&lt;/main&gt;\n&lt;footer&gt;Contacto y enlaces legales&lt;/footer&gt;</code></pre><p>La idea es clarísima: si una etiqueta describe mejor el propósito del contenido, usala. No construyas una casa web solo con ladrillos genéricos.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Reemplazá los div estructurales por landmarks semánticos equivalentes sin romper la estructura general.",
        starterCode:
          "<div class=\"header\"></div>\n<div class=\"content\"></div>\n<div class=\"footer\"></div>",
        evaluationRubric: rubric(
          ["Usa header, main y footer", "La estructura sigue siendo válida", "Los landmarks tienen sentido"],
          ["Mapeá cada div a un rol semántico"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "El layout tiene landmarks duplicados y falta un encabezado de sección: identificá los errores y corregilos.",
        starterCode:
          "<main>\n  <main>\n    <section>\n      <p>Noticias</p>\n    </section>\n  </main>\n</main>",
        evaluationRubric: rubric(
          ["Solo hay un elemento main", "Las secciones incluyen encabezados", "La jerarquía es válida"],
          ["Mantené un único main de nivel superior", "Agregá un encabezado dentro de section"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Creá la estructura semántica de una landing page con header, nav, main, section, article, aside y footer.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Están presentes los principales landmarks", "Main contiene section o article", "Nav incluye enlaces"],
          ["Pensá en regiones de página", "Usá encabezados dentro de cada sección"]
        ),
      },
    ],
  },
  {
    slug: "tablas-html",
    title: "Tablas en HTML",
    order: 8,
    theory:
      "<h2>Cómo representar datos tabulares de forma semántica</h2><p>Las tablas HTML sirven para mostrar información que realmente tiene relación de filas y columnas, como horarios, listados de precios o reportes. La estructura base usa <code>&lt;table&gt;</code>, filas con <code>&lt;tr&gt;</code> y celdas con <code>&lt;td&gt;</code>. Cuando la celda es encabezado, usás <code>&lt;th&gt;</code>. También existen <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code> y <code>&lt;tfoot&gt;</code> para separar partes lógicas de la tabla y mejorar legibilidad.</p><p>Si una celda debe ocupar varias columnas o filas, aparecen <code>colspan</code> y <code>rowspan</code>. Y para accesibilidad, no alcanza con que la tabla se vea bien. Los encabezados deben comunicar relación semántica. Por eso <code>scope=&quot;col&quot;</code> o <code>scope=&quot;row&quot;</code> ayuda a lectores de pantalla a entender cómo se conectan datos y encabezados.</p><pre><code>&lt;table&gt;\n  &lt;thead&gt;\n    &lt;tr&gt;\n      &lt;th scope=&quot;col&quot;&gt;Nombre&lt;/th&gt;\n      &lt;th scope=&quot;col&quot;&gt;Edad&lt;/th&gt;\n    &lt;/tr&gt;\n  &lt;/thead&gt;\n  &lt;tbody&gt;\n    &lt;tr&gt;\n      &lt;td&gt;Ana&lt;/td&gt;\n      &lt;td&gt;24&lt;/td&gt;\n    &lt;/tr&gt;\n  &lt;/tbody&gt;\n&lt;/table&gt;</code></pre><p>La regla es simple: no uses tablas para maquetar layouts. Usalas para datos tabulares reales. Estructura antes que apariencia.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description:
          "Completá la etiqueta correcta para que el encabezado ocupe dos columnas dentro de la tabla.",
        starterCode: "<table><tr><___ colspan=\"2\">Nombre</___></tr></table>",
        evaluationRubric: rubric(
          ["Usa th como etiqueta de encabezado", "Mantiene apertura y cierre correctos"],
          ["No es una celda de dato común", "Pensá en table header"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description:
          "La estructura de cierre de la fila y la celda está invertida. Corregila para que la tabla sea válida.",
        starterCode: "<table><tr><td>Fila 1</tr></td></table>",
        evaluationRubric: rubric(
          ["Cierra primero td y luego tr", "La estructura final de la tabla es válida"],
          ["Las etiquetas deben cerrarse en orden inverso", "Primero termina la celda, después la fila"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Creá una tabla con dos columnas llamadas Nombre y Edad, más dos filas de datos.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Incluye una tabla con dos encabezados", "Tiene dos filas de datos", "Usa tr y td correctamente"],
          ["Podés sumar thead y tbody", "Usá th para los encabezados"]
        ),
      },
    ],
  },
  {
    slug: "multimedia-html",
    title: "Multimedia: audio, video e iframe",
    order: 9,
    theory:
      "<h2>Cómo incrustar contenido multimedia correctamente</h2><p>HTML permite incorporar audio, video y contenido embebido sin depender siempre de plugins externos. Con <code>&lt;video&gt;</code> y <code>&lt;audio&gt;</code> podés reproducir archivos usando atributos como <code>src</code> y <code>controls</code>. También existen opciones como <code>autoplay</code>, <code>muted</code> y <code>poster</code>, pero autoplay sin criterio suele ser pésima experiencia de usuario.</p><p>Para contenido externo aparece <code>&lt;iframe&gt;</code>, muy usado para mapas, videos o widgets. Acá entra un tema serio de seguridad: el atributo <code>sandbox</code> restringe lo que ese contenido embebido puede hacer. Si lo ponés sin permisos adicionales, queda extremadamente limitado y puede romper el embed.</p><pre><code>&lt;video src=&quot;movie.mp4&quot; controls poster=&quot;cover.jpg&quot;&gt;&lt;/video&gt;\n&lt;audio src=&quot;song.mp3&quot; controls&gt;&lt;/audio&gt;\n&lt;iframe src=&quot;https://www.youtube.com/embed/abc123&quot; title=&quot;Video educativo&quot; sandbox=&quot;allow-scripts allow-same-origin allow-presentation&quot;&gt;&lt;/iframe&gt;</code></pre><p>Multimedia no es solo que algo reproduzca. También importa accesibilidad, control del usuario y seguridad.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá el atributo necesario para que el usuario pueda controlar la reproducción del video.",
        starterCode: "<video src=\"movie.mp4\" ___></video>",
        evaluationRubric: rubric(
          ["Agrega el atributo controls", "El video queda controlable por el usuario"],
          ["Sin ese atributo no aparecen los controles nativos", "Es una palabra en plural"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description:
          "Explicá y corregí el iframe: usar sandbox sin permisos puede ser demasiado restrictivo para un embed de YouTube.",
        starterCode: "<iframe src=\"https://youtube.com\" sandbox></iframe>",
        evaluationRubric: rubric(
          ["Explica que sandbox vacío restringe demasiado", "Propone permisos más adecuados", "Mantiene un iframe válido"],
          ["Pensá en allow-scripts y permisos relacionados", "La seguridad importa, pero también que el contenido funcione"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Creá un elemento de audio que reproduzca un archivo llamado song.mp3 con controles.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa la etiqueta audio", "Incluye src apuntando a song.mp3", "Agrega controls"],
          ["La estructura mínima es muy corta", "No hace falta autoplay"]
        ),
      },
    ],
  },
  {
    slug: "metadatos-seo",
    title: "Metadatos y SEO",
    order: 10,
    theory:
      "<h2>Qué le decís al navegador y a los buscadores sobre tu página</h2><p>Los metadatos viven en el <code>&lt;head&gt;</code> y no suelen verse en pantalla, pero son fundamentales. <code>&lt;meta charset=&quot;UTF-8&quot;&gt;</code> define la codificación, <code>&lt;meta name=&quot;viewport&quot; ...&gt;</code> permite responsive real en móviles y <code>&lt;meta name=&quot;description&quot; ...&gt;</code> ayuda a describir el contenido para buscadores.</p><p>Después aparecen etiquetas más avanzadas como Open Graph, canonical y el propio <code>&lt;title&gt;</code>, que sigue siendo una de las piezas más importantes para SEO y experiencia de usuario.</p><pre><code>&lt;meta charset=&quot;UTF-8&quot; /&gt;\n&lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1.0&quot; /&gt;\n&lt;meta name=&quot;description&quot; content=&quot;Plataforma para aprender desarrollo web&quot; /&gt;\n&lt;title&gt;DevLearn | Aprende desarrollo web&lt;/title&gt;</code></pre><p>Una web profesional no termina en el body. El head también forma parte de la arquitectura del documento.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá el inicio correcto del atributo name para una meta description.",
        starterCode: "<meta ___ description\" content=\"Mi sitio web\">",
        evaluationRubric: rubric(
          ["Completa con name=\"", "La meta tag final define description correctamente"],
          ["Falta la apertura del atributo name", "Pensá en name=\"description\""]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "La etiqueta meta charset está incompleta. Corregila con un valor válido.",
        starterCode: "<meta charset>",
        evaluationRubric: rubric(
          ["Agrega un valor válido a charset", "La etiqueta final queda como UTF-8"],
          ["La codificación moderna estándar es UTF-8", "charset necesita valor"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Escribí las 3 meta tags esenciales para una página responsive: charset, viewport y description.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Incluye charset UTF-8", "Incluye viewport responsive", "Incluye meta description"],
          ["Pensá en el head mínimo profesional", "Las tres etiquetas cumplen roles distintos"]
        ),
      },
    ],
  },
  {
    slug: "accesibilidad-aria",
    title: "Accesibilidad y ARIA",
    order: 11,
    theory:
      "<h2>Hacer HTML usable para más personas</h2><p>Accesibilidad web significa que más personas puedan usar tu sitio. Eso arranca con buen HTML semántico. Un <code>button</code> ya trae comportamiento de teclado, foco y semántica. Un <code>div</code> con onclick no.</p><p>También entran atributos como <code>alt</code> en imágenes, <code>aria-label</code>, <code>aria-describedby</code>, <code>role</code> y <code>tabindex</code>. Las WCAG existen para orientar estas decisiones. No son capricho académico, son estándares de usabilidad real.</p><pre><code>&lt;nav aria-label=&quot;Navegación principal&quot;&gt;...&lt;/nav&gt;\n&lt;img src=&quot;logo.png&quot; alt=&quot;Logo de la empresa&quot; /&gt;\n&lt;button aria-describedby=&quot;help-text&quot;&gt;Enviar&lt;/button&gt;</code></pre><p>La accesibilidad no es un extra. Es parte de escribir HTML bien hecho.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá el atributo correcto para describir accesiblemente la imagen.",
        starterCode: "<img src=\"logo.png\" ___=\"Logo de la empresa\">",
        evaluationRubric: rubric(
          ["Usa el atributo alt", "La imagen queda con texto alternativo descriptivo"],
          ["Es el atributo base de accesibilidad para imágenes", "No uses title para esto"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "El elemento usado no es semántico ni accesible para activar acciones. Reemplazalo por el adecuado.",
        starterCode: "<div onclick=\"submit()\">Enviar</div>",
        evaluationRubric: rubric(
          ["Reemplaza div por button", "Mantiene la intención de activar una acción"],
          ["Si algo actúa como botón, usá button", "La semántica trae accesibilidad gratis"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Agregá etiquetas ARIA apropiadas a una navegación semántica.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa una etiqueta nav", "Incluye aria-label descriptivo", "La navegación conserva semántica clara"],
          ["Podés usar 'Navegación principal' o algo contextual", "ARIA debe complementar, no reemplazar, semántica"]
        ),
      },
    ],
  },
  {
    slug: "html-aplicaciones-web",
    title: "HTML para Aplicaciones Web",
    order: 12,
    theory:
      "<h2>Elementos modernos para interfaces más ricas</h2><p>HTML moderno trae herramientas muy útiles para aplicaciones web. Los atributos <code>data-*</code> permiten guardar metadatos custom en el DOM. <code>&lt;template&gt;</code> sirve para definir fragmentos reutilizables que no se renderizan hasta clonarlos con JavaScript. <code>&lt;dialog&gt;</code> ayuda a crear modales con semántica nativa. <code>&lt;details&gt;</code> y <code>&lt;summary&gt;</code> resuelven contenido desplegable sin inventar interacción desde cero.</p><p>En formularios también hay tipos de input como <code>date</code>, <code>color</code> y <code>range</code>, además de validaciones nativas con <code>required</code>, <code>pattern</code>, <code>min</code> y <code>max</code>.</p><pre><code>&lt;input type=&quot;email&quot; required placeholder=&quot;tu@email.com&quot; /&gt;\n&lt;input type=&quot;date&quot; min=&quot;2024-01-01&quot; /&gt;\n&lt;details&gt;\n  &lt;summary&gt;Ver más&lt;/summary&gt;\n  &lt;p&gt;Contenido expandible&lt;/p&gt;\n&lt;/details&gt;</code></pre><p>Antes de construir widgets complejos con JavaScript, fijate si HTML ya te da una base semántica y funcional.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá el atributo que vuelve obligatorio el campo de email.",
        starterCode: "<input type=\"email\" ___ placeholder=\"tu@email.com\">",
        evaluationRubric: rubric(
          ["Agrega el atributo required", "El input queda marcado como obligatorio"],
          ["Es una validación nativa del navegador", "No hace falta valor adicional"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "El tipo del input está mal escrito. Corregilo para usar el tipo numérico válido.",
        starterCode: "<input type=\"numer\" min=\"0\" max=\"100\">",
        evaluationRubric: rubric(
          ["Reemplaza numer por number", "Conserva min y max como validaciones válidas"],
          ["El tipo correcto en HTML es number", "Las validaciones numéricas ya están bien"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye desde cero",
        description: "Creá un campo de formulario para fecha con una fecha mínima de 2024-01-01.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa input type date", "Incluye min=\"2024-01-01\"", "La estructura es HTML válida"],
          ["Podés sumar label para hacerlo más claro", "El atributo clave es min"]
        ),
      },
    ],
  },
];

export async function seedHtml(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "html-basics",
      title: "Fundamentos de HTML",
      order: 1,
      color: "#E44D26",
      lessons: {
        create: lessons.map((lesson) => ({
          slug: lesson.slug,
          title: lesson.title,
          order: lesson.order,
          theory: lesson.theory,
          exercises: {
            create: lesson.exercises,
          },
        })),
      },
    },
  });
}
