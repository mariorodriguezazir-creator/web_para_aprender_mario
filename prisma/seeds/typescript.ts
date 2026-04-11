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
    slug: "tipos-primitivos-ts",
    title: "Tipos Primitivos en TypeScript",
    order: 1,
    theory:
      "<h2>Qué cambia cuando JavaScript deja de adivinar solo</h2><p>TypeScript agrega un sistema de tipos estático sobre JavaScript para detectar errores antes de ejecutar el programa. Los tipos primitivos más usados siguen siendo <code>string</code>, <code>number</code> y <code>boolean</code>, pero además aparecen tipos especiales que te obligan a pensar mejor tus contratos. <code>any</code> desactiva prácticamente todo el chequeo y por eso debería evitarse salvo casos muy justificados. <code>unknown</code> también representa un valor de tipo incierto, pero exige validarlo antes de usarlo. Esa diferencia ya te muestra la filosofía de TypeScript: no se trata de escribir más, sino de expresar mejor qué sabés y qué no sabés sobre los datos.</p><p>También conviene entender <code>void</code> y <code>never</code>. <code>void</code> se usa para funciones que no devuelven un valor útil, como un logger. <code>never</code>, en cambio, representa algo que no puede terminar normalmente: una función que siempre lanza un error o un switch exhaustivo imposible de alcanzar. Cuando dominás estos tipos, dejás de pensar en TypeScript como una lista de sintaxis y empezás a usarlo para modelar intención real en tu código.</p><pre><code>const studentName: string = 'Mario';\nconst currentLevel: number = 1;\nconst isActive: boolean = true;\n\nfunction logProgress(message: string): void {\n  console.log(message);\n}\n\nfunction fail(message: string): never {\n  throw new Error(message);\n}</code></pre><p>La clave es entender qué promete cada variable o función, no solo memorizar nombres.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el tipo primitivo",
        description: "Completá la anotación para que la variable represente correctamente un número.",
        starterCode: "let age: ___ = 25;",
        evaluationRubric: rubric(
          [
            "Completa con number",
            "La variable queda tipada como número",
          ],
          [
            "En TypeScript los números usan el tipo number",
            "No va Number con mayúscula en anotaciones comunes",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Reemplaza any por unknown",
        description: "Corregí el uso inseguro de any y hacé el narrowing antes de acceder al valor.",
        starterCode:
          "let data: any = 'Mario';\nconsole.log(data.toUpperCase());",
        evaluationRubric: rubric(
          [
            "Reemplaza any por unknown",
            "Agrega una validación con typeof antes de usar toUpperCase",
            "El acceso al valor ocurre solo después del narrowing",
          ],
          [
            "unknown obliga a comprobar el tipo antes de usarlo",
            "typeof data === 'string' te permite llamar a toUpperCase",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Declara variables tipadas",
        description:
          "Escribí variables con tipos explícitos para un nombre, una edad y un estado activo, y agregá una función que no devuelva valor.",
        starterCode:
          "const studentName: string = 'Mario';\nconst age: number = 25;\nconst isActive: boolean = true;\n\nfunction printSummary(name: string, years: number, active: boolean): void {\n  console.log(name, years, active);\n}",
        evaluationRubric: rubric(
          [
            "Declara variables tipadas con string, number y boolean",
            "Incluye una función con retorno void",
            "El código es TypeScript válido y coherente con el dominio",
          ],
          [
            "Pensá en una variable por cada tipo primitivo pedido",
            "Una función que solo hace console.log suele anotar void",
          ]
        ),
      },
    ],
  },
  {
    slug: "inferencia-de-tipos",
    title: "Inferencia de Tipos",
    order: 2,
    theory:
      "<h2>Cómo TypeScript deduce más de lo que parece</h2><p>No siempre hace falta escribir el tipo manualmente. Cuando inicializás una variable, TypeScript suele inferirlo a partir del valor. Si escribís <code>const courseName = 'TypeScript'</code>, el compilador entiende que hay un string; si escribís <code>const isPublished = false</code>, entiende que hay un boolean. Esta inferencia hace que el código sea menos verboso sin perder seguridad. La gracia está en saber cuándo alcanza la deducción automática y cuándo conviene anotar explícitamente para documentar intención o restringir una API.</p><p>También existe una diferencia importante entre inferir un tipo amplio y un literal. En una constante, <code>const PI = 3.14159</code> puede preservarse como un valor literal más específico, mientras que ciertas variables mutables se ensanchan a <code>number</code> o <code>string</code>. Si anotás todo por reflejo, llenás el código de ruido. Si no anotás nunca, perdés precisión en puntos clave. El criterio profesional está en equilibrar legibilidad, intención y ayuda del compilador.</p><pre><code>const topic = 'inference';\nlet retries = 3;\nconst isStrict = true;\n\nfunction createLabel(prefix: string) {\n  return prefix + '-' + retries;\n}</code></pre><p>La inferencia no reemplaza tu criterio: lo potencia cuando entendés qué está infiriendo el compilador.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Identifica el tipo inferido",
        description: "Completá el comentario con el tipo que TypeScript deduce automáticamente.",
        starterCode: "const theme = 'dark';\n// tipo inferido: ___",
        evaluationRubric: rubric(
          [
            "Completa con string o literal string según la explicación elegida",
            "Reconoce que TypeScript asigna el tipo a partir del valor inicial",
          ],
          [
            "El valor inicial es texto, no número ni boolean",
            "Primero pensá qué sabría el compilador sin anotación manual",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Elimina una anotación redundante",
        description: "Quitá el tipo explícito innecesario y dejá que la inferencia haga el trabajo.",
        starterCode:
          "const courseTitle: string = 'TypeScript Basics';\nconst lessonCount: number = 12;",
        evaluationRubric: rubric(
          [
            "Elimina las anotaciones redundantes en variables inicializadas",
            "Mantiene el mismo comportamiento y seguridad de tipos",
          ],
          [
            "Si el valor ya deja claro el tipo, la anotación puede sobrar",
            "No cambies const por let sin motivo",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Usa inferencia a tu favor",
        description:
          "Escribí código que declare una constante PI, otra constante con un modo de entorno y una función que consuma esos valores sin repetir tipos innecesarios.",
        starterCode:
          "const PI = 3.14159;\nconst mode = 'strict';\n\nfunction describeEnvironment() {\n  return `PI=${PI}, mode=${mode}`;\n}",
        evaluationRubric: rubric(
          [
            "Crea una constante numérica usando inferencia",
            "Crea una constante de texto usando inferencia",
            "La función reutiliza esos valores sin anotar tipos redundantes",
          ],
          [
            "La consigna pide confiar en el valor inicial",
            "Usá const para preservar la intención de inmutabilidad",
          ]
        ),
      },
    ],
  },
  {
    slug: "union-intersection-types",
    title: "Union e Intersection Types",
    order: 3,
    theory:
      "<h2>Cómo modelar alternativas y combinaciones sin duplicar código</h2><p>Los union types permiten decir que un valor puede ser una cosa o la otra. Por ejemplo, <code>string | number</code> expresa que una función acepta ambos casos. Eso te obliga a hacer narrowing antes de usar operaciones específicas de cada tipo. En la vida real, esto aparece todo el tiempo: ids que pueden venir como texto o número, respuestas exitosas o fallidas, estados que cambian según el flujo. El operador <code>|</code> no significa mezclar propiedades, sino aceptar alternativas posibles.</p><p>Las intersection types hacen otra cosa: combinan contratos. Con <code>User &amp; { role: string }</code> obtenés un tipo que debe cumplir ambas estructuras al mismo tiempo. Son útiles cuando querés componer capacidades, como un usuario normal más permisos de administrador, o un payload más metadatos de auditoría. Si entendés la diferencia entre elegir entre variantes y fusionar propiedades obligatorias, empezás a diseñar modelos mucho más claros y expresivos.</p><pre><code>type Success = { ok: true; data: string };\ntype Failure = { ok: false; error: string };\ntype Result = Success | Failure;\n\ntype User = { id: number; name: string };\ntype Admin = User & { role: 'admin' };</code></pre><p>Estas herramientas sirven para representar el dominio con precisión, no para decorar tipos porque sí.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el union type",
        description: "Elegí el operador correcto para indicar que el resultado puede ser éxito o error.",
        starterCode:
          "type Success = { ok: true; data: string };\ntype ErrorResult = { ok: false; error: string };\ntype Result = Success ___ ErrorResult;",
        evaluationRubric: rubric(
          [
            "Completa con |",
            "El tipo final representa una alternativa entre dos formas válidas",
          ],
          [
            "Union usa pipe vertical",
            "No querés fusionar propiedades, querés aceptar uno u otro caso",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una intersección mal definida",
        description: "Arreglá la composición para que el rol agregado sea compatible y tenga sentido.",
        starterCode:
          "type User = { id: number; name: string };\ntype Admin = User & { role: number };\nconst admin: Admin = { id: 1, name: 'Mario', role: 'admin' };",
        evaluationRubric: rubric(
          [
            "Cambia role a string o literal string compatible",
            "Mantiene la intersección con & para fusionar propiedades",
            "El objeto admin pasa a cumplir el tipo declarado",
          ],
          [
            "El problema está en el contrato de role, no en la intersección en sí",
            "Si el valor es 'admin', el tipo no puede ser number",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Formatea un id con union",
        description:
          "Escribí una función que reciba un id como string o number y siempre devuelva un string listo para mostrar.",
        starterCode:
          "function formatId(id: string | number): string {\n  return String(id);\n}",
        evaluationRubric: rubric(
          [
            "Define un parámetro union string | number",
            "La función retorna string",
            "La implementación maneja ambos casos sin romper tipos",
          ],
          [
            "String(id) es una forma simple de normalizar el valor",
            "La firma importa tanto como la implementación",
          ]
        ),
      },
    ],
  },
  {
    slug: "interfaces-ts",
    title: "Interfaces en TypeScript",
    order: 4,
    theory:
      "<h2>Cómo describir la forma de los objetos con claridad</h2><p>Las interfaces permiten definir la estructura esperada de un objeto, incluyendo propiedades obligatorias, opcionales y de solo lectura. Su valor no está en escribir más sintaxis, sino en declarar contratos compartidos entre distintas partes del sistema. Cuando una función recibe un <code>UserProfile</code>, no necesitás leer toda la implementación para saber qué datos espera. Las interfaces documentan y validan al mismo tiempo.</p><p>También podés extender interfaces para construir modelos más específicos a partir de una base común. Eso evita duplicación y deja más claro cómo se relacionan tus entidades. Propiedades opcionales con <code>?</code> sirven para datos que pueden faltar, mientras que <code>readonly</code> comunica que cierta información no debería cambiar después de creada. Si modelás bien tus interfaces, TypeScript deja de ser un corrector de sintaxis y pasa a ser un aliado de diseño.</p><pre><code>interface UserProfile {\n  id: number;\n  name: string;\n  age?: number;\n  readonly email: string;\n}</code></pre><p>Una interfaz bien pensada evita ambigüedad antes de que esa ambigüedad se convierta en bug.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Agrega una propiedad a la interfaz",
        description: "Completá la interfaz con la edad del usuario usando el tipo correcto.",
        starterCode:
          "interface Student {\n  id: number;\n  name: string;\n  ___\n}",
        evaluationRubric: rubric(
          [
            "Agrega la propiedad age: number;",
            "La interfaz sigue siendo TypeScript válido",
          ],
          [
            "La consigna pide edad como número",
            "No olvides el punto y coma al final de la propiedad",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una propiedad opcional",
        description: "Repará la sintaxis de la propiedad opcional para que la interfaz compile correctamente.",
        starterCode:
          "interface Person {\n  firstName: string;\n  middleName: string?;\n  lastName: string;\n}",
        evaluationRubric: rubric(
          [
            "Mueve el signo ? al nombre de la propiedad",
            "La interfaz resultante usa middleName?: string;",
          ],
          [
            "En TypeScript el ? va antes de los dos puntos",
            "La propiedad puede faltar, pero el tipo sigue siendo string cuando existe",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Define una interfaz reutilizable",
        description:
          "Escribí una interfaz User con id y name, y usala para tipar una función que reciba un usuario y devuelva un saludo.",
        starterCode:
          "interface User {\n  id: number;\n  name: string;\n}\n\nfunction greetUser(user: User): string {\n  return `Hola, ${user.name}`;\n}",
        evaluationRubric: rubric(
          [
            "Define una interfaz User con las propiedades mínimas pedidas",
            "Usa la interfaz en la firma de una función",
            "La función devuelve un string coherente con el objeto recibido",
          ],
          [
            "La interfaz debería vivir por encima de la función para reutilizarse",
            "Pensá en un contrato claro antes de escribir la implementación",
          ]
        ),
      },
    ],
  },
  {
    slug: "funciones-tipadas",
    title: "Funciones Tipadas",
    order: 5,
    theory:
      "<h2>Cómo hacer que una función exprese exactamente lo que acepta y devuelve</h2><p>En TypeScript, las funciones son uno de los puntos más importantes para modelar contratos. Podés tipar parámetros, valores de retorno, parámetros opcionales y valores por defecto. Eso mejora la autocompletación, reduce errores al llamar una API interna y documenta intención. Si una función retorna <code>string</code>, el compilador te exige respetar esa promesa. Si un parámetro es opcional, tu implementación tiene que contemplar el caso en que no llegue.</p><p>También existen sobrecargas u overloads, que permiten declarar varias firmas públicas para una misma implementación. No son un capricho sintáctico: sirven cuando una función puede trabajar de formas distintas pero querés que cada forma sea explícita para quien la consume. Cuando tipás funciones con criterio, el editor deja de adivinar y empieza a guiarte con contratos reales.</p><pre><code>function greet(name: string, greeting = 'Hola'): string {\n  return \`${greeting}, ${name}\`;\n}\n\nfunction parseValue(value: string): number;\nfunction parseValue(value: number): string;\nfunction parseValue(value: string | number): string | number {\n  return typeof value === 'string' ? Number(value) : String(value);\n}</code></pre><p>Si las funciones son las puertas de entrada del sistema, su tipado es la cerradura que evita usos inconsistentes.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Agrega el tipo de retorno",
        description: "Completá la firma para indicar que la función devuelve texto.",
        starterCode:
          "function formatCourse(name: string, level: number) ___ {\n  return `${name} - Nivel ${level}`;\n}",
        evaluationRubric: rubric(
          [
            "Agrega : string después de los parámetros",
            "La firma coincide con el valor devuelto por la función",
          ],
          [
            "El resultado final es texto interpolado",
            "El tipo de retorno va entre la lista de parámetros y la llave",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un parámetro opcional",
        description: "Repará la firma para que greeting pueda omitirse sin error de sintaxis.",
        starterCode:
          "function greet(name: string, greeting: string?) {\n  return `${greeting ?? 'Hola'}, ${name}`;\n}",
        evaluationRubric: rubric(
          [
            "Mueve el signo ? al nombre del parámetro",
            "La firma correcta usa greeting?: string",
          ],
          [
            "En parámetros opcionales el ? no va sobre el tipo",
            "Después podés usar nullish coalescing para el fallback",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea una función con overloads",
        description:
          "Escribí overloads para una función convert que reciba string y devuelva number, o reciba number y devuelva string.",
        starterCode:
          "function convert(value: string): number;\nfunction convert(value: number): string;\nfunction convert(value: string | number): string | number {\n  return typeof value === 'string' ? Number(value) : String(value);\n}",
        evaluationRubric: rubric(
          [
            "Define dos firmas públicas con tipos distintos",
            "La implementación acepta la unión de los casos",
            "El retorno es compatible con cada overload",
          ],
          [
            "Primero van las firmas, después la implementación real",
            "La implementación tiene que cubrir ambos caminos con typeof",
          ]
        ),
      },
    ],
  },
  {
    slug: "genericos-basicos",
    title: "Genéricos Básicos",
    order: 6,
    theory:
      "<h2>Cómo escribir código reutilizable sin perder precisión</h2><p>Los genéricos permiten parametrizar tipos. En vez de escribir una función para strings, otra para números y otra para objetos, podés escribir una sola función que preserve el tipo recibido. El ejemplo clásico es <code>identity&lt;T&gt;(arg: T): T</code>: recibe algo y devuelve exactamente ese mismo tipo. El punto no es usar la letra T porque sí, sino capturar una relación estable entre entrada y salida.</p><p>También podés agregar constraints con <code>extends</code> para expresar que un genérico necesita cierta forma mínima. Por ejemplo, si una función accede a <code>id</code>, entonces <code>T</code> debe garantizar esa propiedad. Ahí está la potencia real: reutilización con reglas. Cuando entendés genéricos, dejás de copiar funciones casi iguales y empezás a diseñar abstracciones seguras.</p><pre><code>function identity&lt;T&gt;(arg: T): T {\n  return arg;\n}\n\nfunction getId&lt;T extends { id: number }&gt;(item: T): number {\n  return item.id;\n}</code></pre><p>Reutilizar no significa borrar información: significa conservarla mejor.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el parámetro genérico",
        description: "Indicá que el argumento tiene el mismo tipo genérico que retorna la función.",
        starterCode: "function identity<T>(arg: ___): T {\n  return arg;\n}",
        evaluationRubric: rubric(
          [
            "Completa con T",
            "El parámetro y el retorno conservan el mismo tipo genérico",
          ],
          [
            "La idea es que entre algo y salga exactamente del mismo tipo",
            "No pongas string o number porque romperías la genericidad",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Agrega un constraint con extends",
        description: "Corregí la firma para garantizar que el objeto tiene una propiedad id numérica.",
        starterCode:
          "function getId<T>(obj: T): number {\n  return obj.id;\n}",
        evaluationRubric: rubric(
          [
            "Agrega extends { id: number } al genérico T",
            "Mantiene el retorno number desde obj.id",
          ],
          [
            "Si accedés a id, el compilador necesita esa garantía en el contrato",
            "La pista está en la palabra extends",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa first<T>",
        description:
          "Escribí una función genérica que reciba un array y devuelva el primer elemento o undefined si está vacío.",
        starterCode:
          "function first<T>(arr: T[]): T | undefined {\n  return arr[0];\n}",
        evaluationRubric: rubric(
          [
            "Define una función genérica first",
            "El parámetro es un array de T",
            "El retorno es T o undefined según el contenido del array",
          ],
          [
            "El primer elemento de un array puede no existir",
            "La genericidad está en preservar el tipo de los elementos",
          ]
        ),
      },
    ],
  },
  {
    slug: "genericos-avanzados",
    title: "Genéricos Avanzados",
    order: 7,
    theory:
      "<h2>Cómo relacionar tipos entre sí de forma más sofisticada</h2><p>Cuando avanzás con genéricos, aparece la necesidad de relacionar múltiples parámetros de tipo. Un caso típico es <code>K extends keyof T</code>, que permite pedir una clave válida de un objeto y devolver exactamente el tipo de esa propiedad con <code>T[K]</code>. Esto no es magia: es una forma de conectar contratos entre sí. Así evitás pasar claves inexistentes o perder precisión sobre qué devuelve una función.</p><p>Otra herramienta potente son los defaults genéricos, que permiten ofrecer un tipo por defecto cuando quien usa tu API no especifica otro. También podés crear interfaces genéricas reutilizables, como respuestas paginadas o wrappers de resultado. Estas técnicas aparecen muchísimo en librerías reales, ORMs y APIs de componentes. Acá ya no estás solo tipando variables: estás diseñando herramientas reutilizables con relaciones de tipos bien expresadas.</p><pre><code>function getValue&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K] {\n  return obj[key];\n}\n\ninterface ApiResponse&lt;T = string&gt; {\n  data: T;\n  status: number;\n}</code></pre><p>Los genéricos avanzados importan porque te dejan expresar reglas entre piezas del sistema, no solo tipos aislados.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un keyof genérico",
        description: "Indicá que K debe ser una clave válida del objeto T.",
        starterCode:
          "function getValue<T, K extends ___>(obj: T, key: K): T[K] {\n  return obj[key];\n}",
        evaluationRubric: rubric(
          [
            "Completa con keyof T",
            "La clave queda restringida a las propiedades reales del objeto",
          ],
          [
            "No alcanza con poner string porque perderías seguridad",
            "keyof crea una unión de las claves válidas de T",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un constraint genérico",
        description: "Repará la firma para que solo acepte objetos con length antes de leer esa propiedad.",
        starterCode:
          "function logLength<T>(value: T): number {\n  return value.length;\n}",
        evaluationRubric: rubric(
          [
            "Agrega extends { length: number } al genérico T",
            "Mantiene el retorno number usando la propiedad validada",
          ],
          [
            "Si usás length, el contrato tiene que garantizar length",
            "Pensá en un objeto mínimo en lugar de any",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña una interfaz genérica",
        description:
          "Creá una interfaz PaginatedResponse<T = string> con items, total y page, y usala en una constante tipada.",
        starterCode:
          "interface PaginatedResponse<T = string> {\n  items: T[];\n  total: number;\n  page: number;\n}\n\nconst usersPage: PaginatedResponse<{ id: number; name: string }> = {\n  items: [{ id: 1, name: 'Mario' }],\n  total: 1,\n  page: 1,\n};",
        evaluationRubric: rubric(
          [
            "Define una interfaz genérica con un parámetro de tipo",
            "Incluye múltiples propiedades además de items",
            "Demuestra uso real con una constante tipada",
          ],
          [
            "Los defaults genéricos se escriben en la declaración del tipo",
            "La interfaz debería servir tanto para strings como para objetos",
          ]
        ),
      },
    ],
  },
  {
    slug: "utility-types",
    title: "Utility Types",
    order: 8,
    theory:
      "<h2>Cómo transformar tipos existentes en lugar de reescribirlos</h2><p>TypeScript incluye utility types para derivar nuevos contratos a partir de otros ya definidos. <code>Partial&lt;T&gt;</code> vuelve opcionales todas las propiedades, ideal para formularios de edición o parches. <code>Required&lt;T&gt;</code> hace lo contrario. <code>Pick&lt;T, K&gt;</code> selecciona un subconjunto de claves, mientras que <code>Omit&lt;T, K&gt;</code> excluye las que no querés. Con estas herramientas evitás duplicar definiciones casi iguales y mantenés consistencia cuando el modelo original cambia.</p><p>También aparecen <code>Record&lt;K, V&gt;</code> y <code>Readonly&lt;T&gt;</code>. Record sirve para modelar diccionarios o mapas simples entre claves y valores, mientras que Readonly comunica inmutabilidad a nivel de propiedades. Los utility types son importantes porque muestran que tipar no es solo declarar estructuras desde cero: también es transformarlas según el contexto donde se usan.</p><pre><code>interface User {\n  id: number;\n  name: string;\n  email: string;\n}\n\ntype UserPatch = Partial&lt;User&gt;;\ntype UserPreview = Pick&lt;User, 'id' | 'name'&gt;;\ntype ScoreMap = Record&lt;string, number&gt;;</code></pre><p>Cuando reaprovechás tipos bien, tu sistema se mantiene alineado incluso cuando evoluciona.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa con Partial",
        description: "Usá el utility type correcto para crear una versión editable del usuario.",
        starterCode:
          "interface User {\n  id: number;\n  name: string;\n  email: string;\n}\n\ntype UserDraft = ___;",
        evaluationRubric: rubric(
          [
            "Completa con Partial<User>",
            "El tipo resultante vuelve opcionales todas las propiedades",
          ],
          [
            "Pensá en un borrador donde todavía faltan campos",
            "Partial transforma todo el objeto, no una sola clave",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige la sintaxis de Pick",
        description: "Repará la selección de claves para quedarte solo con id y name.",
        starterCode:
          "interface User {\n  id: number;\n  name: string;\n  email: string;\n}\n\ntype UserSummary = Pick<User, id | name>;",
        evaluationRubric: rubric(
          [
            "Convierte las claves en literales de string",
            "La solución correcta usa Pick<User, 'id' | 'name'>",
          ],
          [
            "Dentro de Pick las keys van entre comillas",
            "Necesitás una unión de literales, no identificadores sueltos",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Modela un diccionario con Record",
        description:
          "Escribí un tipo basado en Record para guardar puntajes por nombre de estudiante y usalo en una constante.",
        starterCode:
          "type ScoreBoard = Record<string, number>;\n\nconst scores: ScoreBoard = {\n  Mario: 95,\n  Ana: 88,\n};",
        evaluationRubric: rubric(
          [
            "Define un Record con keys string y values number",
            "Usa el tipo en una constante real",
            "El ejemplo mantiene coherencia entre claves y valores",
          ],
          [
            "Record recibe primero el tipo de clave y después el de valor",
            "Pensá en un objeto tipo diccionario, no en un array",
          ]
        ),
      },
    ],
  },
  {
    slug: "type-guards-narrowing",
    title: "Type Guards y Narrowing",
    order: 9,
    theory:
      "<h2>Cómo pasar de un tipo amplio a uno seguro antes de operar</h2><p>Cuando una variable puede representar varios tipos, TypeScript necesita pistas para saber cuál está activo en cada rama del código. A eso se le llama narrowing. Podés lograrlo con <code>typeof</code> para primitivos, <code>instanceof</code> para clases, chequeos con <code>in</code> para propiedades y también con funciones personalizadas que devuelven predicados del tipo <code>pet is Cat</code>. El punto es reducir un contrato amplio a uno más específico antes de usar operaciones particulares.</p><p>Esto es central cuando trabajás con unions reales. Si una función recibe <code>string | number</code>, no podés llamar <code>toUpperCase()</code> sin antes demostrar que hay un string. Los type guards hacen explícita esa comprobación y mejoran tanto la seguridad como la legibilidad. En vez de confiar en supuestos invisibles, le contás al compilador por qué cierta rama es segura.</p><pre><code>function printValue(value: string | number): string {\n  if (typeof value === 'string') {\n    return value.toUpperCase();\n  }\n\n  return value.toFixed(2);\n}</code></pre><p>Narrowing no es un detalle del lenguaje: es la técnica que convierte una unión ambigua en código confiable.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el type guard",
        description: "Usá el valor correcto de typeof para estrechar el tipo antes de llamar un método de string.",
        starterCode:
          "function shout(value: string | number): string {\n  if (typeof value === ___) {\n    return value.toUpperCase();\n  }\n\n  return String(value);\n}",
        evaluationRubric: rubric(
          [
            "Completa con 'string'",
            "El narrowing habilita toUpperCase en esa rama",
          ],
          [
            "typeof devuelve un literal de texto para los strings",
            "Sin ese guard, value seguiría siendo string | number",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Reemplaza un casteo inseguro",
        description: "Quitá la aserción forzada y resolvé el caso con narrowing real.",
        starterCode:
          "function getUpper(value: string | number): string {\n  return (value as string).toUpperCase();\n}",
        evaluationRubric: rubric(
          [
            "Elimina la aserción 'as string' como solución principal",
            "Agrega un guard con typeof para tratar string y number correctamente",
            "La función sigue devolviendo string en ambos casos",
          ],
          [
            "as no valida nada en runtime, solo silencia al compilador",
            "Pensá en una rama para string y otra para number",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un type guard personalizado",
        description:
          "Definí tipos Cat y Dog, luego escribí una función isCat(pet) que use un predicado de tipo para distinguirlos.",
        starterCode:
          "type Cat = { meow: () => void };\ntype Dog = { bark: () => void };\n\nfunction isCat(pet: Cat | Dog): pet is Cat {\n  return 'meow' in pet;\n}",
        evaluationRubric: rubric(
          [
            "Declara un predicado de tipo con 'pet is Cat'",
            "La implementación distingue los casos con una comprobación válida",
            "El resultado permite narrowing en código consumidor",
          ],
          [
            "Los type guards personalizados declaran el tipo en el retorno",
            "El operador in puede servir si cada variante tiene una propiedad distintiva",
          ]
        ),
      },
    ],
  },
  {
    slug: "enums-literal-types",
    title: "Enums y Literal Types",
    order: 10,
    theory:
      "<h2>Cómo restringir valores válidos de forma explícita</h2><p>Los enums agrupan un conjunto cerrado de opciones con nombre. Pueden ser numéricos, donde TypeScript asigna valores incrementales, o string enums, donde cada miembro tiene un valor textual explícito. Son útiles cuando querés una representación semántica estable para estados o direcciones. Aun así, no siempre son la única opción: muchas veces los literal types con uniones de strings resultan más livianos y expresivos, sobre todo en frontends modernos.</p><p>Los literal types permiten decir que una variable solo puede ser, por ejemplo, <code>'draft' | 'published' | 'archived'</code>. Eso modela reglas de negocio directamente en el tipo. La diferencia importante es conceptual: el enum crea una entidad nombrada con miembros, mientras que la unión literal restringe valores posibles. Entender ambas opciones te ayuda a elegir con criterio según el contexto del proyecto.</p><pre><code>enum Status {\n  Todo,\n  InProgress,\n  Done,\n}\n\ntype Theme = 'light' | 'dark';\n\nenum Direction {\n  Up = 'UP',\n  Down = 'DOWN',\n}</code></pre><p>No se trata de usar enums siempre. Se trata de representar estados cerrados de la manera más clara para tu caso.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa los miembros del enum",
        description: "Agregá los miembros faltantes para representar dos estados básicos.",
        starterCode: "enum AccountStatus { ___, ___ }",
        evaluationRubric: rubric(
          [
            "Agrega miembros como Active, Inactive",
            "Separa los miembros con coma o salto de línea válido",
          ],
          [
            "Los enums enumeran opciones cerradas",
            "Pensá en dos estados sencillos y legibles",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un string enum",
        description: "Repará la sintaxis para que cada miembro tenga un valor string explícito válido.",
        starterCode:
          "enum Direction {\n  Up = UP,\n  Down = DOWN,\n}",
        evaluationRubric: rubric(
          [
            "Envuelve los valores en comillas",
            "La solución final usa strings como 'UP' y 'DOWN'",
          ],
          [
            "Sin comillas, TypeScript busca identificadores inexistentes",
            "Un string enum siempre asigna valores textuales explícitos",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Define un enum de flujo de trabajo",
        description:
          "Escribí un enum Status con los estados Todo, InProgress y Done, y además un literal type Theme con 'light' y 'dark'.",
        starterCode:
          "enum Status {\n  Todo,\n  InProgress,\n  Done,\n}\n\ntype Theme = 'light' | 'dark';",
        evaluationRubric: rubric(
          [
            "Define el enum Status con tres miembros",
            "Agrega un literal type para Theme",
            "El código demuestra la diferencia entre enum y unión literal",
          ],
          [
            "El enum usa miembros nombrados; el literal type usa valores de string",
            "Podés dejar ambos en el mismo archivo para comparar conceptos",
          ]
        ),
      },
    ],
  },
  {
    slug: "modulos-namespaces-ts",
    title: "Módulos y Type-Only Imports",
    order: 11,
    theory:
      "<h2>Cómo organizar TypeScript entre archivos sin mezclar tipos y runtime</h2><p>En TypeScript moderno trabajás principalmente con módulos ES, usando <code>export</code> e <code>import</code>. Eso permite dividir responsabilidades y construir APIs claras entre archivos. Pero TypeScript agrega un detalle importante: no todo lo que importás existe en runtime. Si solo necesitás un tipo, podés usar <code>import type</code> para dejar explícito que esa importación vive solo en tiempo de compilación. Eso reduce ambigüedad y evita errores cuando ciertas herramientas eliminan imports de tipos al transpilar.</p><p>También conviene entender la diferencia entre exportar valores y exportar tipos. Un <code>export type</code> no genera JavaScript ejecutable; una función exportada sí. Ese límite conceptual es fundamental para no mezclar contratos estáticos con código real. Aunque namespaces existen en TypeScript, en proyectos modernos suelen quedar relegados frente al sistema de módulos. Lo que importa acá es aprender a diseñar fronteras claras entre archivos y distinguir qué vive en runtime y qué solo ayuda al compilador.</p><pre><code>// types.ts\nexport interface User {\n  id: number;\n  name: string;\n}\n\n// service.ts\nimport type { User } from './types';\n\nexport function formatUser(user: User): string {\n  return \`${user.id} - ${user.name}\`;\n}</code></pre><p>Si entendés módulos, tu proyecto escala mejor. Si además distinguís tipos de runtime, evitás una categoría completa de confusiones.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un type-only import",
        description: "Indicá que la importación trae solo un tipo y no un valor de runtime.",
        starterCode:
          "import ___ { User } from './types';\n\nexport function printUser(user: User): string {\n  return user.name;\n}",
        evaluationRubric: rubric(
          [
            "Completa con type",
            "La importación final deja claro que User se usa solo como tipo",
          ],
          [
            "TypeScript permite separar imports de tipos con una palabra clave específica",
            "La solución no cambia la firma de la función exportada",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una ruta de importación",
        description: "Repará el import para que use una ruta relativa válida y mantenga el uso de tipos.",
        starterCode:
          "import type { User } from 'types';\n\nexport function getLabel(user: User): string {\n  return user.name;\n}",
        evaluationRubric: rubric(
          [
            "Agrega la ruta relativa correcta como './types'",
            "Mantiene import type para diferenciar tipos de valores",
          ],
          [
            "En módulos locales suele faltar el prefijo ./",
            "El problema no es User, sino cómo se resuelve el archivo",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Declara un módulo simple con exports",
        description:
          "Escribí dos archivos conceptuales: uno que exporte un tipo y una función, y otro que los importe correctamente usando import type para el tipo.",
        starterCode:
          "// math.ts\nexport type Operation = 'sum';\n\nexport function sum(a: number, b: number): number {\n  return a + b;\n}\n\n// app.ts\nimport type { Operation } from './math';\nimport { sum } from './math';\n\nconst operation: Operation = 'sum';\nconsole.log(operation, sum(2, 3));",
        evaluationRubric: rubric(
          [
            "Exporta al menos un tipo y un valor desde un módulo",
            "Usa import type para el tipo en el consumidor",
            "Mantiene una importación normal para la función de runtime",
          ],
          [
            "Pensá en dos archivos con responsabilidades separadas",
            "Un tipo no se ejecuta; una función sí, y por eso sus imports pueden diferir",
          ]
        ),
      },
    ],
  },
  {
    slug: "tsconfig-proyecto",
    title: "tsconfig para Proyectos Reales",
    order: 12,
    theory:
      "<h2>Cómo configurar el compilador para que el proyecto te cuide de verdad</h2><p>El archivo <code>tsconfig.json</code> define cómo compila TypeScript y qué nivel de exigencia aplica al proyecto. Opciones como <code>strict</code> activan un conjunto de chequeos que mejoran muchísimo la calidad del código: null safety, inferencia más precisa y restricciones sobre parámetros implícitos, entre otras cosas. <code>target</code> define a qué versión de JavaScript compilar, <code>module</code> cómo emitir módulos y <code>moduleResolution</code> cómo resolver imports. También aparecen rutas, includes y excludes para controlar qué entra al proceso de compilación.</p><p>Configurar bien tsconfig no es una tarea administrativa menor. Es una decisión arquitectónica que impacta en todo el equipo. Un proyecto con strict activado empuja mejores hábitos desde el día uno. Además, opciones como <code>noEmit</code> pueden servir para usar TypeScript solo como verificador de tipos en entornos donde otro bundler genera el código final. Entender tsconfig te da control sobre el comportamiento del compilador, no solo sobre la sintaxis del lenguaje.</p><pre><code>const tsconfig = {\n  compilerOptions: {\n    target: 'ES2022',\n    module: 'ESNext',\n    strict: true,\n    noEmit: true,\n  },\n  include: ['src/**/*.ts', 'src/**/*.tsx'],\n};</code></pre><p>Un buen tsconfig es como una buena estructura en obra: no se luce al final, pero sostiene todo lo demás.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la opción strict",
        description: "Indicá el valor correcto para activar el modo estricto del compilador.",
        starterCode:
          "const tsconfig = {\n  compilerOptions: {\n    strict: ___,\n    target: 'ES2022',\n  },\n};",
        evaluationRubric: rubric(
          [
            "Completa con true",
            "La configuración activa el chequeo estricto de TypeScript",
          ],
          [
            "strict espera un boolean, no un string",
            "La consigna pide encender la verificación, no apagarla",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una configuración inválida",
        description: "Repará el valor de strict y mantené una estructura de objeto TypeScript válida.",
        starterCode:
          "const tsconfig = {\n  compilerOptions: {\n    strict: 'true',\n    noEmit: true,\n  },\n};",
        evaluationRubric: rubric(
          [
            "Cambia 'true' por true",
            "Mantiene strict como booleano válido",
          ],
          [
            "Las opciones booleanas no se escriben como texto",
            "El objeto ya está bien estructurado; el problema es el tipo del valor",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Esboza un tsconfig base",
        description:
          "Escribí un objeto TypeScript que represente una configuración base con target, module, strict, noEmit e include para un proyecto real.",
        starterCode:
          "const tsconfig = {\n  compilerOptions: {\n    target: 'ES2022',\n    module: 'ESNext',\n    strict: true,\n    noEmit: true,\n  },\n  include: ['src/**/*.ts', 'src/**/*.tsx'],\n};",
        evaluationRubric: rubric(
          [
            "Incluye compilerOptions con target, module, strict y noEmit",
            "Agrega include con patrones de archivos del proyecto",
            "La configuración es coherente para un proyecto TypeScript moderno",
          ],
          [
            "Pensá en una base mínima pero realista, no en un objeto vacío",
            "include debería apuntar a código fuente TypeScript del proyecto",
          ]
        ),
      },
    ],
  },
];

export async function seedTypescript(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "typescript-basics",
      title: "TypeScript Basics",
      order: 7,
      color: "#3178c6",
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
