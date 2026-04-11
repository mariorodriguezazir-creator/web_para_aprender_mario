import { DifficultyLevel, type PrismaClient } from '@prisma/client'

type ChallengeSeed = {
  title: string
  description: string
  starterCode: string
  evaluationRubric: string
  language: string
}

type ChallengeModuleSeed = {
  moduleSlug: string
  challenges: Record<DifficultyLevel, ChallengeSeed[]>
}

function rubric(checks: string[], hints: string[]): string {
  return JSON.stringify({ checks, hints })
}

const challengeCatalog: ChallengeModuleSeed[] = [
  {
    moduleSlug: 'html-basics',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Estructura semántica básica',
          description:
            'Armá la estructura de una página con header, main y footer usando HTML semántico. El objetivo es que cada región tenga una responsabilidad clara.',
          starterCode: `<body>
  <!-- Completá la estructura principal -->
</body>`,
          evaluationRubric: rubric(
            ['Usa header, main y footer', 'Mantiene una jerarquía semántica clara', 'Cierra correctamente las etiquetas'],
            ['Pensá primero las regiones principales de la página', 'Usá etiquetas semánticas en vez de divs genéricos']
          ),
          language: 'html',
        },
        {
          title: 'Lista de navegación accesible',
          description:
            'Creá una navegación simple con una lista de enlaces internos. La meta es usar nav, ul, li y textos de enlace descriptivos.',
          starterCode: `<nav>
  <!-- Agregá una lista con enlaces -->
</nav>`,
          evaluationRubric: rubric(
            ['Usa nav con una lista ul/li', 'Incluye al menos tres enlaces', 'Los textos de los enlaces describen el destino'],
            ['Una navegación suele expresarse mejor como lista', 'Evitá textos genéricos como "click acá"']
          ),
          language: 'html',
        },
        {
          title: 'Card de artículo',
          description:
            'Construí el marcado de un artículo con título, resumen y enlace. Queremos ver uso correcto de article y encabezados.',
          starterCode: `<section>
  <!-- Agregá un article con contenido -->
</section>`,
          evaluationRubric: rubric(
            ['Usa la etiqueta article', 'Incluye un heading y un párrafo', 'Agrega un enlace relevante dentro del artículo'],
            ['Pensá el article como una unidad independiente', 'Usá un heading semántico dentro del componente']
          ),
          language: 'html',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'Formulario con labels correctos',
          description:
            'Implementá un formulario de contacto con nombre, email y mensaje. Cada control tiene que estar correctamente asociado a su label.',
          starterCode: `<form>
  <!-- Completá nombre, email y mensaje -->
</form>`,
          evaluationRubric: rubric(
            ['Cada campo tiene label asociado con for/id', 'Usa tipos adecuados como email y textarea', 'Incluye un botón submit explícito'],
            ['El placeholder no reemplaza al label', 'Conectá cada label con el id del control']
          ),
          language: 'html',
        },
        {
          title: 'Tabla semántica de alumnos',
          description:
            'Armá una tabla con encabezados, cuerpo y dos filas de datos. La estructura tiene que usar table, thead, tbody y th correctamente.',
          starterCode: `<table>
  <!-- Completá encabezados y filas -->
</table>`,
          evaluationRubric: rubric(
            ['Usa thead y tbody', 'Incluye th para encabezados', 'Agrega al menos dos filas de datos'],
            ['Separá encabezados del cuerpo de la tabla', 'Usá th para celdas de encabezado']
          ),
          language: 'html',
        },
        {
          title: 'Ficha de producto con figure',
          description:
            'Construí una ficha de producto que incluya imagen, descripción y pie de foto. Buscamos estructura clara y texto alternativo útil.',
          starterCode: `<article>
  <!-- Completá la ficha del producto -->
</article>`,
          evaluationRubric: rubric(
            ['Usa figure y figcaption para la imagen', 'Incluye alt descriptivo en img', 'El contenido textual complementa a la imagen'],
            ['No te olvides del alt', 'Figure y figcaption ayudan a estructurar mejor el contenido visual']
          ),
          language: 'html',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'Landing accesible con landmarks',
          description:
            'Diseñá el HTML de una landing con header, nav, main, varias secciones y footer. Cada sección debería poder entenderse semánticamente sin CSS.',
          starterCode: `<!DOCTYPE html>
<html lang="es">
  <body>
    <!-- Completá la landing -->
  </body>
</html>`,
          evaluationRubric: rubric(
            ['Usa landmarks semánticos principales', 'Cada sección importante tiene heading', 'La estructura general sería navegable con lector de pantalla'],
            ['Pensá la página como regiones con propósito', 'Evitá resolver todo con divs']
          ),
          language: 'html',
        },
        {
          title: 'Formulario accesible con fieldset',
          description:
            'Implementá un formulario más complejo con grupos de opciones y ayudas de contexto. La solución tiene que usar fieldset, legend y atributos accesibles cuando corresponda.',
          starterCode: `<form>
  <!-- Completá un formulario accesible -->
</form>`,
          evaluationRubric: rubric(
            ['Usa fieldset y legend para agrupar controles relacionados', 'Mantiene labels y ayudas accesibles', 'El formulario sigue una jerarquía clara para teclado y lector de pantalla'],
            ['Agrupá radios o checkboxes relacionados', 'Usá legend para explicar el grupo']
          ),
          language: 'html',
        },
        {
          title: 'Dashboard HTML semántico',
          description:
            'Creá el marcado de un dashboard con sidebar, área principal, widgets y una tabla reciente. El objetivo es organizar una interfaz compleja con buen HTML base.',
          starterCode: `<main>
  <!-- Completá sidebar, panel principal y widgets -->
</main>`,
          evaluationRubric: rubric(
            ['Separa navegación lateral y contenido principal', 'Modela widgets como secciones o artículos', 'Incluye una tabla o listado estructurado para datos recientes'],
            ['Pensá qué partes son navegación y cuáles son contenido', 'Aunque sea un dashboard, la semántica sigue importando']
          ),
          language: 'html',
        },
      ],
    },
  },
  {
    moduleSlug: 'css-basics',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Selector con especificidad controlada',
          description:
            'Escribí estilos para una tarjeta usando clase, hover y estado activo sin recurrir a ids innecesarios. La idea es mantener selectores legibles.',
          starterCode: `.card {
  /* estilos base */
}

.card:hover {
  /* hover */
}`,
          evaluationRubric: rubric(
            ['Usa selectores de clase claros', 'Incluye un estado hover válido', 'Evita especificidad innecesaria'],
            ['Preferí clases antes que ids', 'Mantené reglas cortas y entendibles']
          ),
          language: 'css',
        },
        {
          title: 'Tarjeta con box model prolijo',
          description:
            'Estilizá una tarjeta con padding, border y sombra sutil. Queremos ver manejo sano del box model y espaciado consistente.',
          starterCode: `.profile-card {
  /* completá la tarjeta */
}`,
          evaluationRubric: rubric(
            ['Define padding y borde', 'Usa una sombra moderada', 'El componente mantiene una estructura visual consistente'],
            ['Pensá en espacio interno y externo', 'No exageres los efectos visuales']
          ),
          language: 'css',
        },
        {
          title: 'Variables de color reutilizables',
          description:
            'Definí tokens CSS en :root y aplicalos a un botón y un contenedor. La solución debería evitar colores hardcodeados repetidos.',
          starterCode: `:root {
  /* definí variables */
}

.button {
  /* usalas acá */
}`,
          evaluationRubric: rubric(
            ['Declara variables CSS en :root', 'Usa var() para consumirlas', 'Evita repetir colores o spacing en duro'],
            ['Pensá en tokens reutilizables', 'Var() debería aparecer en los estilos del componente']
          ),
          language: 'css',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'Layout con Flexbox',
          description:
            'Construí una barra de navegación o toolbar usando Flexbox. Necesitamos alineación correcta, separación entre elementos y distribución razonable.',
          starterCode: `.toolbar {
  /* convertí esto en flex */
}`,
          evaluationRubric: rubric(
            ['Usa display flex', 'Resuelve alineación y separación con propiedades correctas', 'Mantiene el layout estable en horizontal'],
            ['Pensá en justify-content y align-items', 'Gap puede ayudarte a evitar márgenes manuales']
          ),
          language: 'css',
        },
        {
          title: 'Galería con Grid responsiva',
          description:
            'Implementá una grilla de tarjetas que se adapte al ancho disponible. No alcanza con que se vea linda: tiene que ser flexible.',
          starterCode: `.gallery {
  /* armá la grilla */
}`,
          evaluationRubric: rubric(
            ['Usa CSS Grid', 'Incluye columnas adaptativas con repeat/minmax o equivalente', 'Mantiene un gap consistente entre tarjetas'],
            ['Grid resuelve mejor una grilla bidimensional', 'Minmax ayuda mucho en responsive']
          ),
          language: 'css',
        },
        {
          title: 'Responsive mobile-first',
          description:
            'Estilizá un bloque de contenido para que cambie de una columna a dos en tablet y tres en desktop. La estrategia tiene que ser mobile-first.',
          starterCode: `.cards {
  display: grid;
  grid-template-columns: 1fr;
}`,
          evaluationRubric: rubric(
            ['Parte de una base mobile-first', 'Usa media queries con min-width', 'Escala progresivamente el número de columnas'],
            ['Primero resolvé móvil', 'Después agregá breakpoints crecientes']
          ),
          language: 'css',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'Dashboard con áreas de Grid',
          description:
            'Diseñá un layout de dashboard con header, sidebar, contenido principal y panel lateral usando grid-template-areas o una estrategia equivalente clara.',
          starterCode: `.dashboard {
  /* definí el layout completo */
}`,
          evaluationRubric: rubric(
            ['Modela varias regiones del dashboard', 'Usa Grid de forma explícita para filas y columnas', 'La estructura sería fácil de mantener y extender'],
            ['Pensá el layout completo antes de escribir reglas', 'Grid es mejor que Flexbox para este caso']
          ),
          language: 'css',
        },
        {
          title: 'Sistema de tema claro/oscuro',
          description:
            'Implementá un set de variables para light y dark mode sin duplicar todos los estilos. La solución debería apoyarse en custom properties.',
          starterCode: `:root {
  /* tema claro */
}

[data-theme='dark'] {
  /* tema oscuro */
}`,
          evaluationRubric: rubric(
            ['Usa variables CSS para ambos temas', 'Sobrescribe tokens y no reglas enteras cuando es posible', 'Mantiene contraste razonable entre fondo y texto'],
            ['Cambiar tokens es mejor que duplicar todo', 'Pensá en background, surface y text']
          ),
          language: 'css',
        },
        {
          title: 'Animación accesible de componentes',
          description:
            'Creá una interacción con transición o keyframes que se sienta profesional y contemple prefers-reduced-motion. El movimiento tiene que sumar, no molestar.',
          starterCode: `.card {
  /* completá la animación */
}`,
          evaluationRubric: rubric(
            ['Usa transición o animación con criterio', 'Incluye una alternativa para reduced motion', 'El efecto prioriza transform u opacity o equivalentes performantes'],
            ['No exageres el movimiento', 'Acordate de prefers-reduced-motion']
          ),
          language: 'css',
        },
      ],
    },
  },
  {
    moduleSlug: 'js-basics',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Filtrar números pares',
          description:
            'Escribe una función `filterEvens(arr)` que reciba un array de números y retorne solo los pares.',
          starterCode: `function filterEvens(arr) {
  // Tu código aquí
  return [];
}`,
          evaluationRubric: rubric(
            ['Filtra únicamente números pares', 'Retorna un nuevo array sin mutar el original', 'Maneja correctamente el caso de array vacío'],
            ['Podés usar filter o un loop', 'Recordá que 0 también es par']
          ),
          language: 'javascript',
        },
        {
          title: 'Invertir una cadena',
          description:
            'Implementa `reverseString(str)` que invierta una cadena sin usar .reverse() directamente.',
          starterCode: `function reverseString(str) {
  // Tu código aquí
  return '';
}`,
          evaluationRubric: rubric(
            ['Invierte correctamente la cadena', 'No usa directamente split-reverse-join como solución final', 'Mantiene una implementación entendible'],
            ['Podés resolverlo con un loop', 'También sirve construir una nueva cadena carácter por carácter']
          ),
          language: 'javascript',
        },
        {
          title: 'Suma de array',
          description:
            'Crea `sumArray(arr)` que retorne la suma de todos los elementos.',
          starterCode: `function sumArray(arr) {
  // Tu código aquí
  return 0;
}`,
          evaluationRubric: rubric(
            ['Suma todos los elementos numéricos', 'Devuelve 0 si el array está vacío', 'La solución es clara y no muta el input'],
            ['Reduce puede ayudarte', 'También podrías usar un loop acumulador']
          ),
          language: 'javascript',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'Implementar debounce',
          description:
            'Crea una función `debounce(fn, delay)` que retrase la ejecución de `fn` hasta que pasen `delay` ms sin llamadas.',
          starterCode: `function debounce(fn, delay) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa setTimeout y clearTimeout', 'Retorna una función envoltorio', 'Cancela el timer previo en llamadas sucesivas'],
            ['Necesitás guardar el timer en una closure', 'El callback debe ejecutarse recién después de la espera']
          ),
          language: 'javascript',
        },
        {
          title: 'Aplanar array anidado',
          description:
            'Implementa `flatten(arr)` que aplane un array de profundidad arbitraria sin usar Array.flat().',
          starterCode: `function flatten(arr) {
  // Tu código aquí
  return [];
}`,
          evaluationRubric: rubric(
            ['Aplana niveles arbitrarios', 'No usa flat ni flatMap', 'Resuelve el problema con recursión o una pila'],
            ['Pensá en detectar si un elemento es array', 'Podés acumular resultados en un array nuevo']
          ),
          language: 'javascript',
        },
        {
          title: 'Memoización básica',
          description:
            'Crea `memoize(fn)` que cachee los resultados de `fn` basándose en sus argumentos.',
          starterCode: `function memoize(fn) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa una estructura de caché como Map u objeto', 'Solo ejecuta fn cuando no existe un resultado previo', 'Retorna una función reutilizable'],
            ['La caché debería vivir dentro de una closure', 'Necesitás una clave derivada de los argumentos']
          ),
          language: 'javascript',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'EventEmitter',
          description:
            'Implementa una clase `EventEmitter` con métodos `on(event, listener)`, `off(event, listener)`, `emit(event, ...args)`, y `once(event, listener)`.',
          starterCode: `class EventEmitter {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Soporta múltiples listeners por evento', 'Implementa correctamente on, off, emit y once', 'Emit propaga argumentos a cada listener'],
            ['Un Map puede ayudarte a organizar listeners', 'Once debería desuscribirse después de ejecutarse']
          ),
          language: 'javascript',
        },
        {
          title: 'Función curry',
          description:
            'Implementa `curry(fn)` que convierta una función de múltiples argumentos en una serie de funciones unarias.',
          starterCode: `function curry(fn) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Acumula argumentos entre invocaciones', 'Ejecuta fn cuando reunió la aridad necesaria', 'Mantiene una API clara para composición'],
            ['Fn.length puede darte una pista', 'Mientras falten argumentos deberías devolver otra función']
          ),
          language: 'javascript',
        },
        {
          title: 'Promise.all custom',
          description:
            'Implementa `promiseAll(promises)` que replique el comportamiento de Promise.all.',
          starterCode: `function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    // Tu código aquí
  });
}`,
          evaluationRubric: rubric(
            ['Resuelve cuando todas las promesas terminan bien', 'Rechaza ante el primer error', 'Mantiene el orden original de resultados incluso con resoluciones desordenadas'],
            ['Pensá cómo manejar el caso de array vacío', 'Necesitás contar cuántas promesas ya resolvieron']
          ),
          language: 'javascript',
        },
      ],
    },
  },
  {
    moduleSlug: 'terminal-basics',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Navegar hasta una carpeta de proyecto',
          description:
            'Escribí una secuencia mínima de comandos para crear una carpeta, entrar en ella y mostrar el directorio actual. Buscamos control básico del sistema de archivos.',
          starterCode: `# escribí los comandos necesarios
# 1. crear carpeta
# 2. entrar
# 3. mostrar ubicación actual`,
          evaluationRubric: rubric(
            ['Usa comandos válidos como mkdir, cd y pwd', 'La secuencia tiene orden lógico', 'El resultado refleja navegación real de terminal'],
            ['Pensá primero en crear, después entrar, después verificar', 'No inventes comandos naturales que la shell no entiende']
          ),
          language: 'bash',
        },
        {
          title: 'Buscar archivos JavaScript',
          description:
            'Escribí un comando para encontrar archivos .js dentro del directorio actual. La idea es practicar búsqueda por nombre sin GUI.',
          starterCode: `# escribí el comando acá`,
          evaluationRubric: rubric(
            ['Usa find o una solución equivalente válida en shell', 'Busca desde el directorio actual', 'Filtra específicamente archivos con extensión .js'],
            ['La flag correcta de find importa', 'El patrón debería incluir *.js']
          ),
          language: 'bash',
        },
        {
          title: 'Permiso de ejecución para scripts',
          description:
            'Mostrá cómo volver ejecutable un script y luego correrlo. El foco está en permisos básicos y flujo de uso.',
          starterCode: `# completá los comandos necesarios
# script.sh`,
          evaluationRubric: rubric(
            ['Usa chmod con el permiso de ejecución', 'Ejecuta el script de una forma válida', 'La secuencia refleja un flujo real de terminal'],
            ['Primero otorgá permisos y después ejecutá', 'La x es la pista importante']
          ),
          language: 'bash',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'Organizador por extensión',
          description:
            'Escribí un script bash que recorra una carpeta y mueva archivos .jpg, .pdf y .sh a subdirectorios adecuados. Queremos ver condicionales, loops y comandos sólidos.',
          starterCode: `#!/usr/bin/env bash

TARGET_DIR="\${1:-.}"

# completá la lógica`,
          evaluationRubric: rubric(
            ['Valida o usa un directorio objetivo', 'Crea carpetas destino si no existen', 'Mueve archivos según su extensión sin romper cuando faltan matches'],
            ['Un loop por archivos puede ayudarte', 'Pensá en mkdir -p para preparar carpetas']
          ),
          language: 'bash',
        },
        {
          title: 'Resumen de logs con grep y tail',
          description:
            'Armá un script que tome un archivo log, muestre las últimas líneas y resuma cuántas contienen la palabra ERROR. La intención es combinar herramientas básicas con pipes o variables.',
          starterCode: `#!/usr/bin/env bash

LOG_FILE="server.log"

# completá el resumen`,
          evaluationRubric: rubric(
            ['Lee el archivo indicado', 'Muestra una vista reciente del log', 'Cuenta o resume ocurrencias de ERROR de forma válida'],
            ['Tail y grep son buenos candidatos', 'Podés guardar resultados intermedios en variables']
          ),
          language: 'bash',
        },
        {
          title: 'Backup comprimido de proyecto',
          description:
            'Escribí un script que reciba una carpeta y genere un archivo comprimido con timestamp. La solución tiene que contemplar nombres de salida útiles.',
          starterCode: `#!/usr/bin/env bash

SOURCE_DIR="$1"

# completá el backup`,
          evaluationRubric: rubric(
            ['Recibe una carpeta origen', 'Genera un archivo comprimido con nombre identificable', 'Usa fecha u hora para evitar colisiones simples'],
            ['Tar puede ayudarte', 'Pensá en validar que SOURCE_DIR exista']
          ),
          language: 'bash',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'CLI de bootstrap de proyecto',
          description:
            'Diseñá un script shell que cree una estructura de proyecto, inicialice npm y git, y deje archivos base listos. Buscamos un workflow reproducible y defensivo.',
          starterCode: `#!/usr/bin/env bash

PROJECT_NAME="$1"

# completá el bootstrap`,
          evaluationRubric: rubric(
            ['Encadena correctamente pasos como mkdir, cd, npm init y git init', 'Valida entrada mínima del usuario', 'Genera un flujo reproducible sin pasos manuales innecesarios'],
            ['&& puede ayudarte a cortar en caso de error', 'Pensá en crear también un README o .gitignore inicial']
          ),
          language: 'bash',
        },
        {
          title: 'Supervisión de proceso con reinicio',
          description:
            'Implementá un script que ejecute un comando, detecte si falla y permita reintentos simples con logs de estado. El objetivo es pensar automatización operativa básica.',
          starterCode: `#!/usr/bin/env bash

COMMAND="$*"

# completá la supervisión`,
          evaluationRubric: rubric(
            ['Ejecuta un comando configurable', 'Detecta fallos por código de salida', 'Registra o muestra reintentos de forma clara'],
            ['$? es importante para inspeccionar el último estado', 'No hace falta construir un supervisor industrial, sí uno claro']
          ),
          language: 'bash',
        },
        {
          title: 'Parser de variables .env',
          description:
            'Escribí un script que lea un archivo .env, ignore comentarios y exporte variables válidas al entorno actual. La idea es manipular texto y entradas con cuidado.',
          starterCode: `#!/usr/bin/env bash

ENV_FILE=".env"

# completá el parser`,
          evaluationRubric: rubric(
            ['Lee un archivo .env línea por línea', 'Ignora comentarios o líneas vacías', 'Exporta variables válidas sin hardcodear nombres'],
            ['Necesitás separar clave y valor', 'Cuidá no romperte con líneas vacías']
          ),
          language: 'bash',
        },
      ],
    },
  },
  {
    moduleSlug: 'git-basics',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Estado del repositorio paso a paso',
          description:
            'Escribí los comandos mínimos para inicializar un repo, crear un archivo y revisar el estado actual. Queremos ver comprensión del working tree.',
          starterCode: `# completá la secuencia de comandos`,
          evaluationRubric: rubric(
            ['Incluye git init', 'Crea o modifica al menos un archivo', 'Usa git status para inspeccionar el estado'],
            ['Pensá el flujo desde cero', 'Git status debería aparecer al final para verificar']
          ),
          language: 'bash',
        },
        {
          title: 'Primer commit claro',
          description:
            'Mostrá cómo stagear cambios y crear un commit con mensaje significativo. La secuencia debería reflejar el uso correcto de staging.',
          starterCode: `# completá git add y git commit`,
          evaluationRubric: rubric(
            ['Usa git add antes de commit', 'Incluye git commit -m con mensaje legible', 'Respeta el flujo básico de staging y snapshot'],
            ['No te saltees staging', 'El mensaje de commit debería expresar intención']
          ),
          language: 'bash',
        },
        {
          title: 'Crear y cambiar a una rama feature',
          description:
            'Escribí el comando para crear una rama de feature y trabajar ahí. La meta es no desarrollar directamente sobre main.',
          starterCode: `# escribí el comando acá`,
          evaluationRubric: rubric(
            ['Crea una rama nueva', 'Cambia a esa rama en el mismo flujo o inmediatamente después', 'Usa un nombre de rama válido sin espacios'],
            ['Checkout -b o switch -c son opciones razonables', 'El nombre debería comunicar la feature']
          ),
          language: 'bash',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'Merge de feature a main',
          description:
            'Documentá la secuencia para volver a main y fusionar una rama feature/navbar. La solución tiene que dejar claro desde qué rama se hace el merge.',
          starterCode: `# completá la secuencia de merge`,
          evaluationRubric: rubric(
            ['Cambia primero a main o la rama destino', 'Ejecuta luego git merge con la rama feature', 'Mantiene un flujo coherente y ordenado'],
            ['El merge ocurre sobre la rama actual', 'Primero elegí la rama destino']
          ),
          language: 'bash',
        },
        {
          title: 'Resolver conflicto con flujo explícito',
          description:
            'Escribí una secuencia de comandos y comentarios para mostrar cómo resolver un conflicto y cerrar el merge. Queremos ver staging posterior y commit final.',
          starterCode: `# 1. detectar conflicto
# 2. resolver archivo
# 3. completar merge`,
          evaluationRubric: rubric(
            ['Muestra que el archivo se corrige manualmente', 'Incluye git add después de resolver', 'Cierra el proceso con un commit o finalización correcta del merge'],
            ['Resolver conflicto no termina al editar el archivo', 'Después hay que volver a stagear']
          ),
          language: 'bash',
        },
        {
          title: 'Push inicial con upstream',
          description:
            'Mostrá cómo subir una rama nueva al remoto y dejar configurado el tracking branch. La idea es pensar trabajo colaborativo real.',
          starterCode: `# completá el comando de push`,
          evaluationRubric: rubric(
            ['Usa git push con -u', 'Especifica remoto y rama', 'La rama queda lista para futuros push/pull sin repetir todo'],
            ['Origin suele ser el remoto por defecto', 'La bandera -u configura upstream']
          ),
          language: 'bash',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'Workflow profesional completo',
          description:
            'Documentá un flujo completo desde branch de feature hasta pull request: crear rama, commits atómicos, push, revisión y merge. Buscamos criterio, no solo comandos aislados.',
          starterCode: `# documentá el workflow end-to-end`,
          evaluationRubric: rubric(
            ['Explica un flujo coherente desde feature branch hasta integración', 'Incluye commits con mensajes intencionales', 'Considera push y apertura de revisión antes del merge'],
            ['No alcanza con listar comandos al azar', 'Pensá en cómo trabaja un equipo real']
          ),
          language: 'bash',
        },
        {
          title: 'Recuperación segura con revert y reset',
          description:
            'Escribí ejemplos de cuándo usar git revert versus git reset y mostrálos con comandos concretos. La solución tiene que distinguir historia pública de local.',
          starterCode: `# explicá y ejemplificá revert vs reset`,
          evaluationRubric: rubric(
            ['Distingue correctamente revert de reset', 'Usa revert para historia compartida o ya publicada', 'Explica al menos una variante de reset para historia local'],
            ['La diferencia es conceptual, no solo sintáctica', 'Pensá en riesgo de reescribir historia pública']
          ),
          language: 'bash',
        },
        {
          title: 'Inspección avanzada del historial',
          description:
            'Generá una secuencia de comandos para inspeccionar el historial con grafo, commits por archivo y referencias recientes. El objetivo es navegar historia con criterio.',
          starterCode: `# completá la investigación del historial`,
          evaluationRubric: rubric(
            ['Incluye git log con opciones útiles como --graph u oneline', 'Muestra alguna forma de inspeccionar cambios por archivo o commit', 'Usa comandos reales para investigar historia'],
            ['Git log puede personalizarse bastante', 'Reflog o show podrían sumar según el enfoque']
          ),
          language: 'bash',
        },
      ],
    },
  },
  {
    moduleSlug: 'js-advanced',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Closure acumuladora',
          description:
            'Implementá `createCounter()` para que retorne una función capaz de recordar y aumentar un contador interno. Queremos ver scope léxico real.',
          starterCode: `function createCounter() {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Retorna una función', 'La función interna recuerda estado entre llamadas', 'No expone el contador como variable global'],
            ['La solución vive en una closure', 'Pensá en dónde debería declararse count']
          ),
          language: 'javascript',
        },
        {
          title: 'Herencia con Object.create',
          description:
            'Creá un objeto hijo que herede de un prototipo base y agregue comportamiento propio. El objetivo es practicar prototipos sin class.',
          starterCode: `const animal = {
  speak() {
    return 'Sonido';
  },
};

// Tu código aquí`,
          evaluationRubric: rubric(
            ['Usa Object.create o una técnica prototípica equivalente', 'El objeto hijo hereda del base', 'Agrega al menos un método o propiedad propia'],
            ['No hace falta usar class', 'La cadena prototípica debería quedar clara']
          ),
          language: 'javascript',
        },
        {
          title: 'Compose funcional',
          description:
            'Escribí una función `compose(...fns)` que ejecute funciones de derecha a izquierda. Buscamos una composición simple y entendible.',
          starterCode: `const compose = (...fns) => {
  // Tu código aquí
};`,
          evaluationRubric: rubric(
            ['Aplica funciones de derecha a izquierda', 'Funciona con varias funciones encadenadas', 'La implementación evita mutaciones innecesarias'],
            ['ReduceRight puede ayudarte', 'Pensá en cómo fluye un valor inicial por todas las funciones']
          ),
          language: 'javascript',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'Generador range',
          description:
            'Implementá `function* range(start, end)` para producir números de forma lazy. La meta es practicar generators y yield.',
          starterCode: `function* range(start, end) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa function* y yield', 'Produce el rango completo en orden', 'No materializa innecesariamente todo en un array'],
            ['Yield es la pieza clave', 'Pensá en un loop simple entre start y end']
          ),
          language: 'javascript',
        },
        {
          title: 'Async retry con backoff',
          description:
            'Creá `asyncRetry(fn, maxRetries)` para reintentar una función asíncrona con esperas crecientes. El objetivo es coordinar errores y timing.',
          starterCode: `async function asyncRetry(fn, maxRetries) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Reintenta la operación hasta un máximo configurable', 'Espera entre reintentos con un backoff simple', 'Propaga el error final si ya no puede recuperarse'],
            ['Una función sleep basada en Promise puede ayudarte', 'Separá intento actual de límite total']
          ),
          language: 'javascript',
        },
        {
          title: 'Validated object con Proxy',
          description:
            'Implementá `createValidatedObject(schema)` usando Proxy para validar tipos al asignar propiedades. Buscamos metaprogramación con propósito claro.',
          starterCode: `function createValidatedObject(schema) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa Proxy', 'Valida escrituras según el schema recibido', 'Lanza o maneja errores cuando el tipo no coincide'],
            ['El trap set es el corazón del problema', 'Reflect.set puede ayudarte a delegar el comportamiento válido']
          ),
          language: 'javascript',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'Event bus tipado por eventos',
          description:
            'Diseñá un event bus flexible con subscribe, unsubscribe y publish, cuidando que no se rompa si listeners se agregan o eliminan durante la emisión.',
          starterCode: `class EventBus {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Gestiona múltiples listeners por tópico', 'Permite desuscribirse sin inconsistencias', 'Tolera cambios en listeners durante publish sin romper el flujo'],
            ['Pensá en copiar listeners antes de iterar si hace falta', 'Map o Set pueden ordenar la solución']
          ),
          language: 'javascript',
        },
        {
          title: 'Memoize con WeakMap',
          description:
            'Implementá una memoización para funciones que usan objetos como clave, aprovechando WeakMap para no retener memoria innecesaria.',
          starterCode: `function memoizeObject(fn) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa WeakMap como caché principal', 'Cachea por identidad del objeto recibido', 'No impide la recolección de claves que ya no se usan'],
            ['La clave tiene que ser un objeto', 'Has y get te van a servir bastante']
          ),
          language: 'javascript',
        },
        {
          title: 'Scheduler de tareas asíncronas',
          description:
            'Construí una utilidad que ejecute tareas asíncronas con concurrencia máxima configurable. Queremos ver control de cola, resolución y errores.',
          starterCode: `async function runWithConcurrency(tasks, limit) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Respeta un límite de concurrencia', 'Resuelve todas las tareas manteniendo sus resultados asociados', 'Maneja errores sin dejar promesas colgadas'],
            ['Pensá en una cola de tareas pendientes', 'El desafío real es coordinar cuándo lanzar la próxima']
          ),
          language: 'javascript',
        },
      ],
    },
  },
  {
    moduleSlug: 'typescript-basics',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Modelar un usuario tipado',
          description:
            'Definí un tipo o interfaz `User` con id, name y email, y creá una función que reciba ese usuario y devuelva un saludo. El objetivo es practicar contratos básicos.',
          starterCode: `type User = {
  // Tu código aquí
}

function greetUser(user: User) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Declara correctamente las propiedades del usuario', 'Tipa la función con el contrato creado', 'Devuelve un string coherente usando los datos del usuario'],
            ['Pensá primero el shape de User', 'No uses any para salir del paso']
          ),
          language: 'typescript',
        },
        {
          title: 'Union type para ids',
          description:
            'Implementá una función `formatId` que acepte string o number y siempre devuelva string. La clave es usar unions y una salida consistente.',
          starterCode: `function formatId(id: string | number): string {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa una unión string | number', 'Retorna siempre string', 'La implementación maneja ambos casos sin romper el tipado'],
            ['String(id) puede ser suficiente', 'La firma importa tanto como la implementación']
          ),
          language: 'typescript',
        },
        {
          title: 'Formulario con tipos explícitos',
          description:
            'Tipá un estado simple de formulario con nombre, edad y estado activo. El objetivo es practicar tipos primitivos y funciones tipadas.',
          starterCode: `type FormState = {
  // Tu código aquí
}

function summarizeForm(state: FormState) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Modela correctamente strings, numbers y booleans', 'Usa el tipo en la firma de la función', 'La salida aprovecha datos tipados del estado'],
            ['No hace falta complejidad extra', 'Priorizá claridad en los nombres y el contrato']
          ),
          language: 'typescript',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'GetValue con keyof',
          description:
            'Implementá una función genérica `getValue<T, K extends keyof T>(obj, key)` que devuelva el valor correcto según la clave pedida.',
          starterCode: `function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa correctamente genéricos con keyof', 'Retorna T[K]', 'La implementación conserva seguridad de tipos'],
            ['La solución puede ser muy corta', 'El desafío real está en la firma']
          ),
          language: 'typescript',
        },
        {
          title: 'Patch con utility types',
          description:
            'Diseñá un helper `applyPatch` que reciba un objeto base y un Partial del mismo tipo. Buscamos reutilizar utility types con intención.',
          starterCode: `function applyPatch<T>(base: T, patch: Partial<T>): T {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa Partial<T> en el patch', 'Retorna un objeto del mismo tipo base', 'Combina datos sin perder el tipado principal'],
            ['Spread puede ayudarte en runtime', 'El tipo del retorno debería seguir siendo T']
          ),
          language: 'typescript',
        },
        {
          title: 'Type guard personalizado',
          description:
            'Creá un type guard `isCat(pet)` para distinguir entre Cat y Dog. La meta es practicar narrowing real y predicados de tipo.',
          starterCode: `type Cat = { meow: () => void }
type Dog = { bark: () => void }

function isCat(pet: Cat | Dog): pet is Cat {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Declara un predicado de tipo válido', 'La comprobación diferencia las variantes correctamente', 'La función habilita narrowing en código consumidor'],
            ['El operador in puede servir', 'Pensá en una propiedad distintiva']
          ),
          language: 'typescript',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'API response genérica',
          description:
            'Diseñá una interfaz genérica para respuestas paginadas con items, total y page, y usala con distintos tipos de dato. Queremos ver genéricos aplicados a diseño real.',
          starterCode: `interface PaginatedResponse<T> {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Modela correctamente una interfaz genérica', 'Permite reutilizar el mismo contrato con distintos tipos de item', 'Incluye metadata de paginación útil'],
            ['No pienses solo en items', 'La metadata también forma parte del contrato']
          ),
          language: 'typescript',
        },
        {
          title: 'Inferir schema con mapped types',
          description:
            'Implementá un tipo utilitario que convierta un objeto de campos a una versión readonly y opcional según una estrategia configurable. Buscamos mapped types con sentido.',
          starterCode: `type MutableToReadonlyOptional<T> = {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa mapped types', 'Transforma propiedades del tipo base sin duplicar manualmente', 'La solución demuestra comprensión de modificadores como readonly u optional'],
            ['Pensá en recorrer keyof T', 'Los modificadores de propiedades son parte del desafío']
          ),
          language: 'typescript',
        },
        {
          title: 'Builder tipado para consultas',
          description:
            'Diseñá una utilidad tipada para construir filtros de búsqueda sin perder autocompletado ni seguridad de propiedades. El objetivo es combinar generics, keyof y composición.',
          starterCode: `class QueryBuilder<T extends object> {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa genéricos para preservar el tipo del recurso', 'Permite agregar filtros sobre claves válidas del objeto', 'La API final es reutilizable y mantiene seguridad de tipos'],
            ['Keyof probablemente aparezca en métodos como where', 'Pensá en una API encadenable si te sirve']
          ),
          language: 'typescript',
        },
      ],
    },
  },
  {
    moduleSlug: 'react-fundamentals',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Card component con props',
          description:
            'Creá un componente React que reciba title y description como props y renderice una tarjeta simple. La idea es practicar composición básica.',
          starterCode: `type CardProps = {
  title: string
  description: string
}

export default function Card(props: CardProps) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Recibe y usa props tipadas o claras', 'Renderiza ambos datos en JSX válido', 'Mantiene un componente pequeño y legible'],
            ['Podés desestructurar props si te resulta más claro', 'No hace falta estado para este ejercicio']
          ),
          language: 'jsx',
        },
        {
          title: 'Counter con useState',
          description:
            'Implementá un contador con botón de incremento usando useState. El comportamiento tiene que estar conectado al render, no al DOM manual.',
          starterCode: `import { useState } from 'react'

export default function Counter() {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa useState', 'Actualiza el estado al hacer click', 'La interfaz muestra el valor actual del contador'],
            ['Pensá el botón como función del estado', 'No llames al setter durante el render']
          ),
          language: 'jsx',
        },
        {
          title: 'Lista renderizada con keys',
          description:
            'Renderizá una lista de tecnologías usando map y keys estables. El objetivo es practicar identidad de elementos en React.',
          starterCode: `const technologies = [
  { id: 1, name: 'React' },
  { id: 2, name: 'TypeScript' },
]

export default function TechList() {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa map para renderizar la colección', 'Asigna keys estables basadas en id', 'La salida final mantiene una estructura JSX válida'],
            ['La key va en el nodo repetido', 'No uses índices si ya tenés ids reales']
          ),
          language: 'jsx',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'Formulario controlado',
          description:
            'Construí un formulario controlado con nombre y mensaje usando useState. Queremos ver onChange, value y submit con preventDefault.',
          starterCode: `import { useState } from 'react'

export default function ContactForm() {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa estado para controlar inputs', 'Maneja onChange correctamente', 'Evita el submit nativo y usa los valores del estado'],
            ['Cada campo debería tener value y onChange', 'PreventDefault importa en submit']
          ),
          language: 'jsx',
        },
        {
          title: 'Sincronizar título con useEffect',
          description:
            'Implementá un componente que mantenga un nombre en estado y actualice document.title cada vez que cambie. La solución tiene que declarar dependencias correctas.',
          starterCode: `import { useEffect, useState } from 'react'

export default function TitlePreview() {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa useEffect para sincronizar con document.title', 'Declara dependencias correctas', 'El input y el estado mantienen el valor visible alineado'],
            ['Lo externo acá es document.title', 'Pensá qué variable usa el efecto']
          ),
          language: 'jsx',
        },
        {
          title: 'Context para tema visual',
          description:
            'Creá un contexto de tema con provider y un componente consumidor que muestre el valor actual. Buscamos evitar prop drilling innecesario.',
          starterCode: `import { createContext, useContext } from 'react'

// Tu código aquí`,
          evaluationRubric: rubric(
            ['Declara un contexto', 'Usa provider para compartir valor', 'Consume el valor con useContext en un componente hijo'],
            ['Pensá quién provee y quién consume', 'No uses contexto para TODO, pero sí para un dato transversal como tema']
          ),
          language: 'jsx',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'Custom hook useLocalStorage',
          description:
            'Implementá un custom hook que lea y persista estado en localStorage. La API debería ser reutilizable y cuidar sincronización inicial.',
          starterCode: `import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Encapsula lógica reutilizable en un hook', 'Lee un valor inicial desde localStorage cuando existe', 'Persiste cambios posteriores al storage'],
            ['El hook debería empezar con use', 'Pensá en qué pasa si no existe una clave guardada']
          ),
          language: 'jsx',
        },
        {
          title: 'Reducer para carrito de compras',
          description:
            'Construí un reducer con acciones add, remove y reset para manejar un carrito. Buscamos claridad en transiciones de estado complejas.',
          starterCode: `import { useReducer } from 'react'

// Tu código aquí`,
          evaluationRubric: rubric(
            ['Usa useReducer con acciones explícitas', 'Maneja agregar, quitar y resetear items', 'La lógica del reducer es pura y legible'],
            ['Pensá primero las acciones posibles', 'Reducer no debería mutar el estado original']
          ),
          language: 'jsx',
        },
        {
          title: 'Hook de fetch con cancelación',
          description:
            'Diseñá un hook reutilizable para cargar datos, manejar loading/error y evitar actualizaciones si el componente se desmonta. El objetivo es coordinar efectos con cuidado.',
          starterCode: `import { useEffect, useState } from 'react'

export function useFetch(url) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Maneja estados de loading, error y data', 'Hace cleanup o evita actualizar estado cuando ya no corresponde', 'Mantiene una API reusable para componentes consumidores'],
            ['UseEffect y cleanup van a ser importantes', 'Pensá cómo evitar setState luego del desmontaje']
          ),
          language: 'jsx',
        },
      ],
    },
  },
  {
    moduleSlug: 'nextjs-fundamentals',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Página base con App Router',
          description:
            'Escribí una página mínima de Next.js App Router con un título y un párrafo. La meta es respetar la convención de export default en page.tsx.',
          starterCode: `export default function Page() {
  return (
    <main>
      {/* Tu código aquí */}
    </main>
  )
}`,
          evaluationRubric: rubric(
            ['Usa export default function Page', 'Retorna JSX válido dentro de main', 'El contenido deja clara la intención de la página'],
            ['Page es una convención central del App Router', 'No hace falta lógica extra']
          ),
          language: 'typescript',
        },
        {
          title: 'Ruta dinámica de blog',
          description:
            'Construí el componente de una ruta dinámica que lea params.slug y muestre el valor en pantalla. El objetivo es practicar segments dinámicos.',
          starterCode: `export default async function BlogPostPage({ params }) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Lee el parámetro dinámico desde params', 'Renderiza el slug en la página', 'Mantiene una firma compatible con App Router'],
            ['Pensá en una carpeta [slug]', 'No hace falta fetch todavía, sí leer bien params']
          ),
          language: 'typescript',
        },
        {
          title: 'Metadata estática',
          description:
            'Agregá metadata con title y description a una página. La solución tiene que usar la Metadata API moderna de Next.js.',
          starterCode: `import type { Metadata } from 'next'

export const metadata: Metadata = {
  // Tu código aquí
}

export default function Page() {
  return <main>Metadata demo</main>
}`,
          evaluationRubric: rubric(
            ['Exporta metadata con title y description', 'Usa el tipo Metadata de Next.js', 'Mantiene la página funcionando junto con esa configuración'],
            ['La metadata forma parte del contrato de la página', 'Pensá en SEO básico y claro']
          ),
          language: 'typescript',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'Server Component con fetch',
          description:
            'Implementá una página async que obtenga una lista de posts desde el servidor y renderice sus títulos. Queremos ver data fetching directo en Server Components.',
          starterCode: `export default async function PostsPage() {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Declara un componente async del lado servidor', 'Usa fetch y espera la respuesta antes de renderizar', 'Mapea una lista de datos en JSX'],
            ['No uses useEffect para este caso', 'El componente puede esperar datos antes de renderizar']
          ),
          language: 'typescript',
        },
        {
          title: 'Client Component interactivo',
          description:
            'Creá un componente interactivo con useState y la directiva use client en la primera línea. La meta es decidir correctamente qué corre en cliente.',
          starterCode: `'use client'

import { useState } from 'react'

export default function SearchPreview() {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Incluye la directiva use client en el lugar correcto', 'Usa un hook del cliente como useState', 'La UI refleja una interacción real del usuario'],
            ['La directiva tiene que ir antes de imports', 'Sin ella, useState no corresponde en App Router']
          ),
          language: 'typescript',
        },
        {
          title: 'Route handler CRUD básico',
          description:
            'Implementá un route.ts con GET y POST para un recurso simple. La idea es practicar NextResponse y request.json().',
          starterCode: `import { NextResponse } from 'next/server'

export async function GET() {
  // Tu código aquí
}

export async function POST(request: Request) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa NextResponse.json', 'Lee el body con await request.json() en POST', 'Devuelve status coherentes para lectura y creación'],
            ['Pensá en 201 para creación', 'GET y POST son funciones exportadas distintas']
          ),
          language: 'typescript',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'Auth gate en Server Component',
          description:
            'Diseñá una página privada que verifique sesión del lado servidor y redirija si el usuario no está autenticado. Buscamos proteger datos antes del render.',
          starterCode: `import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Hace el chequeo de sesión en el servidor', 'Redirige antes de renderizar contenido privado cuando falta auth', 'Evita depender de window para seguridad'],
            ['La protección real tiene que ocurrir antes del render', 'Pensá en auth o cookies del lado servidor']
          ),
          language: 'typescript',
        },
        {
          title: 'Layout con loading y error state',
          description:
            'Modelá un segmento con layout compartido, loading.tsx y error.tsx. La idea es pensar arquitectura por segmentos y no solo páginas aisladas.',
          starterCode: `// describí o implementá layout.tsx, loading.tsx y error.tsx mínimos`,
          evaluationRubric: rubric(
            ['Distingue responsabilidades entre layout, loading y error', 'El error state contempla reintento o fallback razonable', 'La solución sigue convenciones del App Router'],
            ['Pensá qué persiste y qué se re-renderiza', 'Error.tsx con interacción necesita cliente']
          ),
          language: 'typescript',
        },
        {
          title: 'Server Action de mutación validada',
          description:
            'Implementá una Server Action para crear un recurso desde un formulario, con validación básica y respuesta clara. Buscamos mutación en el lugar correcto.',
          starterCode: `async function createPost(formData: FormData) {
  'use server'

  // Tu código aquí
}

export default function Page() {
  return <form action={createPost}>{/* ... */}</form>
}`,
          evaluationRubric: rubric(
            ['Usa la directiva use server dentro de la acción', 'Lee datos desde FormData y valida mínimos', 'Conecta la acción al formulario sin ejecutarla durante render'],
            ['Action recibe FormData, no un evento del navegador', 'La función se pasa a action como referencia']
          ),
          language: 'typescript',
        },
      ],
    },
  },
  {
    moduleSlug: 'nodejs-basics',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'CLI con process.argv',
          description:
            'Escribí un script Node que lea argumentos desde la terminal e imprima cada uno con su índice. La meta es practicar el runtime fuera del navegador.',
          starterCode: `const args = process.argv.slice(2)

// Tu código aquí`,
          evaluationRubric: rubric(
            ['Usa process.argv', 'Ignora correctamente argumentos internos de Node con slice(2) o equivalente', 'Imprime una salida clara y ordenada'],
            ['Process ya existe en Node', 'Un forEach o for tradicional alcanza']
          ),
          language: 'javascript',
        },
        {
          title: 'Leer archivo JSON',
          description:
            'Implementá una función async que lea un archivo JSON y devuelva su contenido parseado. Queremos ver fs/promises y manejo básico de rutas.',
          starterCode: `const fs = require('fs/promises')

async function readConfig() {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa fs/promises.readFile o equivalente', 'Parses el JSON leído', 'Mantiene una función async clara y utilizable'],
            ['Recordá usar utf8', 'Después de leer, necesitás JSON.parse']
          ),
          language: 'javascript',
        },
        {
          title: 'Servidor HTTP básico',
          description:
            'Creá un servidor HTTP nativo que responda JSON en la raíz. Buscamos comprensión del ciclo request-response sin frameworks.',
          starterCode: `const http = require('http')

// Tu código aquí`,
          evaluationRubric: rubric(
            ['Usa http.createServer', 'Responde con status y body coherentes', 'Cierra la respuesta correctamente'],
            ['Res.end es obligatorio', 'Podés setear Content-Type a application/json']
          ),
          language: 'javascript',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'API Express con rutas CRUD',
          description:
            'Construí una app Express con endpoints CRUD en memoria para un recurso simple. La solución tiene que usar express.json() y respuestas HTTP razonables.',
          starterCode: `const express = require('express')

const app = express()
app.use(express.json())

// Tu código aquí`,
          evaluationRubric: rubric(
            ['Define al menos GET, POST, PUT y DELETE', 'Usa express.json() para leer req.body', 'Maneja respuestas y status básicos de forma coherente'],
            ['Pensá colección y recurso individual', 'POST y DELETE suelen tener status distintos']
          ),
          language: 'javascript',
        },
        {
          title: 'Middleware de autenticación simple',
          description:
            'Implementá un middleware que verifique el header Authorization y corte la request si falta. Queremos ver composición de flujo con next().',
          starterCode: `function authMiddleware(req, res, next) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Lee el header Authorization', 'Responde 401 cuando no existe', 'Llama a next() cuando la request puede continuar'],
            ['No olvides early return al rechazar', 'El middleware tiene que decidir o ceder el control']
          ),
          language: 'javascript',
        },
        {
          title: 'Pool PostgreSQL seguro',
          description:
            'Creá una consulta con pg que lea usuarios por email usando parámetros y pool de conexiones. La clave es evitar SQL injection y manejar configuración.',
          starterCode: `const { Pool } = require('pg')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

async function findUserByEmail(email) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa un query parametrizado', 'Evita interpolar directamente el email dentro del SQL', 'Aprovecha un Pool para la conexión'],
            ['$1 es tu amigo en pg', 'La query y los datos del usuario deberían viajar separados']
          ),
          language: 'javascript',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'Servidor Express con manejo global de errores',
          description:
            'Diseñá una app Express con middlewares, rutas async y un manejador global de errores. Buscamos una estructura más mantenible que un archivo caótico.',
          starterCode: `const express = require('express')

const app = express()

// Tu código aquí`,
          evaluationRubric: rubric(
            ['Incluye middleware global de errores con cuatro parámetros', 'Las rutas async propagan errores de forma controlada', 'La estructura separa responsabilidades razonablemente'],
            ['Pensá en next(error) o try/catch', 'El middleware de error no es igual a uno normal']
          ),
          language: 'javascript',
        },
        {
          title: 'Rate limiter de login',
          description:
            'Implementá un rate limiter simple por IP o email para proteger el login contra fuerza bruta. Queremos ver ventanas de tiempo y limpieza básica.',
          starterCode: `const attempts = new Map()

function registerAttempt(key) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Cuenta intentos en una ventana temporal', 'Bloquea temporalmente cuando supera el umbral', 'Limpia o reinicia el estado cuando corresponde'],
            ['No alcanza con un contador eterno', 'Pensá en timestamps guardados por clave']
          ),
          language: 'javascript',
        },
        {
          title: 'Dockerfile de producción para Node',
          description:
            'Escribí un Dockerfile razonable para una app Node/Express en producción. La solución debería contemplar workdir, dependencias, puerto y comando de arranque.',
          starterCode: `# Tu Dockerfile acá`,
          evaluationRubric: rubric(
            ['Usa una imagen base válida de Node', 'Copia dependencias antes que el resto del código para mejorar cache', 'Define un comando final de arranque y expone el puerto'],
            ['Pensá el contenedor como una receta reproducible', 'El orden COPY package*.json -> install -> COPY resto suele ayudar']
          ),
          language: 'javascript',
        },
      ],
    },
  },
  {
    moduleSlug: 'databases-basics',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'SELECT con filtro útil',
          description:
            'Escribí una consulta SQL que obtenga nombre y email de usuarios activos de un país específico. El foco está en SELECT y WHERE bien pensados.',
          starterCode: `SELECT 
FROM users
WHERE ;`,
          evaluationRubric: rubric(
            ['Selecciona columnas relevantes', 'Usa WHERE con filtros claros', 'La sintaxis SQL es válida y legible'],
            ['Pensá en name, email y status/country', 'No te olvides del FROM antes del WHERE']
          ),
          language: 'sql',
        },
        {
          title: 'INSERT de producto',
          description:
            'Creá una sentencia INSERT para agregar un producto con nombre, precio y categoría. Queremos ver un CRUD básico pero prolijo.',
          starterCode: `INSERT INTO products ()
VALUES ();`,
          evaluationRubric: rubric(
            ['Incluye columnas y valores compatibles', 'Usa una sintaxis INSERT válida', 'El ejemplo refleja datos realistas'],
            ['Pensá columnas antes que valores', 'No mezcles tipos sin sentido']
          ),
          language: 'sql',
        },
        {
          title: 'Modelo simple de blog',
          description:
            'Diseñá tablas mínimas para users, posts y comments con sus claves principales. El objetivo es practicar entidades y relaciones básicas.',
          starterCode: `-- Creá las tablas mínimas acá`,
          evaluationRubric: rubric(
            ['Incluye al menos users, posts y comments', 'Define primary keys', 'Modela relaciones básicas entre autor, post y comentario'],
            ['Pensá qué tabla referencia a cuál', 'No hace falta un modelo gigante, sí coherente']
          ),
          language: 'sql',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'JOIN entre usuarios y pedidos',
          description:
            'Escribí una consulta que una users con orders para mostrar el nombre del usuario y el total del pedido. Queremos ver joins por intención y no por azar.',
          starterCode: `SELECT 
FROM users u
JOIN orders o ON ;`,
          evaluationRubric: rubric(
            ['Usa un JOIN válido', 'Relaciona correctamente claves primaria y foránea', 'Selecciona datos útiles de ambas tablas'],
            ['Pensá qué campo de orders apunta a users', 'Los alias pueden hacer la consulta más legible']
          ),
          language: 'sql',
        },
        {
          title: 'Normalización de pedidos',
          description:
            'Rediseñá una tabla de pedidos desnormalizada separando customers, products y order_items cuando haga falta. El foco está en evitar redundancia.',
          starterCode: `-- Tabla problemática:
-- orders(id, customer_name, product_name, product_price, quantity)

-- Tu propuesta acá`,
          evaluationRubric: rubric(
            ['Detecta duplicación de datos de cliente o producto', 'Propone tablas separadas con foreign keys', 'El diseño final reduce anomalías de actualización'],
            ['Si cambia el precio de un producto no debería obligarte a editar mil pedidos históricos', 'Pensá en muchas compras con un mismo producto']
          ),
          language: 'sql',
        },
        {
          title: 'Transacción de transferencia',
          description:
            'Implementá una transacción SQL o pseudocódigo SQL para transferir saldo entre cuentas sin dejar estados intermedios inconsistentes.',
          starterCode: `BEGIN;

-- Tu código aquí

COMMIT;`,
          evaluationRubric: rubric(
            ['Usa BEGIN y COMMIT o ROLLBACK según corresponda', 'Modela débito y crédito como una unidad atómica', 'Considera manejo del caso de error'],
            ['Si una parte falla, todo debería volver atrás', 'ACID acá es el concepto importante']
          ),
          language: 'sql',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'Optimizar consulta con índices',
          description:
            'Analizá una consulta frecuente por customer_id y fecha, y proponé índices razonables. Buscamos criterio de performance, no indexar todo sin pensar.',
          starterCode: `-- Consulta:
SELECT *
FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC;

-- Tu propuesta acá`,
          evaluationRubric: rubric(
            ['Identifica columnas relevantes para filtro y orden', 'Propone índices con justificación razonable', 'Explica por qué el índice actual o primario no alcanza'],
            ['WHERE y ORDER BY son pistas importantes', 'Podés considerar índices compuestos si lo justificás']
          ),
          language: 'sql',
        },
        {
          title: 'Schema SQL de red social',
          description:
            'Diseñá un schema relacional para una red social con usuarios, publicaciones, comentarios y follows o likes. La solución tiene que contemplar integridad y consultas reales.',
          starterCode: `-- Tu schema acá`,
          evaluationRubric: rubric(
            ['Modela entidades y relaciones principales de la red social', 'Incluye claves primarias y foráneas', 'El esquema soporta consultas realistas como feed, comentarios y vínculos entre usuarios'],
            ['Pensá en relaciones uno a muchos y muchos a muchos', 'El diseño importa tanto como la sintaxis']
          ),
          language: 'sql',
        },
        {
          title: 'Patrones ORM con Prisma',
          description:
            'Escribí un pequeño modelo Prisma con relación User-Post y operaciones CRUD básicas tipadas. Buscamos entender cómo el ORM refleja el diseño relacional.',
          starterCode: `model User {
  id    Int    @id @default(autoincrement())
  email String @unique
}

model Post {
  id    Int    @id @default(autoincrement())
  title String
}`,
          evaluationRubric: rubric(
            ['Define una relación coherente entre modelos', 'Usa Prisma Client o al menos diseña operaciones CRUD acordes al modelo', 'Mantiene consistencia entre schema y uso esperado'],
            ['El ORM no reemplaza el modelado, lo refleja', 'Pensá en foreign keys y relación en ambos lados']
          ),
          language: 'sql',
        },
      ],
    },
  },
  {
    moduleSlug: 'auth-basics',
    challenges: {
      [DifficultyLevel.JUNIOR]: [
        {
          title: 'Diferenciar auth y authorization',
          description:
            'Implementá una utilidad simple que reciba un usuario autenticado y determine si puede acceder a un recurso según su rol. Buscamos separar identidad de permisos.',
          starterCode: `function canAccessAdminPanel(user) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Separa identidad de autorización', 'No usa contraseñas hardcodeadas para autorizar acceso', 'Decide según información del usuario autenticado'],
            ['Primero identidad, después permisos', 'Un panel admin no debería habilitarse por cualquier señal ambigua']
          ),
          language: 'javascript',
        },
        {
          title: 'Hash de contraseñas con bcrypt',
          description:
            'Escribí una función async que genere un hash seguro a partir de una contraseña. La solución tiene que usar bcrypt con rounds razonables.',
          starterCode: `import bcrypt from 'bcryptjs'

async function hashPassword(password) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa bcrypt.hash', 'No devuelve ni guarda la contraseña en texto plano', 'Mantiene una firma asíncrona adecuada'],
            ['Hash y compare son APIs distintas', 'El costo puede venir en una variable saltRounds']
          ),
          language: 'javascript',
        },
        {
          title: 'Cookie de sesión segura',
          description:
            'Configurá una cookie de sesión con flags defensivos básicos. Queremos ver httpOnly, secure y sameSite con una intención clara.',
          starterCode: `response.cookie('sessionId', sessionId, {
  // Tu código aquí
})`,
          evaluationRubric: rubric(
            ['Activa httpOnly', 'Configura secure y sameSite de forma razonable', 'La cookie protege mejor una sesión sensible'],
            ['Una cookie de auth no debería quedar disponible para cualquier script del navegador', 'Pensá en mitigación básica de XSS y CSRF']
          ),
          language: 'javascript',
        },
      ],
      [DifficultyLevel.MID]: [
        {
          title: 'Login con sesión en memoria',
          description:
            'Implementá login y logout usando un Map como session store y una cookie con sessionId. El foco está en flujo y consistencia, no en persistencia real.',
          starterCode: `const sessionStore = new Map()

function createSession(userId) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Genera un sessionId y lo asocia al usuario', 'Permite recuperar y destruir sesiones', 'Piensa el flujo completo de login y logout'],
            ['Una cookie debería guardar solo el identificador', 'El estado real de la sesión vive en el servidor']
          ),
          language: 'javascript',
        },
        {
          title: 'JWT access token con expiración',
          description:
            'Creá una función que firme un JWT de acceso con sub, role y expiración corta. Queremos ver claims útiles y manejo sano del secreto.',
          starterCode: `import jwt from 'jsonwebtoken'

function issueAccessToken(user) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Usa jwt.sign', 'Firma con un secreto desde el entorno', 'Incluye subject o claims mínimos y expiración razonable'],
            ['No hardcodees el secreto', 'Recordá que JWT firmado no implica cifrado del contenido']
          ),
          language: 'javascript',
        },
        {
          title: 'RBAC por permisos',
          description:
            'Implementá una política RBAC simple basada en roles y permisos. La función principal debería responder si un usuario puede ejecutar cierta acción.',
          starterCode: `const rolePermissions = {
  admin: [],
  teacher: [],
  student: [],
}

function authorize(user, permission) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Modela permisos por rol en una estructura clara', 'La autorización consulta permisos y no compara role con permission directamente', 'La función devuelve una decisión booleana coherente'],
            ['Role no es lo mismo que permission', 'Includes puede servir una vez que tengas el mapa correcto']
          ),
          language: 'javascript',
        },
      ],
      [DifficultyLevel.SENIOR]: [
        {
          title: 'Refresh token rotation',
          description:
            'Diseñá un flujo de access token corto + refresh token más largo, con validación y rotación del refresh. Buscamos seguridad operacional básica.',
          starterCode: `const refreshStore = new Map()

function issueTokens(user) {
  // Tu código aquí
}

function refreshSession(refreshToken) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Emite access y refresh tokens con expiraciones distintas', 'Valida el refresh antes de generar un nuevo access token', 'Considera almacenamiento o invalidación mínima del refresh token'],
            ['No uses el mismo token para todo', 'El refresh merece más control porque dura más']
          ),
          language: 'javascript',
        },
        {
          title: 'OAuth callback con state seguro',
          description:
            'Implementá la lógica central de un callback OAuth que verifique state antes de intercambiar el code por tokens. La meta es evitar un flujo ingenuo y vulnerable.',
          starterCode: `async function handleOAuthCallback({ code, state, expectedState }) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Verifica state antes del intercambio', 'Rechaza el flujo cuando state no coincide', 'Solo procesa el code en el camino válido'],
            ['Loguear state no es validarlo', 'Primero comprobá integridad del flujo, después pedí tokens']
          ),
          language: 'javascript',
        },
        {
          title: 'Pipeline de seguridad para login',
          description:
            'Diseñá un flujo de login robusto con hashing, rate limiting, mensajes seguros y cookies defensivas. Queremos una solución integral, no un parche aislado.',
          starterCode: `async function login(request, response) {
  // Tu código aquí
}`,
          evaluationRubric: rubric(
            ['Integra validación de credenciales, rate limiting y creación de sesión o token', 'Evita filtrar información sensible en mensajes o storage inseguros', 'Configura respuesta final con medidas defensivas razonables'],
            ['Pensá en capas de defensa', 'La seguridad real es combinación de decisiones, no una sola librería']
          ),
          language: 'javascript',
        },
      ],
    },
  },
]

const difficultyOrder: DifficultyLevel[] = [
  DifficultyLevel.JUNIOR,
  DifficultyLevel.MID,
  DifficultyLevel.SENIOR,
]

export async function seedChallenges(prisma: PrismaClient): Promise<void> {
  for (const moduleSeed of challengeCatalog) {
    const module = await prisma.module.findFirst({
      where: { slug: moduleSeed.moduleSlug },
      select: { id: true },
    })

    if (!module) {
      console.warn(`Skipping challenge seed: module ${moduleSeed.moduleSlug} not found`)
      continue
    }

    for (const difficulty of difficultyOrder) {
      const challenges = moduleSeed.challenges[difficulty]

      for (const [index, challenge] of challenges.entries()) {
        const order = index + 1

        await prisma.challenge.upsert({
          where: {
            moduleId_difficulty_order: {
              moduleId: module.id,
              difficulty,
              order,
            },
          },
          update: {
            title: challenge.title,
            description: challenge.description,
            starterCode: challenge.starterCode,
            evaluationRubric: challenge.evaluationRubric,
            language: challenge.language,
          },
          create: {
            moduleId: module.id,
            difficulty,
            order,
            title: challenge.title,
            description: challenge.description,
            starterCode: challenge.starterCode,
            evaluationRubric: challenge.evaluationRubric,
            language: challenge.language,
          },
        })
      }
    }
  }
}
