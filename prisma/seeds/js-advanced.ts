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
    slug: "closures-scope-avanzado",
    title: "Closures y Scope Avanzado",
    order: 1,
    theory:
      "<h2>Por qué una función puede recordar variables aunque su creadora ya terminó</h2><p>Para entender closures en serio tenés que separar dos ideas: contexto de ejecución y entorno léxico. Cada vez que una función se ejecuta, JavaScript crea un execution context con referencias a sus variables, parámetros, valor de this y scope exterior. Ese contexto vive mientras la función corre, pero además queda conectado a un lexical environment, que es la estructura interna donde el motor resuelve nombres de variables. Una closure aparece cuando una función interna sigue teniendo acceso a ese entorno exterior aun después de que la función contenedora terminó.</p><p>Por eso las closures no son magia ni una excepción rara: son una consecuencia directa del scope léxico. Se usan todo el tiempo en factory functions para crear funciones especializadas, en memoización para cachear cálculos costosos, en el module pattern para encapsular estado privado y en IIFE para generar scopes aislados. También explican bugs clásicos con <code>var</code> dentro de loops, porque <code>var</code> comparte el mismo binding de función mientras <code>let</code> crea uno nuevo por iteración. Cuando entendés esto, dejás de memorizar trucos y empezás a ver cómo el motor enlaza referencias reales.</p><pre><code>function makeCounter() {\n  let count = 0;\n  return function () {\n    count += 1;\n    return count;\n  };\n}\n\nconst counter = makeCounter();\ncounter();\ncounter();</code></pre><p>La clave no es solo que funcione, sino entender por qué esa variable sigue viva y accesible.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la factory function",
        description: "Completa la función para que multiplique por el factor dado",
        starterCode:
          "function makeMultiplier(factor) {\n  return function(n) {\n    return n ___ factor;\n  };\n}",
        evaluationRubric: rubric(
          [
            "Reemplaza el espacio en blanco con el operador *",
            "La función retornada usa el factor capturado por closure",
          ],
          [
            "La operación correcta multiplica n por factor",
            "Pensá en el operador aritmético de multiplicación",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el bug de closure en loop",
        description: "Este código siempre imprime el mismo número. Encuentra y corrige el bug.",
        starterCode:
          "for (var i = 0; i < 3; i++) {\n  setTimeout(function() {\n    console.log(i);\n  }, 100);\n}",
        evaluationRubric: rubric(
          [
            "Cambia var por let en el loop",
            "Cada iteración conserva su propio valor de i",
          ],
          [
            "El problema está en cómo se comparte la variable i",
            "let crea un binding distinto por iteración",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa memoize",
        description:
          "Escribe una función memoize que cachea los resultados de cualquier función para evitar cálculos repetidos",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Devuelve una nueva función que reutiliza resultados previos",
            "Guarda una caché dentro de una closure",
            "Evita recalcular cuando recibe los mismos argumentos",
          ],
          [
            "Podés usar un Map u objeto para la caché interna",
            "La caché debe vivir fuera de la función retornada pero dentro de memoize",
          ]
        ),
      },
    ],
  },
  {
    slug: "prototipos-herencia-avanzado",
    title: "Prototipos y Herencia Avanzada",
    order: 2,
    theory:
      "<h2>Cómo heredan los objetos en JavaScript de verdad</h2><p>JavaScript no nació con herencia clásica basada en clases; nació con objetos enlazados a otros objetos mediante una cadena de prototipos. Cada objeto tiene internamente un slot llamado <code>[[Prototype]]</code> que apunta a otro objeto o a <code>null</code>. Cuando intentás leer una propiedad, el motor primero busca en el objeto actual y, si no la encuentra, sube por esa cadena hasta llegar al final. Eso es la prototype chain.</p><p>Para inspeccionar esa relación conviene usar <code>Object.getPrototypeOf()</code>. Vas a ver mucho <code>__proto__</code> en tutoriales viejos, pero es una API legacy y no debería ser tu primera opción. Si querés crear explícitamente un objeto con cierto prototipo, la herramienta clara es <code>Object.create()</code>. La sintaxis de <code>class</code> hace más familiar la herencia para quienes vienen de otros lenguajes, pero sigue siendo azúcar sintáctica sobre el mismo sistema prototípico. Por eso entender prototipos te da una base más sólida que aprender solo <code>extends</code> y <code>super</code>.</p><p>También hay que saber cuándo NO profundizar cadenas de herencia. En muchos casos los mixins son una alternativa más flexible: en vez de tener una jerarquía rígida, copiás capacidades específicas a un objeto destino. Ese enfoque evita acoplamientos innecesarios y suele encajar mejor con la naturaleza composicional de JavaScript.</p><pre><code>const animal = {\n  speak() {\n    return 'Sonido';\n  }\n};\n\nconst dog = Object.create(animal);\ndog.bark = function () {\n  return 'Guau';\n};</code></pre><p>Si entendés prototipos, la herencia en JavaScript deja de parecer prestada y pasa a tener sentido propio.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa Object.create",
        description: "Crea un objeto dog que herede de animal usando Object.create",
        starterCode:
          "const animal = { speak() { return 'Sonido'; } };\nconst dog = Object.___(animal);\ndog.bark = function() { return 'Guau'; };",
        evaluationRubric: rubric(
          [
            "Completa con create",
            "dog hereda de animal mediante el prototipo",
          ],
          [
            "No querés acceder al prototipo, querés crear un objeto nuevo",
            "Pensá en el método estático de Object que recibe un prototipo",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige la herencia prototípica",
        description: "El constructor padre no se llama correctamente. Corrige el código.",
        starterCode:
          "function Animal(name) {\n  this.name = name;\n}\nfunction Dog(name) {\n  Animal(name);\n}\nDog.prototype = Object.create(Animal.prototype);",
        evaluationRubric: rubric(
          [
            "Reemplaza Animal(name) por Animal.call(this, name)",
            "El constructor padre inicializa la instancia correcta",
          ],
          [
            "Dentro de Dog necesitás enlazar this al constructor padre",
            "call permite invocar Animal usando la instancia actual",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa función mixin",
        description:
          "Escribe una función mixin(target, ...sources) que copie métodos de múltiples objetos fuente al objeto destino",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Acepta un target y múltiples sources",
            "Copia propiedades o métodos de cada source al target",
            "Devuelve el objeto destino enriquecido",
          ],
          [
            "Podés iterar las fuentes con for...of",
            "Object.keys o Object.assign pueden ayudarte a copiar",
          ]
        ),
      },
    ],
  },
  {
    slug: "patrones-funcionales",
    title: "Programación Funcional en JavaScript",
    order: 3,
    theory:
      "<h2>Cómo reducir efectos colaterales y componer comportamiento</h2><p>La programación funcional en JavaScript no significa convertir todo en teoría académica. Significa preferir funciones puras, datos inmutables y composición clara. Una función pura siempre devuelve la misma salida para la misma entrada y no produce side effects observables. Eso hace que el código sea más fácil de probar, razonar y reutilizar. En cambio, cuando una función modifica variables externas, toca estado global o muta argumentos, el comportamiento se vuelve más difícil de seguir.</p><p>La inmutabilidad va de la mano con esta idea: en lugar de mutar una estructura existente, creás una nueva versión derivada. Después aparecen las higher-order functions, que reciben funciones como argumento o devuelven funciones nuevas. Ahí entran <code>map</code>, <code>filter</code>, <code>reduce</code>, pero también utilidades más avanzadas como <code>compose</code>, currying y partial application. Componer funciones te permite encadenar pequeñas transformaciones con responsabilidad clara. Currying transforma una función de varios argumentos en una cadena de funciones unarias; partial application fija algunos argumentos de antemano para obtener una función más específica.</p><p>Estos patrones no son lujo intelectual. Son la base de reducers, hooks y muchas APIs modernas de React y del ecosistema JavaScript. Cuando adoptás este estilo con criterio, tu código deja de ser una secuencia de pasos con estado escondido y empieza a expresar transformaciones explícitas.</p><pre><code>const add = (a) => (b) => a + b;\nconst double = (n) => n * 2;\nconst increment = (n) => n + 1;\nconst result = [1, 2, 3]\n  .map(double)\n  .map(increment);</code></pre><p>La idea central es simple: menos sorpresa, más composición.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa compose",
        description: "Completa la función compose que aplica funciones de derecha a izquierda",
        starterCode:
          "const compose = (...fns) => x =>\n  fns.___((v, f) => f(v), x);",
        evaluationRubric: rubric(
          [
            "Completa con reduceRight",
            "Las funciones se aplican de derecha a izquierda",
          ],
          [
            "reduce iría en el orden contrario",
            "Necesitás recorrer el array desde el final",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Convierte función impura en pura",
        description: "Esta función tiene side effects. Conviértela en una función pura.",
        starterCode:
          "let total = 0;\nfunction addToTotal(n) {\n  total += n;\n  return total;\n}",
        evaluationRubric: rubric(
          [
            "Elimina la dependencia del estado global total",
            "La solución esperada es function add(currentTotal, n) { return currentTotal + n; }",
          ],
          [
            "La función no debería modificar una variable externa",
            "Hacé que el total actual entre como argumento",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa curry",
        description:
          "Escribe curry(fn) que convierte una función de múltiples argumentos en una función currificada",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Recibe una función original y devuelve una versión currificada",
            "Acumula argumentos hasta alcanzar la aridad necesaria",
            "Ejecuta la función original cuando ya tiene suficientes argumentos",
          ],
          [
            "fn.length puede ayudarte a conocer cuántos argumentos espera",
            "Podés devolver otra función mientras falten argumentos",
          ]
        ),
      },
    ],
  },
  {
    slug: "iteradores-generadores",
    title: "Iteradores y Generadores",
    order: 4,
    theory:
      "<h2>Cómo producir valores de forma lazy en lugar de calcular todo de una</h2><p>JavaScript tiene un protocolo de iteración formal. Un objeto es iterable si expone <code>Symbol.iterator</code> y ese método devuelve un iterador con una función <code>next()</code>. Cada llamada a <code>next()</code> devuelve un objeto con la forma <code>{ value, done }</code>. Sobre esa base funcionan construcciones que usás todos los días sin pensar demasiado, como <code>for...of</code>, el spread operator sobre arrays y muchas APIs del lenguaje.</p><p>Los generadores simplifican muchísimo la creación de iteradores. Se escriben con <code>function*</code> y usan <code>yield</code> para pausar la ejecución y entregar un valor. Después, cuando el consumidor pide el siguiente valor, la función continúa desde donde había quedado. Esa pausa controlada habilita lazy evaluation: producir solo lo que hace falta cuando hace falta. Con eso podés modelar secuencias infinitas, flujos de datos muy grandes, pipelines paso a paso y hasta generadores asíncronos cuando combinás esta idea con Promises.</p><p>La ganancia conceptual es fuerte: dejás de pensar en una colección ya materializada y empezás a pensar en una fuente de valores. Eso importa muchísimo cuando querés evitar trabajo innecesario o representar secuencias potencialmente infinitas. Entender iteradores y generadores también te ayuda a leer mejor librerías modernas y a diseñar APIs más expresivas.</p><pre><code>function* range(start, end) {\n  for (let i = start; i <= end; i += 1) {\n    yield i;\n  }\n}\n\nfor (const value of range(1, 3)) {\n  console.log(value);\n}</code></pre><p>Acá el lenguaje te deja producir valores bajo demanda, no solo almacenarlos todos de antemano.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el generador range",
        description: "Completa el generador que produce números en un rango",
        starterCode:
          "function* range(start, end) {\n  for (let i = start; i <= end; i++) {\n    ___ i;\n  }\n}",
        evaluationRubric: rubric(
          [
            "Completa con yield",
            "El generador produce cada valor del rango en orden",
          ],
          [
            "No querés devolver una sola vez, querés pausar y seguir",
            "La palabra clave específica de generadores empieza con y",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el generador infinito",
        description: "El generador produce siempre el mismo valor. Corrige el bug.",
        starterCode:
          "function* naturals() {\n  let n = 1;\n  while (true) {\n    yield n;\n  }\n}",
        evaluationRubric: rubric(
          [
            "Agrega el incremento de n dentro del loop",
            "La solución mínima correcta es yield n++",
          ],
          [
            "El problema es que n nunca cambia",
            "Podés incrementar en una línea aparte o durante el yield",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Generador de Fibonacci infinito",
        description:
          "Escribe un generador que produzca la secuencia de Fibonacci infinitamente",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa function* y yield",
            "Produce la secuencia de Fibonacci sin límite fijo",
            "Actualiza correctamente los dos valores previos en cada iteración",
          ],
          [
            "Necesitás guardar dos números consecutivos",
            "Un while true puede servir para modelar la secuencia infinita",
          ]
        ),
      },
    ],
  },
  {
    slug: "async-avanzado",
    title: "Async/Await en Profundidad",
    order: 5,
    theory:
      "<h2>Cómo coordina JavaScript tareas asíncronas sin detener el hilo principal</h2><p>Cuando hablás de async/await en serio, en realidad estás hablando del event loop. El call stack ejecuta trabajo sincrónico. Cuando una operación externa tarda, como un timer o una petición de red, JavaScript delega esa espera y sigue con otras tareas. Después entra en juego la task queue para callbacks de <code>setTimeout</code>, I/O y eventos, mientras que la microtask queue procesa callbacks de Promises con prioridad mayor. Esa diferencia explica por qué una promesa resuelta suele ejecutarse antes que un timer con cero milisegundos.</p><p>Las Promises tienen tres estados: pending, fulfilled y rejected. Sobre ellas existen utilidades con comportamientos distintos. <code>Promise.all</code> falla si una falla; <code>Promise.race</code> se resuelve o rechaza con la primera que termina; <code>Promise.allSettled</code> espera todas y devuelve el estado individual de cada una; <code>Promise.any</code> se queda con la primera exitosa. <code>async</code> y <code>await</code> no inventan otra cosa: son azúcar sintáctica sobre Promises. Una función <code>async</code> siempre devuelve una Promise y <code>await</code> suspende esa función, no el thread completo.</p><p>Por eso el manejo de errores sigue siendo central. Si usás <code>await</code>, tenés que envolver llamadas riesgosas en <code>try/catch</code> y verificar <code>response.ok</code> cuando hacés fetch. Si no, terminás con fallos silenciosos o datos inconsistentes. Entender estas capas te da control real sobre la asincronía.</p><pre><code>async function loadPair() {\n  const results = await Promise.allSettled([\n    fetch('/api/users'),\n    fetch('/api/posts')\n  ]);\n  return results;\n}</code></pre><p>La promesa no es que el código sea más corto; la promesa es que sea más legible sin perder precisión conceptual.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa Promise.allSettled",
        description: "Usa el método correcto para esperar todas las promesas sin fallar si alguna rechaza",
        starterCode:
          "const results = await Promise.___(promises);\nconst exitosas = results.filter(r => r.status === 'fulfilled');",
        evaluationRubric: rubric(
          [
            "Completa con allSettled",
            "La solución permite inspeccionar promesas cumplidas y rechazadas sin abortar todo",
          ],
          [
            "all no sirve porque rechaza al primer error",
            "Necesitás el método que devuelve status por cada resultado",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el manejo de errores async",
        description: "Esta función async no maneja errores ni verifica si la respuesta fue exitosa",
        starterCode:
          "async function fetchUser(id) {\n  const res = await fetch('/api/users/' + id);\n  return res.json();\n}",
        evaluationRubric: rubric(
          [
            "Envuelve el fetch en try/catch",
            "Agrega if (!res.ok) throw new Error(res.statusText)",
            "Mantiene el parseo JSON solo para respuestas exitosas",
          ],
          [
            "Un await puede rechazar y debería manejarse",
            "Antes de hacer res.json conviene validar res.ok",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa retry con backoff",
        description:
          "Escribe una función asyncRetry(fn, maxRetries) que reintenta una promesa fallida con espera exponencial entre intentos",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Reintenta la función asíncrona hasta un máximo configurable",
            "Espera más tiempo en cada reintento usando backoff exponencial",
            "Lanza el error final si ya no quedan reintentos",
          ],
          [
            "Podés crear una función sleep basada en Promise y setTimeout",
            "El delay puede duplicarse en cada intento",
          ]
        ),
      },
    ],
  },
  {
    slug: "modulos-es6-avanzado",
    title: "Módulos ES6 Avanzado",
    order: 6,
    theory:
      "<h2>Cómo organizar dependencias y carga de código sin mezclar responsabilidades</h2><p>Los módulos ES6 cambiaron la forma de estructurar aplicaciones JavaScript. Con named exports podés exportar varios símbolos explícitos, mientras que con default export exponés una única cosa principal. Ninguno es mágico; cada forma comunica una intención distinta. También existen los re-exports, muy usados para centralizar APIs públicas desde un archivo índice. Ahí aparecen los barrel files, comunes en librerías de componentes: un <code>index.ts</code> que reexporta piezas de una carpeta para simplificar imports.</p><p>Otro concepto importante es el <code>import()</code> dinámico. A diferencia del import estático, devuelve una Promise y permite lazy loading o code splitting: cargar un módulo pesado solo cuando realmente hace falta. Eso es clave en performance de aplicaciones grandes. También necesitás distinguir CommonJS de ESM. <code>require</code> y <code>module.exports</code> pertenecen al modelo viejo de Node; <code>import</code> y <code>export</code> responden al estándar moderno. Mezclarlos sin criterio suele traer sorpresas.</p><p>Un clásico dolor de cabeza son las circular dependencies. Si el módulo A importa B y B importa A, alguno puede recibir valores incompletos o <code>undefined</code> durante la inicialización. La salida sana suele ser extraer la dependencia compartida a un tercer módulo. Entender módulos no es solo escribir imports prolijos: es diseñar límites claros y evitar acoplamientos problemáticos.</p><pre><code>export { Button } from './Button';\nexport { Input } from './Input';\n\nasync function loadCharts() {\n  const module = await import('./charts');\n  module.renderCharts();\n}</code></pre><p>Cuando organizás bien los módulos, el sistema se vuelve mantenible y predecible.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el barrel file",
        description: "Completa las exportaciones del archivo index.ts para re-exportar todos los componentes",
        starterCode:
          "export { Button } from './Button';\nexport { ___ } from './Input';\nexport { Modal } from './Modal';",
        evaluationRubric: rubric(
          [
            "Completa con Input",
            "El archivo index reexporta los tres componentes pedidos",
          ],
          [
            "Tenés que repetir el nombre del símbolo exportado desde Input",
            "No hace falta inventar alias",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Identifica la dependencia circular",
        description: "Estos dos archivos se importan mutuamente causando valores undefined. Describe cómo solucionarlo.",
        starterCode:
          "// a.ts\nimport { helperB } from './b';\nexport const helperA = () => helperB() + '-A';\n\n// b.ts\nimport { helperA } from './a';\nexport const helperB = () => helperA() + '-B';",
        evaluationRubric: rubric(
          [
            "Identifica que existe una dependencia circular entre a.ts y b.ts",
            "Propone extraer la lógica compartida a un tercer archivo c.ts",
          ],
          [
            "El problema no es de sintaxis, es de diseño entre módulos",
            "Separar la parte compartida rompe el ciclo de imports",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa lazy loading con dynamic import",
        description:
          "Escribe código que solo cargue un módulo pesado cuando el usuario hace clic en un botón, mostrando estado de carga",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa import() dinámico dentro del handler de click",
            "Muestra algún estado de carga antes o durante la importación",
            "Ejecuta funcionalidad del módulo solo después de cargarlo",
          ],
          [
            "Podés cambiar textContent del botón o de un status",
            "Recordá que import() devuelve una Promise",
          ]
        ),
      },
    ],
  },
  {
    slug: "weakmap-weakset-memoria",
    title: "WeakMap, WeakSet y Gestión de Memoria",
    order: 7,
    theory:
      "<h2>Cómo evitar referencias innecesarias que impiden liberar memoria</h2><p>JavaScript usa garbage collection para recuperar memoria de objetos que ya no tienen referencias alcanzables. Eso significa que no liberás memoria manualmente como en otros lenguajes, pero sí podés crear estructuras que mantengan referencias sin querer y entonces provoquen leaks. Un <code>Map</code> sostiene referencias fuertes a sus claves y valores; mientras la clave siga dentro del mapa, el recolector no puede liberar ese objeto. En cambio, un <code>WeakMap</code> mantiene claves débiles: si una clave objeto deja de tener otras referencias vivas, puede recolectarse junto con su valor asociado.</p><p>Por eso las claves de WeakMap deben ser objetos y la estructura no es enumerable. No tiene <code>size</code>, no podés recorrerla con <code>forEach</code> y eso no es una limitación caprichosa: evita exponer estado cuya existencia depende del recolector. Un patrón clásico es usar WeakMap para datos privados de instancias, especialmente antes de que existieran los campos privados con almohadilla.</p><p>También conviene identificar leaks frecuentes: listeners olvidados sobre nodos removidos, timers que conservan closures con datos gigantes, caches globales que nunca se limpian y variables globales accidentales. Entender WeakMap y WeakSet te enseña una lección más grande: la memoria no se fuga solo por tamaño, se fuga por referencias mal diseñadas.</p><pre><code>const privateData = new WeakMap();\n\nclass Counter {\n  constructor() {\n    privateData.set(this, { count: 0 });\n  }\n}</code></pre><p>Gestionar memoria bien no es obsesión prematura; es diseñar estructuras que no retengan más de lo necesario.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el uso de WeakMap para datos privados",
        description: "Completa el método para guardar datos privados usando WeakMap",
        starterCode:
          "const _private = new WeakMap();\nclass Counter {\n  constructor() {\n    _private.___(this, { count: 0 });\n  }\n  get count() {\n    return _private.get(this).count;\n  }\n}",
        evaluationRubric: rubric(
          [
            "Completa con set",
            "La instancia actual se usa como clave del WeakMap",
          ],
          [
            "Necesitás guardar un valor asociado a this",
            "El método complementario de get en Map y WeakMap es set",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Identifica el memory leak",
        description: "Esta función tiene un memory leak. Identifica por qué y cómo corregirlo.",
        starterCode:
          "function setupHandler() {\n  const bigData = new Array(100000).fill('datos');\n  setInterval(() => {\n    console.log(bigData.length);\n  }, 1000);\n}",
        evaluationRubric: rubric(
          [
            "Explica que setInterval mantiene viva la closure que referencia bigData",
            "Propone guardar el id del intervalo y limpiarlo con clearInterval cuando ya no se necesite",
          ],
          [
            "El problema no es el array en sí, sino la referencia que nunca se libera",
            "Pensá qué API permite cancelar un intervalo activo",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Cache con WeakMap",
        description:
          "Implementa una función cache(fn) usando WeakMap para que los datos cacheados se limpien automáticamente cuando el objeto-clave no tenga más referencias",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa WeakMap como estructura de caché",
            "Acepta objetos como claves de caché",
            "Devuelve resultados memoizados sin impedir la recolección de las claves",
          ],
          [
            "La clave principal tiene que ser un objeto",
            "Podés verificar con has, get y set antes de recalcular",
          ]
        ),
      },
    ],
  },
  {
    slug: "proxy-reflect",
    title: "Proxy y Reflect",
    order: 8,
    theory:
      "<h2>Cómo interceptar operaciones sobre objetos sin reescribirlos por completo</h2><p>Un <code>Proxy</code> envuelve un objeto y te deja interceptar operaciones del lenguaje mediante traps. No estás agregando métodos normales: estás entrando en el camino de lectura, escritura, chequeo de propiedades, borrado o incluso invocación de funciones. Algunas traps frecuentes son <code>get</code> para leer propiedades, <code>set</code> para escribirlas, <code>has</code> para el operador <code>in</code>, <code>deleteProperty</code> para borrados y <code>apply</code> cuando el objetivo es una función. Esto abre la puerta a validación, observabilidad, valores por defecto y meta-programación.</p><p>Ahora bien, dentro de un Proxy no conviene reinventar el comportamiento por defecto a mano si no hace falta. Para eso existe <code>Reflect</code>, que ofrece métodos como <code>Reflect.get</code>, <code>Reflect.set</code> y <code>Reflect.has</code>. Esas llamadas reflejan operaciones del lenguaje de manera explícita y consistente, y suelen ser la forma correcta de continuar con la acción normal desde una trap.</p><p>Los casos de uso reales son muy concretos: rechazar valores inválidos antes de guardarlos, registrar todos los cambios de un objeto de configuración, devolver fallbacks para propiedades faltantes o construir sistemas reactivos. Vue 3, por ejemplo, usa Proxy como base de su reactividad. La lección de fondo es potente: podés redefinir el comportamiento observable de un objeto sin modificar su forma original.</p><pre><code>const user = new Proxy({ name: 'Mario' }, {\n  get(target, prop) {\n    return Reflect.get(target, prop);\n  }\n});</code></pre><p>Acá el lenguaje deja de ser pasivo: podés intervenir en sus operaciones fundamentales con muchísimo poder.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el trap get del Proxy",
        description: "Completa el Proxy para que devuelva un mensaje si la propiedad no existe",
        starterCode:
          "const handler = {\n  get(target, prop) {\n    return prop ___ target ? target[prop] : 'Propiedad no encontrada';\n  }\n};\nconst proxy = new Proxy({ nombre: 'Mario' }, handler);",
        evaluationRubric: rubric(
          [
            "Completa con in",
            "El handler verifica si la propiedad existe antes de devolverla",
          ],
          [
            "Necesitás el operador de pertenencia de propiedades",
            "La expresión correcta se lee como prop in target",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el orden de argumentos en Reflect.set",
        description: "El Proxy de validación no funciona. Encuentra el error.",
        starterCode:
          "const validator = new Proxy({}, {\n  set(target, prop, value) {\n    if (typeof value !== 'number') throw new TypeError('Solo numeros');\n    Reflect.set(value, prop, target);\n    return true;\n  }\n});",
        evaluationRubric: rubric(
          [
            "Reemplaza Reflect.set(value, prop, target) por Reflect.set(target, prop, value)",
            "Mantiene la validación de tipo antes de asignar",
          ],
          [
            "Reflect.set espera primero el objeto destino",
            "Después van la propiedad y recién el valor",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Proxy de validación con schema",
        description:
          "Escribe un createValidatedObject(schema) que use Proxy para rechazar valores que no coincidan con el tipo esperado del schema. Ejemplo: { age: 'number', name: 'string' }",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Recibe un schema con tipos esperados por propiedad",
            "Usa Proxy para validar escrituras en el trap set",
            "Lanza un TypeError cuando el valor no coincide con el tipo esperado",
          ],
          [
            "Podés usar typeof para comparar contra el tipo definido en el schema",
            "Si la propiedad es válida, delegá la asignación con Reflect.set",
          ]
        ),
      },
    ],
  },
  {
    slug: "patrones-diseno-js",
    title: "Patrones de Diseño en JavaScript",
    order: 9,
    theory:
      "<h2>Cómo reutilizar soluciones de arquitectura sin copiar estructuras a ciegas</h2><p>Los design patterns no son recetas mágicas ni trofeos para sonar sofisticado. Son soluciones reutilizables a problemas que aparecen una y otra vez al construir software. En JavaScript tienen matices propios porque el lenguaje combina funciones, objetos, prototipos y composición. Entre los patrones creacionales están Singleton, Factory y Builder. Singleton asegura una sola instancia global; Factory crea objetos sin acoplarte al constructor concreto; Builder arma objetos complejos paso a paso. Entre los estructurales aparecen Decorator, Adapter y Facade. Decorator agrega comportamiento sin tocar la implementación original; Adapter traduce interfaces incompatibles; Facade simplifica subsistemas complejos detrás de una API más amable.</p><p>En los patrones de comportamiento sobresalen Observer, Strategy y Command. Observer permite notificar múltiples suscriptores cuando cambia el estado; Strategy encapsula algoritmos intercambiables; Command modela acciones como objetos invocables. Muchos frameworks modernos usan estas ideas sin nombrarlas explícitamente. React, por ejemplo, tiene una lógica cercana a Observer cuando actualiza componentes frente a cambios de estado, y aplica Strategy en distintos mecanismos de renderizado o reconciliación.</p><p>Lo importante es entender el problema que cada patrón resuelve. Si aplicás un patrón sin necesidad, agregás complejidad accidental. Si lo elegís bien, reducís acoplamiento, mejorás extensibilidad y hacés el sistema más mantenible.</p><pre><code>class EventEmitter {\n  constructor() {\n    this.listeners = {};\n  }\n\n  on(event, fn) {\n    (this.listeners[event] = this.listeners[event] || []).push(fn);\n  }\n}</code></pre><p>Los patrones valen cuando te ayudan a pensar mejor, no cuando decoran el código con nombres rimbombantes.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el patrón Observer",
        description: "Completa el EventEmitter para que registre listeners correctamente",
        starterCode:
          "class EventEmitter {\n  constructor() { this.listeners = {}; }\n  on(event, fn) {\n    (this.listeners[event] = this.listeners[event] || []).___(fn);\n  }\n  emit(event, data) {\n    (this.listeners[event] || []).forEach(fn => fn(data));\n  }\n}",
        evaluationRubric: rubric(
          [
            "Completa con push",
            "Los listeners se agregan al array del evento correspondiente",
          ],
          [
            "La colección del evento es un array",
            "Necesitás el método estándar para agregar elementos al final",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el Singleton",
        description: "Este Singleton permite múltiples instancias. Corrige el bug.",
        starterCode:
          "class Database {\n  constructor() {\n    if (Database.instance) { return Database.instance; }\n    this.connection = 'connected';\n  }\n}\nconst db1 = new Database();\nconst db2 = new Database();",
        evaluationRubric: rubric(
          [
            "Agrega Database.instance = this después de inicializar la conexión",
            "Las siguientes construcciones devuelven la misma instancia",
          ],
          [
            "La verificación existe, pero nunca se guarda la primera instancia",
            "El constructor debe persistir la referencia compartida",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa Strategy pattern",
        description:
          "Escribe una clase Sorter que acepte una estrategia de ordenamiento (como bubbleSort o quickSort) y pueda cambiar de estrategia en runtime con setStrategy()",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Define una clase Sorter con una estrategia intercambiable",
            "Permite cambiar la estrategia con setStrategy()",
            "Delega la operación de ordenamiento a la estrategia activa",
          ],
          [
            "La estrategia puede ser una función o un objeto con método sort",
            "La clave es no hardcodear un solo algoritmo dentro de Sorter",
          ]
        ),
      },
    ],
  },
  {
    slug: "performance-optimizacion-js",
    title: "Performance y Optimización en JavaScript",
    order: 10,
    theory:
      "<h2>Cómo medir antes de tocar y optimizar sin vender humo</h2><p>Hablar de performance en JavaScript no es repetir que algo está lento. Primero se mide. En DevTools, el flame chart te muestra qué funciones consumen más tiempo y cómo se encadenan en una interacción. La pestaña de memoria te ayuda a observar heap usage, detectar objetos retenidos y seguir leaks. Sin ese diagnóstico, optimizar es adivinar. Después aparecen técnicas concretas. Debounce retrasa la ejecución hasta que pasa un tiempo sin nuevas invocaciones; es ideal para inputs de búsqueda o resize. Throttle limita la frecuencia máxima de ejecución; sirve para scroll, mousemove o eventos que disparan demasiado seguido.</p><p>También conviene entender por qué React habla tanto de Virtual DOM. Manipular el DOM real tiene costo; por eso muchas librerías comparan una representación virtual y aplican cambios mínimos. No es magia gratis, pero sí una estrategia para reducir trabajo innecesario. Otra herramienta clave son los Web Workers, que permiten mover cálculos pesados a otro hilo y evitar bloquear la UI principal. Y el lazy loading o code splitting carga JavaScript solo cuando hace falta, mejorando el tiempo inicial de interacción.</p><p>La enseñanza fuerte es que performance no es un truco aislado. Es una combinación de medición, límites de frecuencia, carga diferida, uso inteligente de memoria y comprensión del costo real de cada operación.</p><pre><code>function debounce(fn, delay) {\n  let timer;\n  return function (...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), delay);\n  };\n}</code></pre><p>Optimizar bien es sacar trabajo inútil, no agregar complejidad porque sí.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la función debounce",
        description: "Completa debounce para que retrase la ejecución hasta que el usuario deje de escribir",
        starterCode:
          "function debounce(fn, delay) {\n  let timer;\n  return function(...args) {\n    clearTimeout(timer);\n    timer = ___(fn.bind(this, ...args), delay);\n  };\n}",
        evaluationRubric: rubric(
          [
            "Completa con setTimeout",
            "La función reinicia el temporizador antes de programar la nueva ejecución",
          ],
          [
            "Necesitás la API que agenda una función más tarde",
            "clearTimeout ya te sugiere cuál es su par complementario",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige throttle",
        description: "El throttle nunca ejecuta la función después de la primera vez. Encuentra el bug.",
        starterCode:
          "function throttle(fn, limit) {\n  let inThrottle;\n  return function() {\n    if (!inThrottle) {\n      fn();\n      inThrottle = false;\n      setTimeout(() => inThrottle = false, limit);\n    }\n  };\n}",
        evaluationRubric: rubric(
          [
            "Cambia inThrottle = false por inThrottle = true después de fn()",
            "El timeout vuelve a liberar el throttle pasado el límite",
          ],
          [
            "La bandera debería bloquear nuevas ejecuciones inmediatamente",
            "Si queda en false, el control de frecuencia no existe realmente",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Memoize con WeakMap (capstone)",
        description:
          "Implementa memoize usando WeakMap como cache para objetos (combina performance con gestión de memoria automática)",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa WeakMap para almacenar resultados asociados a objetos",
            "Devuelve resultados cacheados cuando recibe la misma clave objeto",
            "Combina optimización de cálculos con liberación automática de memoria cuando la clave deja de existir",
          ],
          [
            "El caso fuerte del capstone es memoizar usando objetos como clave",
            "Con has, get y set podés resolver la mayor parte del problema",
          ]
        ),
      },
    ],
  },
];

export async function seedJsAdvanced(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "js-advanced",
      title: "JavaScript Avanzado",
      order: 6,
      color: "#f7a800",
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
