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
    slug: "variables",
    title: "Variables y Tipos de Datos",
    order: 1,
    theory:
      "<h2>Cómo almacenar información sin generar caos mental</h2><p>JavaScript permite guardar valores en variables usando <code>var</code>, <code>let</code> y <code>const</code>, pero no todas son iguales. <code>const</code> debería ser tu opción por defecto porque evita reasignaciones accidentales. <code>let</code> se usa cuando el valor realmente cambia. <code>var</code>, en cambio, tiene scope de función y además se hoistea de una forma que suele producir bugs confusos, así que en código moderno conviene evitarla. También tenés que conocer los tipos primitivos: <code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code>, <code>symbol</code> y <code>bigint</code>. Con <code>typeof</code> podés inspeccionar qué tipo tiene un valor en tiempo de ejecución.</p><p>Otro punto importante es la conversión de tipos. A veces JavaScript convierte implícitamente valores, y eso puede darte resultados raros; por ejemplo, <code>'20' + 5</code> produce <code>'205'</code>. Cuando querés claridad, usá conversión explícita con <code>Number()</code>, <code>String()</code> o <code>Boolean()</code>. Para construir strings dinámicos, los template literals son mucho más expresivos que concatenar pedazos con signos más.</p><pre><code>var curso = 'JS';\nif (true) {\n  var vieja = 'se filtra';\n  let moderna = 'vive solo en el bloque';\n}\n\nconst nombre = 'Mario';\nconst anioNacimiento = 2000;\nconst edad = Number(2026) - anioNacimiento;\nconst mensaje = `Hola, ${nombre}. Tenés ${edad} años.`;\n\nconsole.log(typeof edad);</code></pre><p>La diferencia entre adivinar tipos y controlarlos de forma consciente es ENORME. Ahí empieza el JavaScript sólido.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description:
          "Reemplazá el uso de var por const o let según corresponda y completá la interpolación del mensaje con template literals.",
        starterCode:
          "var name = 'Mario';\nvar year = 2026;\nlet age = ______;\nconst message = ______;\ndocument.querySelector('#result').textContent = message;",
        evaluationRubric: rubric(
          [
            "Usa const o let en lugar de var",
            "Calcula la edad como número",
            "Usa template literals correctamente",
          ],
          ["const debería ser la opción por defecto", "Usá backticks para interpolar"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description:
          "Hay problemas de tipos, comparación débil y declaración antigua. Corregí el código para que el cálculo sea realmente numérico.",
        starterCode:
          "var total = '20';\nconst tax = 0.21;\nif (total == 20) {\n  console.log('ok');\n}\nconst finalTotal = total + tax;",
        evaluationRubric: rubric(
          [
            "Usa igualdad estricta cuando corresponde",
            "Convierte strings numéricos antes de operar",
            "Evita var",
          ],
          ["'20' + 0.21 concatena", "Usá Number() antes de sumar"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description:
          "Creá las variables necesarias para calcular una edad y mostrar en el DOM un saludo dinámico usando const por defecto y let solo si hace falta.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa const y let correctamente",
            "Renderiza la salida con textContent",
            "El mensaje depende de datos dinámicos",
          ],
          ["Separá cálculo de renderizado"]
        ),
      },
    ],
  },
  {
    slug: "functions",
    title: "Funciones y Ámbito",
    order: 2,
    theory:
      "<h2>Cómo encapsular comportamiento y entender dónde vive cada variable</h2><p>Las funciones permiten agrupar lógica reutilizable. En JavaScript podés definirlas como <strong>function declaration</strong>, <strong>function expression</strong> o <strong>arrow function</strong>. Una declaration se hoistea completa, así que puede invocarse antes de aparecer en el código. Una expression depende de la variable que la contiene. Y las arrow functions tienen una diferencia clave: no crean su propio <code>this</code>, sino que capturan el <code>this</code> léxico del contexto exterior. Eso es útil en callbacks, pero no siempre conviene para métodos de objetos.</p><p>También existen parámetros por defecto, rest parameters como <code>(...args)</code> para recibir una cantidad variable de argumentos, y closures, que suceden cuando una función interna sigue recordando variables del ámbito externo aunque esa función externa ya terminó de ejecutarse. Eso está íntimamente ligado al <strong>scope léxico</strong>: cada función mira primero su propio bloque y luego hacia afuera. Entender esto te salva de bugs feos con estado compartido.</p><pre><code>function sumar(a, b = 0) {\n  return a + b;\n}\n\nconst sumarExpr = function (a, b) {\n  return a + b;\n};\n\nconst sumarArrow = (...args) => args.reduce((acc, n) => acc + n, 0);\n\nfunction crearSaludo(idioma) {\n  return function (nombre) {\n    return idioma === 'es' ? `Hola, ${nombre}` : `Hi, ${nombre}`;\n  };\n}</code></pre><p>Cuando entendés funciones y scope, dejás de copiar lógica por todos lados y empezás a diseñar comportamiento reusable de verdad.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description:
          "Completá una function declaration, una function expression y una arrow function para que las tres resuelvan la misma operación.",
        starterCode:
          "function add(a, b) { ______ }\nconst addExpr = function (a, b) { ______ };\nconst addArrow = (a, b) => ______;",
        evaluationRubric: rubric(
          [
            "Las tres versiones devuelven la suma",
            "La sintaxis arrow es válida",
            "No hay efectos secundarios innecesarios",
          ],
          ["Mantené las funciones puras"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description:
          "Corregí un return faltante y una variable global implícita causada por mal manejo del scope.",
        starterCode:
          "const multiply = (a, b) => { a * b };\nfunction run() {\n  result = multiply(2, 3);\n  console.log(result);\n}",
        evaluationRubric: rubric(
          [
            "La arrow function devuelve el valor correcto",
            "No crea variables globales implícitas",
            "La salida final es correcta",
          ],
          ["Con llaves necesitás return", "Declará variables con const o let"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description:
          "Construí una función fábrica que reciba un idioma, devuelva otra función saludadora y use parámetros por defecto cuando falten datos.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Devuelve una función interna",
            "Usa al menos un parámetro por defecto",
            "El resultado puede mostrarse en el DOM",
          ],
          ["La función externa configura el comportamiento"]
        ),
      },
    ],
  },
  {
    slug: "operadores-condicionales-avanzados",
    title: "Operadores y condicionales avanzados",
    order: 3,
    theory:
      "<h2>Cómo escribir lógica defensiva y más expresiva</h2><p>JavaScript moderno tiene operadores que simplifican muchísimo el manejo de condiciones y valores opcionales. El operador ternario permite elegir entre dos caminos de forma compacta. El optional chaining <code>?.</code> evita errores al acceder a propiedades anidadas cuando algo puede ser null o undefined. Y el nullish coalescing <code>??</code> devuelve un fallback solo cuando el valor es realmente nulo o indefinido.</p><p>También existen operadores de asignación lógica como <code>&amp;&amp;=</code>, <code>||=</code> y <code>??=</code>, además del clásico short-circuit evaluation. La diferencia entre <code>||</code> y <code>??</code> es FUNDAMENTAL.</p><pre><code>const name = user?.name ?? 'Anónimo';\nconst city = user?.address?.city ?? 'Unknown';\nconst label = isAdmin ? 'Admin' : 'Usuario';</code></pre><p>Estos operadores no son azúcar innecesaria. Son herramientas para escribir código más seguro y claro.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá el operador para acceder de forma segura al nombre del usuario.",
        starterCode: "const name = user___ user.name ?? 'Anónimo';",
        evaluationRubric: rubric(
          ["Completa con ?.", "La expresión final usa optional chaining"],
          ["Sirve para acceder sin romper si user es null", "Son dos caracteres"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Reescribí la condición usando nullish coalescing en lugar de un ternario manual.",
        starterCode: "const result = value != null ? value : 'default';",
        evaluationRubric: rubric(
          ["Reemplaza el ternario por ??", "Mantiene el comportamiento para null y undefined"],
          ["La idea es simplificar sin cambiar significado", "Probá con value ?? 'default'"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description: "Escribí una función que devuelva la ciudad de un usuario usando optional chaining y 'Unknown' como fallback con nullish coalescing.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa optional chaining para acceder a city", "Usa ?? con el valor 'Unknown'", "La función devuelve un string válido"],
          ["Pensá en user?.address?.city", "El fallback debe cubrir null y undefined"]
        ),
      },
    ],
  },
  {
    slug: "bucles-iteracion",
    title: "Bucles e iteración",
    order: 4,
    theory:
      "<h2>Recorrer colecciones sin hacer lío</h2><p>JavaScript ofrece varias formas de iterar. Los bucles clásicos <code>for</code>, <code>while</code> y <code>do...while</code> sirven para control explícito. <code>for...of</code> recorre valores de iterables como arrays, mientras que <code>for...in</code> recorre claves, algo más apropiado para objetos. Confundirlos es un error súper común.</p><p>Después están los métodos como <code>forEach</code>, <code>map</code>, <code>filter</code> y <code>reduce</code>. Elegir bien cada herramienta hace que el código sea más expresivo y menos propenso a bugs.</p><pre><code>const doubled = numbers.map((n) =&gt; n * 2);\nfor (const item of ['a', 'b', 'c']) {\n  console.log(item);\n}\nconst total = [1, 2, 3].reduce((acc, n) =&gt; acc + n, 0);</code></pre><p>No se trata de usar lo más moderno porque sí. Se trata de usar la estructura correcta para la intención correcta.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá el método de array para duplicar cada número.",
        starterCode: "const doubled = numbers.___(n => n * 2);",
        evaluationRubric: rubric(
          ["Completa con map", "La expresión final transforma cada elemento"],
          ["No querés filtrar ni acumular", "Pensá en devolver un nuevo array transformado"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "El bucle está usando la forma incorrecta para arrays. Reescribilo con for...of.",
        starterCode: "for (let item in ['a','b','c']) { console.log(item); }",
        evaluationRubric: rubric(
          ["Reemplaza for...in por for...of", "El bucle resultante imprime valores y no índices"],
          ["for...in en arrays recorre claves", "Vos querés los elementos reales"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description: "Escribí código usando reduce para sumar todos los números de un array.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa reduce", "Acumula correctamente todos los números", "Define un valor inicial apropiado"],
          ["El acumulador puede arrancar en 0", "La callback debe sumar acc + n"]
        ),
      },
    ],
  },
  {
    slug: "arrays",
    title: "Arrays y Métodos de Array",
    order: 5,
    theory: `<h2>Cómo trabajar colecciones sin convertir tu código en un desastre mutable</h2><p>Los arrays son listas ordenadas de valores. Podés crearlos con corchetes, acceder a cada elemento por índice y consultar su tamaño con <code>length</code>. Hasta ahí, fácil. El verdadero salto viene cuando entendés la diferencia entre métodos mutadores y no mutadores. <code>push</code>, <code>pop</code>, <code>shift</code>, <code>unshift</code> y <code>splice</code> cambian el array original. En cambio, <code>slice</code>, <code>concat</code>, <code>indexOf</code> e <code>includes</code> te permiten consultar o derivar información sin tocar la colección base.</p><p>Después aparecen los métodos funcionales, y acá está la magia: <code>map</code> transforma cada elemento, <code>filter</code> conserva algunos, <code>reduce</code> acumula en un resultado, <code>find</code> devuelve el primer match, <code>forEach</code> recorre, <code>some</code> responde si al menos uno cumple y <code>every</code> si todos cumplen. Además, el spread operator <code>...</code> permite copiar o combinar arrays sin mutarlos.</p><pre><code>const cursos = ['HTML', 'CSS', 'JS'];
const nuevosCursos = [...cursos, 'TypeScript'];
const largos = cursos.map((curso) => curso.toUpperCase());
const conJ = cursos.filter((curso) => curso.includes('J'));
const totalLetras = cursos.reduce((acc, curso) => acc + curso.length, 0);
const existeCss = cursos.includes('CSS');</code></pre><p>Si usás arrays mutando todo sin pensar, te explota el estado. Si entendés qué método elegir, el código se vuelve mucho más predecible.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description:
          "Completá las llamadas a métodos de array para transformar, filtrar y buscar datos dentro de una lista de estudiantes.",
        starterCode:
          "const students = [{ name: 'Ana', grade: 90 }, { name: 'Leo', grade: 58 }];\nconst names = students.______(s => s.name);\nconst approved = students.______(s => s.grade >= 60);\nconst top = students.______(s => s.grade >= 90);",
        evaluationRubric: rubric(
          [
            "Usa map para obtener nombres",
            "Usa filter para aprobados",
            "Usa find para encontrar un destacado",
          ],
          ["map devuelve un nuevo array", "find devuelve un solo elemento"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description:
          "El código confunde el valor devuelto por push con el array real. Corregilo y evitá mutaciones innecesarias.",
        starterCode:
          "let tasks = [];\nconst next = tasks.push({ id: 1, done: false });\nconst done = next.map(task => ({ ...task, done: true }));",
        evaluationRubric: rubric(
          [
            "Entiende qué devuelve push",
            "Transforma el array correcto",
            "Aplica una actualización inmutable",
          ],
          ["push devuelve el nuevo length, no el array"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description:
          "Implementá funciones para agregar tareas, alternar su estado completado y obtener solo las pendientes, usando métodos de array apropiados.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Agrega tareas con id único",
            "Alterna estados usando map",
            "Filtra tareas pendientes correctamente",
          ],
          ["Mantené las funciones chicas y puras"]
        ),
      },
    ],
  },
  {
    slug: "objects",
    title: "Objetos y Propiedades",
    order: 6,
    theory: `<h2>Cómo modelar datos reales con pares clave-valor</h2><p>Los objetos en JavaScript son estructuras de clave y valor ideales para representar entidades del mundo real: usuarios, cursos, configuraciones, productos, lo que quieras. Podés crearlos con sintaxis literal y acceder a sus propiedades con punto cuando conocés la clave (<code>usuario.nombre</code>) o con corchetes cuando la clave es dinámica (<code>usuario[campo]</code>). También podés definir métodos dentro del objeto, o sea funciones asociadas a esa estructura.</p><p>Para inspeccionarlos existen utilidades muy útiles: <code>Object.keys()</code> devuelve las claves, <code>Object.values()</code> los valores y <code>Object.entries()</code> pares clave-valor. Después aparece destructuring, que te deja extraer propiedades en variables locales sin tanto ruido. El spread operator sirve para copiar y extender objetos, y <code>Object.assign()</code> hace algo similar. Cuando querés persistir o transmitir datos, <code>JSON.stringify()</code> convierte un objeto en texto y <code>JSON.parse()</code> hace el camino inverso.</p><pre><code>const usuario = {
  nombre: 'Mario',
  rol: 'student',
  progreso: { html: true, css: false },
};

const { nombre, rol } = usuario;
const actualizado = { ...usuario, rol: 'mentor' };
const claves = Object.keys(usuario);
const serializado = JSON.stringify(actualizado);
const restaurado = JSON.parse(serializado);</code></pre><p>Dominar objetos no es memorizar métodos; es entender cómo representar información y actualizarla sin romper referencias por todos lados.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description:
          "Completá el destructuring, la actualización inmutable y el método de Object correcto para inspeccionar un objeto.",
        starterCode:
          "const user = { name: 'Mario', email: 'mario@example.com', role: 'student' };\nconst { ______, ______ } = user;\nconst updated = { ...user, role: ______ };\nconst keys = Object.______(user);",
        evaluationRubric: rubric(
          [
            "Desestructura propiedades válidas",
            "Usa spread para copiar el objeto",
            "Obtiene las claves correctamente",
          ],
          ["No mutés el objeto original"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description:
          "Hay errores de acceso a propiedades, riesgo de null y almacenamiento incorrecto en localStorage. Corregilos.",
        starterCode:
          "const profile = { Name: 'Mario', settings: null };\nconsole.log(profile.name.toUpperCase());\nlocalStorage.setItem('profile', profile);",
        evaluationRubric: rubric(
          [
            "Usa las claves correctas",
            "Evita errores por acceso a null",
            "Serializa antes de guardar",
          ],
          ["Optional chaining ayuda a prevenir crashes", "localStorage guarda strings"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description:
          "Modelá un perfil de usuario con datos anidados, hacé una actualización inmutable, usá destructuring y generá una salida JSON segura.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Crea un objeto con datos anidados",
            "Usa destructuring u optional chaining",
            "Genera JSON válido",
          ],
          ["Extraé solo las propiedades que realmente necesitás"]
        ),
      },
    ],
  },
  {
    slug: "dom-intro",
    title: "Introducción al DOM",
    order: 7,
    theory: `<h2>Cómo pasar de lógica abstracta a manipular la página real</h2><p>El DOM, o Document Object Model, es la representación del HTML como un árbol de nodos que JavaScript puede leer y modificar. Cada etiqueta, texto y atributo forma parte de esa estructura. Para seleccionar elementos podés usar <code>document.getElementById()</code>, <code>querySelector()</code> o <code>querySelectorAll()</code>. La diferencia práctica es que <code>querySelector</code> acepta selectores CSS y devuelve el primer match, mientras que <code>querySelectorAll</code> devuelve una NodeList.</p><p>Después vienen las manipulaciones. <code>textContent</code> inserta texto de forma segura, mientras que <code>innerHTML</code> interpreta HTML; eso significa que con datos de usuario puede abrir la puerta a XSS si lo usás mal. Para crear nodos de forma segura conviene usar <code>createElement()</code>, luego <code>appendChild()</code> para agregarlos y <code>removeChild()</code> o <code>element.remove()</code> para quitarlos. También podés gestionar clases con <code>classList.add()</code>, <code>remove()</code>, <code>toggle()</code> y <code>contains()</code>, además de leer o escribir atributos con <code>getAttribute()</code> y <code>setAttribute()</code>.</p><pre><code>const lista = document.querySelector('#tareas');
const item = document.createElement('li');
item.textContent = 'Estudiar DOM';
item.classList.add('task-item');
item.setAttribute('data-id', '1');
lista?.appendChild(item);

const tareas = document.querySelectorAll('.task-item');
tareas.forEach((nodo) => nodo.classList.toggle('activa'));</code></pre><p>Cuando entendés el DOM, dejás de ver la página como algo estático y empezás a pensar en interfaces vivas.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description:
          "Completá las selecciones y métodos del DOM para actualizar texto y clases de manera correcta y segura.",
        starterCode:
          "const title = document.______('h1');\nconst status = document.______('status');\ntitle.textContent = 'DOM Ready';\nstatus.classList.______('active');",
        evaluationRubric: rubric(
          [
            "Usa selectores válidos",
            "Actualiza textContent correctamente",
            "Modifica la clase con un método válido",
          ],
          ["querySelector sirve para seleccionar un solo nodo"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description:
          "El ejemplo usa mal una NodeList y actualiza el DOM con contenido inseguro. Corregilo sin perder funcionalidad.",
        starterCode:
          "const items = document.querySelectorAll('.item');\nitems.addEventListener('click', () => console.log('x'));\nconst output = document.querySelector('#output');\noutput.innerHTML = userInput;",
        evaluationRubric: rubric(
          [
            "Maneja la NodeList correctamente",
            "Evita XSS usando textContent o una estrategia segura",
            "Mantiene el comportamiento esperado",
          ],
          ["Podés iterar la NodeList o delegar eventos", "No confíes en userInput"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye el componente",
        description:
          "Construí una lista dinámica de tareas creando elementos con createElement, agregándolos al DOM y eliminándolos de forma segura.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa createElement para crear items",
            "Actualiza un contador visual",
            "No inserta HTML crudo del usuario",
          ],
          ["Armá una función render reutilizable"]
        ),
      },
    ],
  },
  {
    slug: "events",
    title: "Eventos del Navegador",
    order: 8,
    theory: `<h2>Cómo escuchar lo que hace el usuario y responder sin ensuciar la interfaz</h2><p>Los eventos son el mecanismo que permite que una aplicación reaccione a acciones del usuario o del navegador. Se registran normalmente con <code>addEventListener()</code> y pueden representar clicks, submits, escritura, cambios, carga inicial y mucho más. Algunos eventos comunes son <code>click</code>, <code>submit</code>, <code>keydown</code>, <code>keyup</code>, <code>input</code>, <code>change</code>, <code>mouseover</code> y <code>DOMContentLoaded</code>. Cada callback recibe un objeto <code>event</code> con información útil como <code>event.target</code>, que señala el elemento real que disparó la interacción.</p><p>Dos métodos que aparecen todo el tiempo son <code>event.preventDefault()</code>, que evita el comportamiento por defecto del navegador —por ejemplo, enviar un formulario y recargar la página—, y <code>event.stopPropagation()</code>, que corta la burbuja del evento hacia elementos padres. También existe la delegación de eventos: en vez de registrar un listener en cada botón de una lista dinámica, registrás uno solo en el contenedor y decidís qué hacer mirando el <code>target</code>. Eso escala mucho mejor. Si más adelante querés limpiar listeners, existe <code>removeEventListener()</code>, siempre que conserves la referencia a la función.</p><pre><code>document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#signup');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
  });

  const list = document.querySelector('#tasks');
  list?.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLButtonElement) {
      console.log(target.dataset.action);
    }
  });
});</code></pre><p>Un buen manejo de eventos no es poner listeners por todos lados. Es diseñar interacción con control y criterio.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description:
          "Completá los handlers necesarios para capturar un submit y un click, usando preventDefault solo donde corresponde.",
        starterCode:
          "const form = document.querySelector('#contact-form');\nconst button = document.querySelector('#toggle');\nform?.addEventListener('submit', (event) => {\n  event.____();\n});\nbutton?.addEventListener('____', () => {\n  document.body.classList.toggle('open');\n});",
        evaluationRubric: rubric(
          [
            "El submit usa preventDefault",
            "El click está correctamente registrado",
            "El estado visual se alterna",
          ],
          ["No uses preventDefault si no hace falta"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description:
          "El código registra listeners duplicados y desperdicia delegación. Corregilo para escuchar una sola vez y usar event.target con seguridad.",
        starterCode:
          "const list = document.querySelector('#tasks');\nfor (let i = 0; i < 10; i += 1) {\n  list?.addEventListener('click', () => console.log('clicked'));\n}",
        evaluationRubric: rubric(
          [
            "Registra el listener una sola vez",
            "Usa event.target de forma segura",
            "Evita logs duplicados",
          ],
          ["Un solo listener delegado alcanza"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye el componente",
        description:
          "Construí interacciones de agregar, completar y eliminar tareas usando delegación de eventos y data attributes para distinguir acciones.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa un listener delegado",
            "Diferencia acciones según el target",
            "Actualiza la UI de forma confiable",
          ],
          ["data-action puede ayudarte a separar comportamientos"]
        ),
      },
    ],
  },
  {
    slug: "async-basics",
    title: "Asincronía y Promesas",
    order: 9,
    theory: `<h2>Cómo esperar resultados sin bloquear la aplicación</h2><p>JavaScript corre sobre un solo hilo principal para la mayoría de la lógica de interfaz, pero puede coordinar tareas asíncronas gracias al event loop. Cuando hacés una petición de red, seteás un timer o esperás un resultado externo, el código no se “detiene” mágicamente: la tarea se agenda y el event loop decide cuándo volver a ejecutar tu callback o resolver tu Promise. Antes, esto se manejaba mucho con callbacks encadenados, lo que llevaba al famoso callback hell. Las Promises ordenaron bastante ese caos con tres estados: pendiente, resuelta o rechazada.</p><p>Una Promise se puede consumir con <code>then()</code>, <code>catch()</code> y <code>finally()</code>. Más adelante llegó <code>async/await</code>, que no reemplaza Promises sino que les da una sintaxis mucho más legible. Con funciones <code>async</code> podés usar <code>await</code> para pausar esa función hasta que una Promise termine, y envolver todo en <code>try/catch</code> para manejar errores. También existe <code>Promise.all()</code> cuando querés ejecutar varias tareas en paralelo y esperar a todas. Con <code>fetch</code>, además, conviene revisar <code>response.ok</code> antes de parsear JSON.</p><pre><code>async function cargarUsuarios() {
  try {
    const [usersRes, postsRes] = await Promise.all([
      fetch('https://jsonplaceholder.typicode.com/users'),
      fetch('https://jsonplaceholder.typicode.com/posts'),
    ]);

    if (!usersRes.ok || !postsRes.ok) throw new Error('Error de red');

    const users = await usersRes.json();
    const posts = await postsRes.json();
    return { users, posts };
  } catch (error) {
    console.error(error);
    throw error;
  }
}</code></pre><p>La asincronía no es magia. Es coordinación. Si la entendés, dejás de escribir código frágil y empezás a controlar flujos reales.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description:
          "Completá las esperas asíncronas y el flujo de fetch para obtener datos de un usuario y mostrarlos en pantalla.",
        starterCode:
          "async function loadUser(id) {\n  try {\n    const response = ______ fetch(`https://jsonplaceholder.typicode.com/users/${id}`);\n    const data = ______ response.json();\n    document.querySelector('#result').textContent = data.name;\n  } catch (error) {\n    console.error(error);\n  }\n}",
        evaluationRubric: rubric(
          [
            "Usa await en fetch y response.json",
            "Mantiene try/catch",
            "Renderiza el dato obtenido",
          ],
          ["Tanto fetch como json devuelven Promises"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description:
          "Faltan awaits y el manejo de errores está vacío. Corregí el flujo para devolver datos resueltos y reportar fallos con claridad.",
        starterCode:
          "async function getPosts() {\n  const response = fetch('https://jsonplaceholder.typicode.com/posts');\n  const posts = response.json();\n  try {\n    return posts;\n  } catch (error) {}\n}",
        evaluationRubric: rubric(
          [
            "Espera correctamente la respuesta y el JSON",
            "Maneja errores de forma explícita",
            "Devuelve datos resueltos",
          ],
          ["Un catch vacío esconde problemas"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye el componente",
        description:
          "Construí una búsqueda de usuarios basada en input que use async/await, muestre estado de carga, gestione errores y soporte respuestas no exitosas.",
        starterCode: "",
        evaluationRubric: rubric(
          [
            "Usa async/await con try/catch",
            "Muestra y oculta estado de carga",
            "Presenta un fallback ante errores",
          ],
          ["Validá input vacío", "Revisá response.ok antes de usar el JSON"]
        ),
      },
    ],
  },
  {
    slug: "manejo-de-errores",
    title: "Manejo de errores",
    order: 10,
    theory:
      "<h2>Fallar mejor también es programar mejor</h2><p>Los errores son parte natural del software. JavaScript ofrece <code>try</code>, <code>catch</code> y <code>finally</code> para manejarlos controladamente. Cuando algo puede lanzar una excepción, conviene envolverlo en <code>try/catch</code> y responder con claridad. También existen tipos de error como <code>TypeError</code> o <code>RangeError</code>, y podés lanzar los tuyos con <code>throw</code>.</p><p>En código asíncrono, <code>try/catch</code> funciona si estás dentro de una función <code>async</code> y realmente usás <code>await</code>. Si no, creés que manejaste el error pero no.</p><pre><code>try {\n  JSON.parse(data);\n} catch (e) {\n  console.error(e.message);\n}</code></pre><p>Manejar errores no es esconderlos. Es hacerlos visibles, comprensibles y tratables.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá la palabra clave que captura la excepción en el bloque try/catch.",
        starterCode: "try { JSON.parse(data); } ___ (e) { console.error(e.message); }",
        evaluationRubric: rubric(
          ["Completa con catch", "La estructura final try/catch es válida"],
          ["Es la palabra reservada que atrapa errores", "Va después de try"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Reescribí el ejemplo para usar await fetch dentro de una función async y poder capturar el error correctamente.",
        starterCode: "try { fetch('/api'); } catch { console.log('error'); }",
        evaluationRubric: rubric(
          ["Mueve el código a una función async", "Usa await fetch", "Mantiene try/catch funcional"],
          ["Sin await no atrapás la promesa rechazada igual", "Pensá en una función async load()"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description: "Escribí una función que intente parsear JSON y lance un error personalizado con mensaje descriptivo si falla.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa try/catch", "Lanza un error personalizado con throw", "Devuelve el JSON parseado cuando es válido"],
          ["Podés envolver JSON.parse", "El mensaje debe explicar el problema"]
        ),
      },
    ],
  },
  {
    slug: "es6-moderno",
    title: "ES6+ Moderno",
    order: 11,
    theory:
      "<h2>Características modernas para escribir JavaScript más limpio</h2><p>ES6 y versiones posteriores sumaron herramientas muy potentes. El destructuring permite extraer valores de objetos y arrays con menos ruido. El spread operator <code>...</code> sirve para copiar y combinar datos sin mutar. Los rest parameters reciben una cantidad variable de argumentos. Los template literals hacen strings mucho más legibles. Y los parámetros por defecto evitan validaciones repetitivas.</p><p>También están las shorthand properties y los computed property names. Todo esto no es adorno: son mecanismos para bajar complejidad accidental.</p><pre><code>const { name, age } = user;\nconst merged = { ...obj1, ...obj2 };\nfunction sum(...numbers) {\n  return numbers.reduce((acc, n) =&gt; acc + n, 0);\n}</code></pre><p>Cuando entendés estas piezas, tu JavaScript empieza a sentirse moderno de verdad.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá la propiedad faltante en el destructuring del objeto user.",
        starterCode: "const { name, ___ } = user;",
        evaluationRubric: rubric(
          ["Completa con age", "El destructuring final extrae dos propiedades válidas"],
          ["La consigna pide la edad", "Va después de name"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Reescribí la fusión de objetos usando spread para evitar mutar obj1.",
        starterCode: "const merged = Object.assign(obj1, obj2);",
        evaluationRubric: rubric(
          ["Reemplaza Object.assign mutante por spread", "La solución no muta obj1"],
          ["Podés usar { ...obj1, ...obj2 }", "La idea es crear un nuevo objeto"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description: "Escribí una función con rest parameters que acepte cualquier cantidad de números y devuelva su suma.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa ...numbers o equivalente", "Acepta múltiples argumentos", "Devuelve la suma total"],
          ["Podés implementar la suma con reduce", "Rest agrupa argumentos en un array"]
        ),
      },
    ],
  },
  {
    slug: "closures-y-scope",
    title: "Closures y Scope",
    order: 12,
    theory:
      "<h2>Entender qué variables sigue recordando una función</h2><p>El scope léxico define dónde puede acceder una función a variables. Una closure ocurre cuando una función interna conserva acceso al entorno de su función externa incluso después de que esa función externa terminó de ejecutarse. Esto permite construir factories, memoización y módulos simples.</p><p>También es clave entender la diferencia entre <code>var</code> y <code>let</code>. <code>var</code> tiene scope de función y puede generar bugs clásicos con bucles y callbacks. <code>let</code> tiene scope de bloque y evita muchos de esos problemas.</p><pre><code>function makeCounter() {\n  let count = 0;\n  return function () {\n    return ++count;\n  };\n}</code></pre><p>Closures bien entendidas son poder. Closures mal entendidas son bugs que parecen magia negra.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá el retorno de la closure para que incremente y devuelva el contador.",
        starterCode: "function makeCounter() { let count = 0; return function() { return ___; }; }",
        evaluationRubric: rubric(
          ["Completa con ++count", "La closure incrementa el valor antes de devolverlo"],
          ["Querés incrementar y devolver en una sola expresión", "Pensá en pre-incremento"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Arreglá el bug clásico del bucle con setTimeout reemplazando var por la opción correcta.",
        starterCode: "for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 100); }",
        evaluationRubric: rubric(
          ["Reemplaza var por let", "Cada iteración conserva su propio valor de i"],
          ["El problema está en el scope de var", "let crea un binding por iteración"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description: "Escribí una función memoize que cachee el resultado de una función costosa.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa una closure para guardar caché", "Devuelve resultados cacheados", "Mantiene una interfaz reutilizable"],
          ["Podés usar un objeto o Map interno", "La cache debe vivir en el scope de la función retornada"]
        ),
      },
    ],
  },
  {
    slug: "prototipos-y-clases",
    title: "Prototipos y Clases",
    order: 13,
    theory:
      "<h2>Cómo funciona la herencia en JavaScript de verdad</h2><p>JavaScript se basa en prototipos. La sintaxis de <code>class</code> hace esto más legible, pero no cambia la base conceptual. Con <code>constructor</code> inicializás instancias, con <code>extends</code> heredás y con <code>super()</code> llamás al constructor de la clase padre.</p><p>También existen métodos estáticos, getters, setters e <code>instanceof</code>. Si usás clases sin entender prototipos, escribís JavaScript con mentalidad prestada de otros lenguajes.</p><pre><code>class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\nclass Dog extends Animal {\n  constructor(name) {\n    super(name);\n  }\n}</code></pre><p>Fundamentos primero, azúcar después.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá la propiedad que se asigna dentro del constructor de Animal.",
        starterCode: "class Animal { constructor(name) { this.___ = name; } }",
        evaluationRubric: rubric(
          ["Completa con name", "El constructor asigna correctamente la propiedad"],
          ["La propiedad coincide con el parámetro", "Es el nombre del animal"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "La clase hija necesita llamar al constructor de la clase padre antes de usar this. Corregilo.",
        starterCode: "class Dog extends Animal { constructor(name) { this.name = name; } }",
        evaluationRubric: rubric(
          ["Agrega super(name)", "Evita usar this antes de llamar a super"],
          ["En clases derivadas, super es obligatorio", "Después de super recién podés usar this"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la clase",
        description: "Escribí una clase Vehicle con propiedad speed y método accelerate(), y extendela con una clase Car.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Define la clase base Vehicle", "Incluye speed y accelerate()", "Crea una clase Car que extiende Vehicle"],
          ["Pensá qué recibe el constructor", "La clase hija puede agregar propiedades propias"]
        ),
      },
    ],
  },
  {
    slug: "web-apis-browser",
    title: "Web APIs del Browser",
    order: 14,
    theory:
      "<h2>APIs nativas del navegador para construir aplicaciones reales</h2><p>El navegador no solo ejecuta JavaScript: también expone Web APIs. Algunas de las más importantes son el DOM para seleccionar nodos con <code>querySelector</code> y escuchar eventos con <code>addEventListener</code>, la Fetch API para pedir datos remotos, <code>localStorage</code> y <code>sessionStorage</code> para persistencia simple, además de temporizadores con <code>setTimeout</code> y <code>setInterval</code>.</p><p>También existen APIs como <code>URL</code>, <code>URLSearchParams</code> e <code>IntersectionObserver</code>. Y cuando guardás objetos en localStorage, acordate SIEMPRE de serializar con <code>JSON.stringify()</code>.</p><pre><code>document.querySelector('button')?.addEventListener('click', handleClick);\nlocalStorage.setItem('user', JSON.stringify({ name: 'Mario' }));</code></pre><p>Dominar Web APIs es pasar de escribir lenguaje a construir comportamiento real sobre la plataforma web.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código",
        description: "Completá el método del documento para seleccionar el botón antes de registrar el evento.",
        starterCode: "document.___('button').addEventListener('click', handleClick);",
        evaluationRubric: rubric(
          ["Completa con querySelector", "La expresión final selecciona el botón correctamente"],
          ["Es el selector más versátil del DOM", "Acepta selectores CSS"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige los errores",
        description: "Corregí el guardado en localStorage para usar el método correcto y serializar el objeto.",
        starterCode: "localStorage.set('user', { name: 'Mario' });",
        evaluationRubric: rubric(
          ["Reemplaza set por setItem", "Serializa el objeto con JSON.stringify"],
          ["localStorage guarda strings", "No alcanza con pasar un objeto literal"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye la función",
        description: "Escribí código que haga fetch a '/api/users', parsee el JSON y lo muestre en consola manejando errores con try/catch.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa fetch dentro de una función async", "Parsea JSON con await response.json()", "Maneja errores con try/catch"],
          ["Podés llamar a la función luego de definirla", "No olvides await en fetch y json"]
        ),
      },
    ],
  },
];

export async function seedJs(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "js-basics",
      title: "Fundamentos de JavaScript",
      order: 5,
      color: "#F7DF1E",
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
