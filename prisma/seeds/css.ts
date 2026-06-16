import { ExerciseType } from "@prisma/client";

import { prisma } from "../../lib/prisma";

interface ExerciseSeed {
  type: ExerciseType;
  order: number;
  title: string;
  description: string;
  starterCode: string;
  evaluationRubric: string;
  previewFixtureHtml?: string;
  targetSelectors?: string[];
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

const cssPreviewFixtures: Record<
  string,
  { previewFixtureHtml: string; targetSelectors: string[] }
> = {
  selectors: {
    previewFixtureHtml:
      '<main><h1 class="titulo">Fundamentos CSS</h1><p id="destacado">Texto destacado</p><nav><a href="#">Inicio</a><a href="#">Lecciones</a></nav></main>',
    targetSelectors: ['.titulo', '#destacado', 'nav a'],
  },
  color: {
    previewFixtureHtml:
      '<main class="surface"><section class="card"><h1>Paleta DevLearn</h1><p>Texto de muestra</p><button>Acción</button></section></main>',
    targetSelectors: ['body', '.card', 'button'],
  },
  'box-model': {
    previewFixtureHtml:
      '<main class="container"><article class="card"><span class="badge">CSS</span><h2>Tarjeta de perfil</h2><p>Contenido de ejemplo para observar padding, borde y margen.</p></article></main>',
    targetSelectors: ['.container', '.card', '.badge'],
  },
  flexbox: {
    previewFixtureHtml:
      '<main><nav class="nav"><a href="#">Inicio</a><a href="#">Cursos</a><a href="#">Perfil</a></nav><section class="cards"><article class="card">HTML</article><article class="card">CSS</article><article class="card">JS</article></section><div class="toolbar"><button>Guardar</button><button>Publicar</button></div><div class="grid"><span>Uno</span><span>Dos</span><span>Tres</span></div></main>',
    targetSelectors: ['.nav', '.cards', '.toolbar', '.grid'],
  },
  grid: {
    previewFixtureHtml:
      '<main class="dashboard"><aside>Menú</aside><section class="layout"><article class="main">Contenido principal</article><article>Secundario</article><article>Extra</article></section></main>',
    targetSelectors: ['.dashboard', '.layout', '.main'],
  },
  responsive: {
    previewFixtureHtml:
      '<main><section class="cards"><article>Uno</article><article>Dos</article><article>Tres</article></section><section class="panel">Texto responsivo</section></main>',
    targetSelectors: ['.cards', '.panel'],
  },
  animations: {
    previewFixtureHtml:
      '<main><button class="button">Continuar</button><article class="card">Tarjeta animada</article></main>',
    targetSelectors: ['.button', '.card'],
  },
  'tipografia-avanzada': {
    previewFixtureHtml:
      '<main><h1>Tipografía avanzada</h1><p>Un párrafo con suficiente texto para revisar familia, tamaño y line-height.</p></main>',
    targetSelectors: ['body', 'p'],
  },
  'posicionamiento-avanzado': {
    previewFixtureHtml:
      '<main><nav class="nav">Navegación sticky</nav><section class="modal"><div class="child">Centro</div></section></main>',
    targetSelectors: ['.nav', '.modal', '.child'],
  },
  'variables-css': {
    previewFixtureHtml:
      '<main><section class="card"><h1>Variables CSS</h1><p>Texto con tokens reutilizables</p></section></main>',
    targetSelectors: ['body', '.card'],
  },
  'pseudo-clases-elementos': {
    previewFixtureHtml:
      '<main><table><tr><td>Fila 1</td></tr><tr><td>Fila 2</td></tr></table><button class="btn">Siguiente</button><label class="required">Email</label></main>',
    targetSelectors: ['tr', '.btn', 'label.required'],
  },
  'arquitectura-css-bem': {
    previewFixtureHtml:
      '<main><article class="card"><h2 class="card__title card__title--highlighted">Título</h2></article><nav><a class="nav-item-link-active" href="#">Activo</a></nav><button class="button button--primary">Comprar</button></main>',
    targetSelectors: ['.card', '.card__title--highlighted', '.nav-item-link-active', '.button'],
  },
  'dark-mode-css': {
    previewFixtureHtml:
      '<main data-theme="dark"><section class="card"><h1>Modo oscuro</h1><p>Contraste y tema</p></section></main>',
    targetSelectors: ['body', '[data-theme="dark"]', '.card'],
  },
  'css-moderno': {
    previewFixtureHtml:
      '<main><aside class="sidebar"><nav class="menu">Menú</nav></aside><form><input required /></form><section class="card">CSS moderno</section></main>',
    targetSelectors: ['.sidebar', '.menu', 'form', 'input', '.card'],
  },
};

const lessons: LessonSeed[] = [
  {
    slug: "selectors",
    title: "Selectores CSS",
    order: 1,
    theory:
      "<h2>Cómo CSS encuentra exactamente qué elemento tiene que estilizar</h2><p>CSS es el lenguaje que controla la presentación visual del HTML. Mientras HTML define la estructura, CSS decide colores, tamaños, espaciados y comportamientos visuales. Para aplicar estilos, necesitás selectores, es decir, reglas que le dicen al navegador qué nodos del documento deben recibir una declaración. Los selectores básicos son de elemento como <code>p</code> o <code>button</code>, de clase como <code>.card</code> y de id como <code>#hero</code>. También podés combinarlos: un selector descendiente como <code>nav a</code> afecta enlaces dentro de una navegación, mientras que un hijo directo como <code>ul &gt; li</code> solo apunta a hijos inmediatos.</p><p>Además existen pseudo-clases para estados o posiciones, como <code>:hover</code>, <code>:focus</code>, <code>:first-child</code> y <code>:nth-child(2)</code>. Acá entra un concepto FUNDAMENTAL: la especificidad. Un id pesa más que una clase, y una clase pesa más que un elemento. Si dos reglas compiten, gana la más específica o, si tienen el mismo peso, la que aparece más abajo en la cascada. Entender la cascada te evita pelearte con estilos que parecen no obedecer.</p><pre><code>.boton { color: royalblue; }\n#cta { color: seagreen; }\nheader .boton:hover { color: tomato; }\n.lista > li:first-child { font-weight: 700; }\nnav a,\n.menu a,\n#principal a { text-decoration: none; }</code></pre><p>Fijate algo importante: el mismo enlace podría coincidir con <code>a</code>, <code>.menu a</code> y <code>#principal a</code>. Si entendés eso, dejás de adivinar y empezás a controlar el CSS de verdad.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description:
          "Completá los selectores CSS que faltan para aplicar estilos a una clase, un id y enlaces descendientes dentro de un nav.",
        starterCode:
          "/* Estilá la clase titulo */\n______ { color: #2563eb; }\n\n/* Estilá el id llamado destacado */\n______ { font-weight: 700; }\n\n/* Quitá el subrayado de los enlaces dentro de nav */\n______ { text-decoration: none; }",
        evaluationRubric: rubric(
          [
            "Usa un selector de clase válido",
            "Usa un selector de id válido",
            "Usa un selector descendiente para nav",
          ],
          ["La clase empieza con punto", "El id empieza con #"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description:
          "Hay conflictos de especificidad y un comportamiento de hover mal resuelto. Corregí los selectores para que el estado visual final sea coherente.",
        starterCode:
          "#menu a { color: gray; }\n.nav a:hover { color: white; }\na:hover { color: red; }",
        evaluationRubric: rubric(
          [
            "El estilo hover funciona como se espera",
            "Evita usar ids sin necesidad",
            "La cadena de selectores es legible",
          ],
          [
            "Primero simplificá la especificidad",
            "Después probá el estado hover",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description:
          "Construí los estilos de una mini navegación con selector para el contenedor, enlaces, estado activo y feedback visual al pasar el mouse o usar teclado.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Estila el contenedor nav",
            "Estila los enlaces",
            "Agrega feedback para hover o active",
          ],
          ["Usá nombres semánticos", "Mantené selectores cortos y claros"]
        ),
      },
    ],
  },
  {
    slug: "color",
    title: "Color y Fondos",
    order: 2,
    theory:
      "<h2>Cómo construir una paleta consistente y fondos bien controlados</h2><p>CSS soporta varios formatos de color y cada uno tiene su contexto. Podés escribir nombres simples como <code>red</code>, valores hexadecimales como <code>#2563eb</code>, formatos <code>rgb()</code> y <code>rgba()</code>, o variantes <code>hsl()</code> y <code>hsla()</code>. Hex es muy común en diseño de interfaces, pero HSL resulta comodísimo cuando querés ajustar tono, saturación y luminosidad sin hacer cuentas raras. Ojo con la opacidad: <code>opacity: 0.5</code> vuelve transparente TODO el elemento, incluyendo texto e hijos; en cambio <code>rgba(37, 99, 235, 0.5)</code> afecta solo ese color puntual.</p><p>Para fondos tenés propiedades como <code>background-color</code>, <code>background-image</code>, <code>background-size</code>, <code>background-position</code> y <code>background-repeat</code>. Muchas veces conviene usar el shorthand <code>background</code> para agruparlas. Y si querés consistencia real en un proyecto, necesitás variables CSS. Definís tokens en <code>:root</code> con nombres como <code>--color-primario</code> y después los reutilizás con <code>var()</code>. Eso te permite cambiar una paleta entera sin perseguir colores hardcodeados archivo por archivo.</p><pre><code>:root {\n  --color-primario: #2563eb;\n  --color-superficie: hsl(220 20% 98%);\n  --color-texto: rgb(15, 23, 42);\n  --color-overlay: rgba(15, 23, 42, 0.65);\n}\n\n.hero {\n  color: var(--color-texto);\n  background: linear-gradient(135deg, var(--color-primario), #60a5fa) center / cover no-repeat;\n}\n\n.badge {\n  background-color: hsla(217, 91%, 60%, 0.12);\n}</code></pre><p>Una buena paleta no es solo que quede linda: tiene que mantener contraste, jerarquía y reutilización.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description:
          "Establecé el color de fondo y de texto del body usando un valor hexadecimal y un formato rgb o hsl directamente.",
        starterCode:
          "body {\n  /* Aplicá un color de fondo gris claro usando hexadecimal */\n  background-color: ______;\n\n  /* Aplicá un color de texto oscuro usando rgb o hsl */\n  color: ______;\n}",
        evaluationRubric: rubric(
          [
            "Usa un color de fondo hexadecimal válido",
            "Usa un color de texto rgb o hsl válido",
            "Hay buen contraste entre fondo y texto",
          ],
          ["El color hexadecimal empieza con #", "rgb usa tres números separados por comas"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description:
          "Corregí los errores de sintaxis en los colores para que el navegador los interprete correctamente (sin usar variables).",
        starterCode:
          "button {\n  /* Error: falta el '#' en el hexadecimal */\n  background-color: 2563eb;\n  color: white;\n}\n\n.card {\n  /* Error: rgb no acepta opacidad directa como cuarto parámetro, debés usar rgba */\n  background-color: rgb(255, 255, 255, 0.8);\n}",
        evaluationRubric: rubric(
          [
            "Corrige el color hexadecimal del botón",
            "Usa rgba para el color de fondo con transparencia",
            "La sintaxis de color general es válida",
          ],
          ["Agregá el símbolo # al hexadecimal", "Cambiá rgb a rgba para usar el canal alfa"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description:
          "Estilá un header, una tarjeta y un botón aplicando colores directamente (hex, rgb, rgba y hsl) para lograr una paleta coherente y accesible sin variables CSS.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Aplica fondo oscuro usando hex o rgb",
            "Aplica color de acento usando rgba o hsl con opacidad",
            "Mantiene texto legible en los elementos estilizados",
          ],
          ["Usá hex para el fondo principal", "Usá hsla o rgba para botones con opacidad o acento sin usar variables"]
        ),
      },
    ],
  },
  {
    slug: "box-model",
    title: "El Modelo de Caja",
    order: 3,
    theory:
      "<h2>La mecánica real detrás del tamaño y el espacio en CSS</h2><p>Todo elemento HTML se renderiza como una caja. Esa caja tiene cuatro capas: <strong>content</strong>, donde vive el texto o contenido; <strong>padding</strong>, que agrega aire interno; <strong>border</strong>, que marca el borde visible; y <strong>margin</strong>, que separa la caja de otras cajas. Si no entendés esto, terminás adivinando por qué algo se corre en pantalla. Por defecto el navegador usa <code>box-sizing: content-box</code>, lo que significa que si declarás <code>width: 300px</code>, esos 300px corresponden solo al contenido; padding y border se suman después. Por eso hoy casi todos los proyectos fuerzan <code>box-sizing: border-box</code>, donde el ancho declarado ya incluye padding y border.</p><p>También hay que entender el colapso de márgenes: en elementos block apilados verticalmente, algunos márgenes se fusionan en lugar de sumarse. Y ojo con <code>display</code>: un elemento <code>inline</code> como <code>span</code> no respeta ancho ni alto de la misma forma que un <code>block</code> como <code>div</code>. Además, propiedades shorthand como <code>margin: 8px 16px</code> o <code>padding: 1rem 2rem 0</code> te dejan controlar varios lados en una sola línea.</p><pre><code>* { box-sizing: border-box; }\n\n.card {\n  width: 320px;\n  padding: 24px;\n  border: 4px solid royalblue;\n  margin: 16px auto;\n}\n\n.demo {\n  border: 4px solid red;\n  padding: 12px;\n  margin: 20px;\n}</code></pre><p>Si dominás el box model, dejás de probar cosas a ver si funciona y empezás a predecir el layout de verdad.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description:
          "Completá las propiedades faltantes para que la tarjeta use border-box, padding interno correcto y un borde visible.",
        starterCode:
          "* { box-sizing: ______; }\n.card {\n  width: 320px;\n  padding: ______;\n  border: ______;\n  border-radius: ______;\n}",
        evaluationRubric: rubric(
          [
            "Usa border-box",
            "La tarjeta tiene padding y borde",
            "El border-radius es válido",
          ],
          ["Probá con 16px o 1rem", "Un borde típico es 1px solid #ccc"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description:
          "Hay overflow por cálculo de ancho y un elemento inline mal usado. Corregí el código para que el layout no se rompa.",
        starterCode:
          ".container { width: 300px; }\n.card { width: 300px; padding: 24px; border: 1px solid #ccc; }\n.badge { display: inline; height: 32px; }",
        evaluationRubric: rubric(
          [
            "La tarjeta ya no se desborda",
            "El badge usa un display adecuado",
            "Mantiene espaciado limpio",
          ],
          ["Aplicá border-box", "Los elementos inline no respetan height igual que block"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description:
          "Construí una tarjeta de perfil centrada con padding equilibrado, borde, separación externa y una sombra sutil.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "La tarjeta está centrada",
            "Define padding, borde y margen",
            "Usa una sombra sutil",
          ],
          ["Podés usar margin-inline: auto", "No exageres la sombra"]
        ),
      },
    ],
  },
  {
    slug: "posicionamiento-avanzado",
    title: "Posicionamiento avanzado",
    order: 4,
    theory:
      "<h2>Ubicar elementos con precisión sin romper el layout</h2><p>La propiedad <code>position</code> cambia cómo un elemento se ubica dentro del documento. <code>relative</code> lo mantiene en el flujo pero habilita offsets. <code>absolute</code> lo saca del flujo y lo posiciona respecto de su ancestro posicionado más cercano. <code>fixed</code> lo fija al viewport. <code>sticky</code> combina comportamiento normal con fijación al hacer scroll, pero solo funciona si definís un offset como <code>top</code>.</p><p>También aparece <code>z-index</code>, que controla apilamiento. Y muchas veces para centrar con posición absoluta se usa <code>top: 50%</code>, <code>left: 50%</code> y <code>transform: translate(-50%, -50%)</code>.</p><pre><code>.modal {\n  position: fixed;\n  inset: 0;\n}\n\n.child {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}</code></pre><p>Posicionar bien no es mover cosas hasta que se vean lindas. Es entender referencia, flujo y contexto.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description: "Completá los valores de translate para centrar un elemento absolutamente.",
        starterCode: ".child { position: absolute; top: 50%; left: 50%; transform: translate(___, ___); }",
        evaluationRubric: rubric(
          ["Completa con -50%, -50%", "La técnica final centra el elemento correctamente"],
          ["Hay que compensar ambos ejes", "Pensá en la mitad del propio tamaño"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description: "El sticky no funcionará porque falta el offset vertical. Corregilo.",
        starterCode: ".nav { position: sticky; }",
        evaluationRubric: rubric(
          ["Agrega top con un valor válido", "El elemento sticky queda correctamente configurado"],
          ["Sticky necesita top, bottom, left o right", "top: 0 suele ser el caso más común"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description: "Escribí CSS para un overlay modal que cubra todo el viewport.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa position fixed o equivalente", "Cubre todo el viewport", "Define una capa visual de overlay"],
          ["Podés usar inset: 0", "Sumá un fondo semitransparente"]
        ),
      },
    ],
  },
  {
    slug: "flexbox",
    title: "Flexbox: Diseño Flexible",
    order: 5,
    theory:
      "<h2>La herramienta ideal para alinear y distribuir elementos en un eje</h2><p>Flexbox resuelve un problema clásico: acomodar elementos en una sola dimensión de forma flexible, ya sea en fila o en columna. Antes había que hacer malabares con floats o hacks raros; hoy con <code>display: flex</code> definís un contenedor flexible y sus hijos pasan a comportarse como items. Acá hay dos roles: <strong>container</strong> y <strong>items</strong>. El contenedor controla el flujo general con propiedades como <code>flex-direction</code>, <code>justify-content</code>, <code>align-items</code>, <code>flex-wrap</code> y <code>gap</code>. Los items pueden ajustar su crecimiento con <code>flex-grow</code>, su encogimiento con <code>flex-shrink</code>, su tamaño base con <code>flex-basis</code>, su alineación individual con <code>align-self</code> y hasta su orden visual con <code>order</code>.</p><p><code>justify-content</code> trabaja sobre el eje principal; <code>align-items</code> sobre el eje cruzado. Esa diferencia es CLAVE. Si el contenedor está en fila, el eje principal es horizontal; si está en columna, pasa a ser vertical. Flexbox es perfecto para barras de navegación, grupos de botones, tarjetas alineadas y centrado perfecto.</p><pre><code>.nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n}\n\n.hero {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 60vh;\n}\n\n.card {\n  flex: 1 1 220px;\n}</code></pre><p>Flexbox no es solamente para centrar cosas. Es un sistema completo para distribuir y alinear elementos con criterio.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description:
          "Completá las propiedades faltantes para convertir una barra de navegación y una lista de tarjetas en layouts flexibles.",
        starterCode:
          ".nav {\n  display: ______;\n  justify-content: ______;\n  gap: ______;\n}\n.cards {\n  display: ______;\n  flex-wrap: ______;\n}",
        evaluationRubric: rubric(
          [
            "La navegación usa flex correctamente",
            "Las tarjetas pueden envolver en pantallas chicas",
            "Se usa gap para separar elementos",
          ],
          ["Probá space-between o center", "flex-wrap suele ser wrap"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description:
          "El código mezcla valores inválidos de ejes y genera overflow. Corregilo usando propiedades de Flexbox adecuadas.",
        starterCode:
          ".toolbar { display: flex; align-items: space-between; justify-content: center; }\n.grid { display: flex; flex-wrap: nowrap; }",
        evaluationRubric: rubric(
          [
            "Usa valores válidos en align-items",
            "Distribuye elementos sobre el eje principal",
            "Permite wrap cuando hace falta",
          ],
          ["space-between pertenece a justify-content"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description:
          "Construí una fila responsiva de tarjetas con Flexbox que envuelva elementos, mantenga un ancho mínimo por tarjeta y quede visualmente centrada.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa flex-wrap",
            "Las tarjetas mantienen un ancho mínimo",
            "El layout queda centrado y estable",
          ],
          ["Combiná flex con min-width", "Pensá primero en el contenedor"]
        ),
      },
    ],
  },
  {
    slug: "grid",
    title: "CSS Grid: Diseño en Cuadrícula",
    order: 6,
    theory:
      "<h2>La herramienta correcta cuando necesitás controlar filas y columnas al mismo tiempo</h2><p>CSS Grid resuelve layouts bidimensionales. A diferencia de Flexbox, que organiza elementos en un eje principal, Grid piensa en filas y columnas simultáneamente. Por eso es ideal para dashboards, galerías, layouts de página completa y composiciones donde la relación entre columnas y filas importa. El contenedor define la cuadrícula con <code>display: grid</code>, <code>grid-template-columns</code>, <code>grid-template-rows</code>, <code>gap</code> y, en layouts más expresivos, <code>grid-template-areas</code>. Los items después pueden posicionarse con <code>grid-column</code>, <code>grid-row</code> o <code>grid-area</code>.</p><p>Hay herramientas muy potentes acá. La unidad <code>fr</code> reparte el espacio disponible en fracciones; <code>repeat()</code> evita repetir columnas manualmente; y <code>minmax()</code> permite definir un tamaño mínimo y uno máximo, espectacular para diseño responsivo. También podés nombrar áreas para que el layout sea más legible que una sopa de números.</p><pre><code>.layout {\n  display: grid;\n  grid-template-columns: 240px 1fr 280px;\n  grid-template-rows: auto 1fr auto;\n  grid-template-areas:\n    'header header header'\n    'sidebar main aside'\n    'footer footer footer';\n  gap: 1rem;\n}\n\n.galeria {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}</code></pre><p>Regla práctica: si pensás en una dimensión, Flexbox. Si pensás en una cuadrícula completa, Grid. No los enfrentes; usalos juntos con criterio.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description:
          "Definí las propiedades faltantes para crear un layout de tres columnas con Grid y una separación uniforme entre celdas.",
        starterCode:
          ".dashboard {\n  display: ______;\n  grid-template-columns: ______;\n  gap: ______;\n}",
        evaluationRubric: rubric(
          [
            "Usa display grid",
            "Define tres columnas correctamente",
            "Incluye gap entre elementos",
          ],
          ["Podés usar repeat()", "También sirve una combinación fija más una flexible"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description:
          "Hay confusión entre propiedades del contenedor y del item, además de referencias inválidas a líneas de grid. Corregilo.",
        starterCode:
          ".layout { display: grid; grid-template-columns: repeat(3, 1fr); }\n.main { grid-column: 1 / 5; gap: 16px; }",
        evaluationRubric: rubric(
          [
            "Las líneas de grid son válidas",
            "gap está en el contenedor y no en el item",
            "El item ocupa un espacio intencional",
          ],
          ["Con 3 columnas el máximo de línea es 4", "Mové gap al contenedor"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description:
          "Construí un layout de portafolio usando Grid con columnas adaptativas, tarjetas fluidas y espaciado consistente mediante repeat() y minmax().",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa repeat(auto-fit o auto-fill, minmax())",
            "Las tarjetas se adaptan al ancho disponible",
            "Mantiene separación consistente",
          ],
          ["Arrancá con minmax(220px, 1fr)"]
        ),
      },
    ],
  },
  {
    slug: "responsive",
    title: "Diseño Responsivo",
    order: 7,
    theory:
      "<h2>Cómo hacer que una interfaz funcione de verdad en múltiples tamaños de pantalla</h2><p>Responsive design significa que una interfaz se adapta a diferentes dispositivos sin romperse ni obligar al usuario a hacer zoom. La estrategia más sólida hoy es <strong>mobile-first</strong>: empezás por la versión pequeña y luego mejorás progresivamente con <code>@media (min-width: ...)</code>. La alternativa desktop-first usa <code>max-width</code>, pero suele generar más sobrescrituras innecesarias. Los breakpoints no son números mágicos: son puntos donde el diseño necesita reorganizarse. Algunos valores comunes son 640px, 768px, 1024px y 1280px, pero siempre deberían responder al contenido, no solo al dispositivo.</p><p>También necesitás dominar unidades relativas. <code>%</code> depende del contenedor, <code>vw</code> y <code>vh</code> dependen del viewport, <code>em</code> depende del tamaño de fuente del contexto y <code>rem</code> del tamaño raíz del documento. En HTML, la etiqueta <code>&lt;meta name='viewport' content='width=device-width, initial-scale=1.0' /&gt;</code> es esencial para que el navegador móvil no renderice la página como si fuera una pantalla gigante comprimida. Y para imágenes, conviene usar <code>max-width: 100%</code> para que nunca desborden su contenedor.</p><pre><code>.cards {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1rem;\n}\n\n@media (min-width: 768px) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (min-width: 1024px) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n}</code></pre><p>La idea es simple: no diseñes para desktop y después vemos. Diseñá para adaptabilidad desde el inicio.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description:
          "Completá los breakpoints de media queries para que el layout pase de una columna a dos y luego a tres columnas.",
        starterCode:
          ".cards { grid-template-columns: 1fr; }\n\n@media (min-width: ______) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (min-width: ______) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n}",
        evaluationRubric: rubric(
          [
            "Incluye dos breakpoints con min-width",
            "Sigue una estrategia mobile-first",
            "Las columnas crecen de manera progresiva",
          ],
          ["Valores comunes: 768px y 1024px"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description:
          "El ejemplo usa una estrategia desktop-first confusa y escala el texto al revés. Reescribilo con una lógica mobile-first limpia.",
        starterCode:
          ".panel { font-size: 20px; }\n@media (max-width: 1024px) { .panel { font-size: 22px; } }\n@media (max-width: 768px) { .panel { font-size: 24px; } }",
        evaluationRubric: rubric(
          [
            "Usa min-width en lugar de max-width",
            "La escala tipográfica es lógica",
            "No hay overrides contradictorios",
          ],
          ["Empezá por el tamaño más chico", "Crecé con breakpoints más grandes"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description:
          "Construí un layout responsivo de tarjetas que muestre 1 columna en móvil, 2 en tablet y 3 en desktop, manteniendo espaciado y proporciones consistentes.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Tiene una columna en móvil",
            "Tiene dos columnas en tablet",
            "Tiene tres columnas en desktop",
          ],
          ["Mantené el gap consistente entre breakpoints"]
        ),
      },
    ],
  },
  {
    slug: "animations",
    title: "Transiciones y Animaciones",
    order: 8,
    theory:
      "<h2>Cómo agregar movimiento útil sin arruinar la experiencia</h2><p>En CSS, las transiciones sirven para interpolar cambios entre un estado y otro, por ejemplo cuando un botón pasa de normal a hover. La propiedad <code>transition</code> suele combinar cuatro piezas: propiedad a animar, duración, curva de tiempo y delay. Algo como <code>transition: transform 180ms ease, background-color 180ms linear;</code> ya te da una microinteracción elegante. Si necesitás una curva personalizada, existe <code>cubic-bezier()</code>, que te deja controlar aceleración y desaceleración con precisión.</p><p>Cuando el movimiento no depende solo de un cambio de estado sino de una secuencia completa, entran las animaciones con <code>@keyframes</code>. Ahí definís fotogramas y los aplicás con propiedades como <code>animation-name</code>, <code>animation-duration</code>, <code>animation-iteration-count</code>, <code>animation-direction</code> y otras. También aparecen las transformaciones, que son ideales para rendimiento porque suelen evitar relayout: <code>translate()</code>, <code>rotate()</code>, <code>scale()</code> y <code>skew()</code>. Para hover, lo más sano suele ser animar <code>transform</code> u <code>opacity</code>.</p><pre><code>.button {\n  transition: transform 160ms ease, background-color 160ms ease;\n}\n\n.button:hover {\n  transform: translateY(-2px) scale(1.02);\n}\n\n@keyframes pulse {\n  0% { transform: scale(1); }\n  50% { transform: scale(1.04); }\n  100% { transform: scale(1); }\n}</code></pre><p>Clave profesional: animá con intención, no por capricho. Y si podés, respetá <code>prefers-reduced-motion</code> para no castigar a usuarios sensibles al movimiento.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description:
          "Completá la transición de un botón indicando propiedad, duración y función de tiempo, y definí el transform del hover.",
        starterCode:
          ".button {\n  background: #2563eb;\n  color: white;\n  transition: ______;\n}\n.button:hover {\n  transform: ______;\n  background: #1d4ed8;\n}",
        evaluationRubric: rubric(
          [
            "La transición incluye propiedad y duración",
            "El hover se siente suave",
            "El movimiento es sutil",
          ],
          ["Probá transform 150ms ease"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description:
          "La animación es exagerada y no contempla accesibilidad. Reducí el exceso y agregá soporte para usuarios que prefieren menos movimiento.",
        starterCode:
          "@keyframes spinForever { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }\n.card { animation: spinForever 0.3s infinite linear; }",
        evaluationRubric: rubric(
          [
            "La animación deja de ser excesiva",
            "Incluye soporte para prefers-reduced-motion",
            "Mantiene una experiencia legible",
          ],
          ["No todo necesita animación", "Pensá primero en la UX"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description:
          "Construí una tarjeta interactiva con hover effect accesible usando transiciones o keyframes, más una alternativa con reduced motion.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa transition o animation con intención",
            "Incluye una media query de reduced motion",
            "La interacción se siente sutil y clara",
          ],
          ["Animá transform u opacity para mejor rendimiento"]
        ),
      },
    ],
  },
  {
    slug: "tipografia-avanzada",
    title: "Tipografía avanzada",
    order: 9,
    theory:
      "<h2>Tipografía que se lee bien y escala mejor</h2><p>La tipografía en CSS va mucho más allá de elegir una fuente linda. Un buen stack de <code>font-family</code> define alternativas por si la primera no está disponible, por ejemplo <code>'Inter', system-ui, sans-serif</code>. Si traés tipografías externas desde Google Fonts, también importa <code>font-display: swap</code> para evitar texto invisible mientras carga.</p><p>Además tenés propiedades clave como <code>font-weight</code>, <code>line-height</code>, <code>letter-spacing</code> y <code>text-transform</code>. Una <code>line-height</code> demasiado baja hace que el texto se ahague visualmente. Si no controlás espaciado y peso, el contenido puede verse amateur aunque el layout esté bien.</p><pre><code>@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;display=swap');\n\nbody {\n  font-family: 'Inter', system-ui, sans-serif;\n  line-height: 1.6;\n}</code></pre><p>La tipografía es arquitectura visual. Si la tratás como detalle menor, la experiencia también se siente menor.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description: "Completá el fallback moderno de la pila tipográfica después de Inter.",
        starterCode: "font-family: 'Inter', ___, sans-serif;",
        evaluationRubric: rubric(
          ["Completa con system-ui", "La pila tipográfica final es válida"],
          ["Es un fallback del sistema", "Va entre la fuente custom y sans-serif"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description: "Corregí el estilo explicando por qué line-height: 1 perjudica la legibilidad en bloques de texto.",
        starterCode: "font-size: 1em; line-height: 1;",
        evaluationRubric: rubric(
          ["Propone un line-height más legible", "Explica que 1 genera líneas demasiado apretadas", "Mantiene CSS válido"],
          ["Probá con 1.4 o 1.6", "Pensá en respiración visual del texto"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description: "Escribí el CSS para importar Inter desde Google Fonts y aplicarla al body.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Incluye @import de Google Fonts", "Aplica Inter al body", "Define un fallback razonable"],
          ["Podés sumar display=swap", "No dejes body sin fallback"]
        ),
      },
    ],
  },
  {
    slug: "variables-css",
    title: "Variables CSS (Custom Properties)",
    order: 10,
    theory:
      "<h2>Centralizar diseño con custom properties</h2><p>Las variables CSS te permiten definir tokens reutilizables como colores, espaciados o tamaños. Se escriben con prefijo <code>--</code> y se leen con <code>var()</code>. El lugar más común para declararlas globalmente es <code>:root</code>.</p><p>También podés redefinir variables a nivel componente o tema, y usar fallbacks como <code>var(--primary, #3b82f6)</code>. Sin variables, terminás repitiendo valores duros por todos lados.</p><pre><code>:root {\n  --color-primary: #3b82f6;\n  --color-background: #ffffff;\n  --font-size-base: 16px;\n}</code></pre><p>Las variables CSS son como columnas maestras del diseño. Si las ponés bien, todo el sistema queda más sólido.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description: "Completá el prefijo del nombre de variable para definir un color primario en :root.",
        starterCode: ":root { ___primary: #3b82f6; }",
        evaluationRubric: rubric(
          ["Completa con --color-", "La variable final respeta la sintaxis de custom properties"],
          ["Las variables CSS arrancan con dos guiones", "La consigna pide un nombre semántico"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description: "La referencia a la variable está mal escrita. Corregila usando la sintaxis completa de var().",
        starterCode: "color: var(primary-color);",
        evaluationRubric: rubric(
          ["Agrega los dos guiones al nombre", "La sintaxis final de var() es válida"],
          ["Dentro de var() va el nombre exacto", "Fijate el prefijo --"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description: "Definí en :root tres variables CSS: color primario, color de fondo y tamaño de fuente base.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Define tres custom properties en :root", "Usa nombres semánticos", "La sintaxis CSS es válida"],
          ["Usá prefijos consistentes", "Pensá en tokens reutilizables"]
        ),
      },
    ],
  },
  {
    slug: "pseudo-clases-elementos",
    title: "Pseudo-clases y pseudo-elementos",
    order: 11,
    theory:
      "<h2>Seleccionar estados y generar contenido visual</h2><p>Las pseudo-clases como <code>:hover</code>, <code>:focus</code>, <code>:active</code>, <code>:nth-child()</code> y <code>:not()</code> permiten seleccionar elementos según su estado o posición. Son buenísimas para interacción y reglas contextuales.</p><p>Los pseudo-elementos como <code>::before</code> y <code>::after</code> dejan insertar contenido visual desde CSS. Ojo con la sintaxis: un espacio accidental cambia completamente el selector. <code>.btn:hover::after</code> no es lo mismo que <code>.btn:hover ::after</code>.</p><pre><code>tr:nth-child(even) { background: #f0f0f0; }\nlabel.required::after {\n  content: ' *';\n  color: red;\n}</code></pre><p>Detalles pequeños de selector cambian completamente el resultado. Sintaxis precisa, intención precisa.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description: "Completá la pseudo-clase para estilizar las filas pares de una tabla.",
        starterCode: "tr:___-child(even) { background: #f0f0f0; }",
        evaluationRubric: rubric(
          ["Completa con nth", "La regla final usa nth-child(even)"],
          ["Es la pseudo-clase de posición más común", "Empieza con n"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description: "El espacio antes de ::after cambia la semántica del selector. Corregilo para apuntar al pseudo-elemento del propio botón.",
        starterCode: ".btn:hover ::after { content: \"→\"; }",
        evaluationRubric: rubric(
          ["Elimina el espacio entre :hover y ::after", "La regla final apunta al pseudo-elemento correcto"],
          ["No querés un descendiente", "Pseudo-clase y pseudo-elemento van pegados"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description: "Escribí CSS para agregar un asterisco rojo después de cada label de campo obligatorio usando ::after.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa ::after", "Agrega contenido con content", "Aplica color rojo al asterisco"],
          ["Podés usar una clase como .required", "El asterisco puede llevar un espacio previo"]
        ),
      },
    ],
  },
  {
    slug: "arquitectura-css-bem",
    title: "Arquitectura CSS y BEM",
    order: 12,
    theory:
      "<h2>Nombrar clases con criterio para evitar guerras de especificidad</h2><p>BEM significa Block, Element, Modifier. Es una convención de nombres que ayuda a escribir CSS más plano, predecible y mantenible. Un bloque puede ser <code>.card</code>, un elemento interno <code>.card__title</code> y una variante <code>.card__title--highlighted</code>.</p><p>Esto evita guerras de especificidad y hace que el CSS escale mejor. Si escribís selectores como <code>.nav .nav-item .nav-item-link-active</code>, te estás fabricando problemas de mantenimiento gratis.</p><pre><code>.card {}\n.card__title {}\n.card__title--highlighted {}\n.button--primary {}</code></pre><p>Nombrar bien es diseñar bien. No es cosmética. Es arquitectura del CSS.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la clase",
        description: "Completá el nombre BEM para representar el título resaltado de una card.",
        starterCode: "card___title--highlighted",
        evaluationRubric: rubric(
          ["Completa con __", "La clase final queda como card__title--highlighted"],
          ["Elemento usa doble underscore", "Modifier usa doble guion"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description: "Simplificá el selector para que siga una convención BEM clara y evite anidación innecesaria.",
        starterCode: ".nav .nav-item .nav-item-link-active { color: red; }",
        evaluationRubric: rubric(
          ["Reemplaza el selector por una clase BEM simple", "Evita dependencias por anidación profunda"],
          ["Pensá en un modifier del item", "BEM favorece selectores planos"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description: "Escribí nombres de clases BEM para un componente button con variantes primary, secondary y estado disabled.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Define bloque base button", "Incluye modifiers para primary y secondary", "Incluye un estado disabled coherente"],
          ["Mantené consistencia de naming", "No mezcles selectores descendientes"]
        ),
      },
    ],
  },
  {
    slug: "dark-mode-css",
    title: "Dark Mode",
    order: 13,
    theory:
      "<h2>Soportar temas claros y oscuros sin duplicar todo</h2><p>El dark mode se resuelve mucho mejor con variables CSS que con reglas duplicadas. Definís tokens de color para fondo, texto y superficies, y luego los sobreescribís según el tema activo. Una opción es usar la media query <code>@media (prefers-color-scheme: dark)</code>; otra es usar un atributo como <code>data-theme=\"dark\"</code>.</p><p>Si además querés un toggle elegante, podés sumar transiciones suaves. Pero hacelo con criterio: lo importante es mantener contraste y consistencia.</p><pre><code>:root {\n  --bg: #ffffff;\n  --text: #111827;\n}\n\n[data-theme='dark'] {\n  --bg: #0f172a;\n  --text: #f8fafc;\n}</code></pre><p>Un buen dark mode no es invertir colores al azar. Es diseñar un sistema de tema coherente.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description: "Completá la preferencia de color en la media query para modo oscuro.",
        starterCode: "@media (prefers-color-scheme: ___) { body { background: #0f0f0f; } }",
        evaluationRubric: rubric(
          ["Completa con dark", "La media query final detecta modo oscuro"],
          ["Es una sola palabra", "No es night ni black"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description: "La media query usa una característica incorrecta. Corregila para detectar la preferencia del usuario.",
        starterCode: "@media (color-scheme: dark) { }",
        evaluationRubric: rubric(
          ["Reemplaza color-scheme por prefers-color-scheme", "La media query final es válida"],
          ["La keyword correcta empieza con prefers-", "No alcanza con mencionar color-scheme"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description: "Escribí CSS que use variables en :root para soportar temas light y dark mediante data-theme.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Define variables en :root", "Sobrescribe variables para [data-theme='dark']", "Aplica esas variables a elementos visibles"],
          ["Pensá en background y color de texto", "No dupliques todas las reglas, cambiá tokens"]
        ),
      },
    ],
  },
  {
    slug: "css-moderno",
    title: "CSS Moderno",
    order: 14,
    theory:
      "<h2>Herramientas modernas para CSS más expresivo</h2><p>CSS moderno trae capacidades muy potentes. Las container queries con <code>@container</code> permiten adaptar componentes según el tamaño de su contenedor. Las cascade layers con <code>@layer</code> ordenan prioridades entre grupos de estilos. El selector <code>:has()</code> permite seleccionar un elemento según lo que contiene. Y <code>@supports</code> ayuda a hacer mejoras progresivas.</p><p>También aparecen <code>subgrid</code> y propiedades lógicas como <code>margin-inline</code> y <code>padding-block</code>. No es solo nueva sintaxis: es una forma mejor de modelar estilos complejos.</p><pre><code>@layer base, components, utilities;\n\n@container sidebar (width &lt; 300px) {\n  .menu {\n    display: none;\n  }\n}\n\nform:has(input:invalid) {\n  border: 1px solid red;\n}</code></pre><p>Acá está la frontera entre CSS básico y CSS moderno de verdad.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el estilo",
        description: "Completá la propiedad evaluada por la container query.",
        starterCode: "@container sidebar (___ < 300px) { }",
        evaluationRubric: rubric(
          ["Completa con width", "La container query final queda correcta"],
          ["Se evalúa el ancho del contenedor", "No es height en esta consigna"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el CSS",
        description: "Explicá por qué el orden de @layer importa y ajustá la organización para que utilities no sorprenda a base y components.",
        starterCode: "@layer base, components, utilities;\n@layer utilities { .mt-4 { margin: 1rem; } }",
        evaluationRubric: rubric(
          ["Explica que el orden de capas define prioridad", "Mantiene una definición coherente de layers", "La sintaxis resultante es válida"],
          ["Las utilities suelen ir al final", "Pensá en cómo la cascada cambia entre capas"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña desde cero",
        description: "Escribí un selector :has() que estilice un formulario cuando contenga un input inválido.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa :has() aplicado al formulario", "Selecciona la presencia de input:invalid", "Aplica un estilo visible de error"],
          ["Podés cambiar borde, fondo o sombra", "El selector debe reaccionar al hijo inválido"]
        ),
      },
    ],
  },
];

export async function seedCss(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "css-basics",
      title: "Fundamentos de CSS",
      order: 2,
      color: "#264DE4",
      lessons: {
        create: lessons.map((lesson) => ({
          slug: lesson.slug,
          title: lesson.title,
          order: lesson.order,
          theory: lesson.theory,
          exercises: {
            create: lesson.exercises.map((exercise) => ({
              ...cssPreviewFixtures[lesson.slug],
              ...exercise,
            })),
          },
        })),
      },
    },
  });
}
