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
    slug: "intro-nodejs",
    title: "Introducción a Node.js",
    order: 1,
    theory: `<h2>Node.js: JavaScript fuera del navegador</h2>
<p>Node.js es un runtime que permite ejecutar JavaScript del lado del servidor usando el motor V8. Eso significa que el lenguaje sigue siendo JavaScript, pero el entorno cambia por completo: en vez de tener DOM, window o alert, tenés acceso a APIs como <code>process</code>, <code>fs</code>, <code>path</code> y módulos para red o archivos.</p>
<p>Una idea clave es el event loop. Node.js puede manejar operaciones asíncronas sin bloquear el hilo principal: delega trabajo como lectura de archivos o requests a otras capas del sistema y luego retoma la ejecución cuando la tarea termina. Esa arquitectura hace que Node sea muy útil para apps I/O-bound, APIs y servicios web.</p>
<pre><code>console.log('Versión:', process.version)
console.log('Plataforma:', process.platform)
console.log('Argumentos:', process.argv)</code></pre>
<p>La diferencia con el browser es FUNDAMENTAL: mismo lenguaje, distinto entorno, distintas APIs y otra responsabilidad arquitectónica.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la información del proceso",
        description:
          "Completá el script para mostrar en consola la versión de Node.js y la plataforma actual usando la API process.",
        starterCode: `console.log('Versión de Node:', ___)
console.log('Plataforma:', ___)`,
        evaluationRubric: rubric(
          [
            "Usa process.version para mostrar la versión de Node.js",
            "Usa process.platform para mostrar la plataforma actual",
            "Mantiene un script válido y ejecutable en Node.js",
          ],
          [
            "Pensá qué objeto global expone información del entorno en Node.js",
            "No necesitás importar nada: process ya existe en este runtime",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un uso inválido de window",
        description:
          "Repará el script porque intenta usar una API del navegador que no existe en Node.js.",
        starterCode: `window.alert('Hola desde Node.js')
console.log('Este script corre en el servidor')`,
        evaluationRubric: rubric(
          [
            "Elimina o reemplaza el uso de window.alert",
            "Mantiene una salida válida para un entorno Node.js",
            "Demuestra que entiende la diferencia entre browser y runtime servidor",
          ],
          [
            "Node.js no tiene objeto window",
            "La consola suele ser la salida más simple para este entorno",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Imprime argumentos de línea de comandos",
        description:
          "Escribí un script desde cero que recorra los argumentos pasados por CLI e imprima cada uno con su índice.",
        starterCode: `const args = process.argv.slice(2)

if (args.length === 0) {
  console.log('No se recibieron argumentos')
} else {
  args.forEach((arg, index) => {
    console.log(index + 1 + ':', arg)
  })
}`,
        evaluationRubric: rubric(
          [
            "Usa process.argv para leer argumentos de la terminal",
            "Ignora los primeros elementos internos del runtime con slice(2) o equivalente",
            "Muestra los argumentos en una salida clara y ejecutable",
          ],
          [
            "process.argv incluye la ruta de Node y la del archivo antes de tus argumentos",
            "Podés resolverlo con un array y un forEach o un loop clásico",
          ]
        ),
      },
    ],
  },
  {
    slug: "modulos-npm",
    title: "Módulos y NPM",
    order: 2,
    theory: `<h2>Cómo organizar código y dependencias en Node.js</h2>
<p>Node.js permite dividir la aplicación en módulos. Históricamente se usó CommonJS con <code>require</code> y <code>module.exports</code>. Más adelante llegó el soporte para ES Modules con <code>import</code> y <code>export</code>. Entender la diferencia importa porque cambia la sintaxis, la interoperabilidad y cómo se configura el proyecto con <code>package.json</code>.</p>
<p>NPM no es solo el comando para instalar paquetes: también es el sistema de metadata del proyecto. En <code>package.json</code> definís nombre, versión, scripts y dependencias. La carpeta <code>node_modules</code> contiene lo instalado, mientras que los scripts te dejan automatizar tareas como iniciar el servidor, correr tests o compilar TypeScript.</p>
<pre><code>// CommonJS
module.exports = { sum }

// ES Modules
export function greet(name) {
  return 'Hola ' + name
}</code></pre>
<p>Acá no alcanza con memorizar sintaxis: hay que entender qué sistema de módulos está usando tu proyecto y por qué.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un módulo CommonJS",
        description:
          "Completá la exportación para que el archivo exponga correctamente funciones matemáticas usando module.exports.",
        starterCode: `function sum(a, b) {
  return a + b
}

function multiply(a, b) {
  return a * b
}

___ = { sum, multiply }`,
        evaluationRubric: rubric(
          [
            "Usa module.exports para exportar las funciones",
            "Mantiene las funciones disponibles desde otro archivo con require",
            "Respeta la sintaxis de CommonJS",
          ],
          [
            "Pensá en el objeto que Node usa para exponer valores desde un módulo CommonJS",
            "La solución va al final del archivo",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un require mal escrito",
        description:
          "Repará la importación porque la sintaxis de require está mal formada y el módulo nunca se carga.",
        starterCode: `const { sum } = require './math.js'

console.log(sum(2, 3))`,
        evaluationRubric: rubric(
          [
            "Corrige la llamada a require usando paréntesis",
            "Mantiene la desestructuración del valor exportado",
            "Deja un ejemplo ejecutable en Node.js",
          ],
          [
            "require es una función, no una palabra mágica",
            "El problema está en la llamada, no en la lógica de sum",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un módulo greet con ES Modules",
        description:
          "Escribí un módulo desde cero que exporte una función greet(name) usando sintaxis de ES modules.",
        starterCode: `export function greet(name) {
  return 'Hola, ' + name + '!'
}`,
        evaluationRubric: rubric(
          [
            "Usa export para exponer la función greet",
            "La función recibe un nombre y devuelve un saludo legible",
            "Mantiene sintaxis válida de ES Modules",
          ],
          [
            "No uses module.exports si el objetivo es practicar ES Modules",
            "Puede ser export nombrado o default, pero debe quedar claro cómo se consume",
          ]
        ),
      },
    ],
  },
  {
    slug: "file-system",
    title: "File System",
    order: 3,
    theory: `<h2>Leer y escribir archivos desde Node.js</h2>
<p>El módulo <code>fs</code> permite trabajar con el sistema de archivos. Podés leer, escribir, crear carpetas y mucho más. Hoy suele preferirse <code>fs.promises</code> para aprovechar <code>async/await</code>, aunque todavía vas a ver callbacks en bastante código legado.</p>
<p>Otro concepto clave es el manejo de rutas. Una ruta relativa puede romperse fácil si ejecutás el script desde otra carpeta. Por eso suele combinarse <code>__dirname</code> o <code>process.cwd()</code> con el módulo <code>path</code> para construir rutas robustas. Ahí está una de las trampas clásicas para quien programa sin entender el entorno.</p>
<pre><code>const fs = require('fs/promises')
const path = require('path')

async function readConfig() {
  const filePath = path.join(__dirname, 'config.json')
  return fs.readFile(filePath, 'utf8')
}</code></pre>
<p>Trabajar con archivos no es solo llamar una función: también implica pensar dónde está parado tu proceso y cómo resolver rutas correctamente.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una lectura con fs.promises",
        description:
          "Completá el código para leer un archivo de texto usando fs.promises.readFile.",
        starterCode: `const fs = require('fs/promises')

async function readNote() {
  const content = await fs.___('note.txt', 'utf8')
  console.log(content)
}

readNote()`,
        evaluationRubric: rubric(
          [
            "Usa readFile desde fs/promises",
            "Mantiene la lectura en modo utf8",
            "Deja la función lista para ejecutarse con async/await",
          ],
          [
            "Pensá en el método específico para leer contenido de un archivo",
            "La API elegida devuelve una promesa, por eso ya está await",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una ruta relativa frágil",
        description:
          "Repará el script porque usa una ruta relativa que puede fallar si el proceso se ejecuta desde otra carpeta.",
        starterCode: `const fs = require('fs')

fs.readFile('./data/users.json', 'utf8', (error, content) => {
  if (error) throw error
  console.log(content)
})`,
        evaluationRubric: rubric(
          [
            "Construye una ruta más robusta usando __dirname y path.join o equivalente",
            "Mantiene la lectura del archivo en Node.js",
            "Corrige el bug relacionado con el directorio de ejecución",
          ],
          [
            "El problema no es fs.readFile sino desde dónde se resuelve ./data/users.json",
            "path.join(__dirname, ...) suele evitar este tipo de errores",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un archivo de log con timestamp",
        description:
          "Escribí una función desde cero que genere un archivo de log con la fecha actual y un mensaje recibido.",
        starterCode: `const fs = require('fs/promises')

async function writeLog(message) {
  const timestamp = new Date().toISOString()
  const line = '[' + timestamp + '] ' + message + '\n'

  await fs.writeFile('app.log', line, 'utf8')
}

writeLog('Servidor iniciado')`,
        evaluationRubric: rubric(
          [
            "Usa writeFile o appendFile para generar el log",
            "Incluye un timestamp legible en el contenido",
            "Mantiene un ejemplo ejecutable y coherente con Node.js",
          ],
          [
            "new Date().toISOString() resuelve bien el timestamp",
            "Pensá si querés sobrescribir el archivo o agregar nuevas líneas",
          ]
        ),
      },
    ],
  },
  {
    slug: "http-basico",
    title: "HTTP Básico",
    order: 4,
    theory: `<h2>Levantar un servidor sin frameworks</h2>
<p>Node.js trae un módulo <code>http</code> nativo para crear servidores. Con <code>http.createServer()</code> recibís un objeto request y uno response. Desde ahí podés leer el método, la URL, headers y decidir qué devolver. Es una gran forma de entender los fundamentos antes de esconderlos detrás de Express.</p>
<p>También aparecen conceptos esenciales como <code>statusCode</code>, headers y cierre de respuesta. Si no llamás a <code>res.end()</code>, la request queda esperando y el cliente parece colgado. Esa clase de detalle te enseña que HTTP es un protocolo con pasos concretos, no magia.</p>
<pre><code>const http = require('http')

const server = http.createServer((req, res) => {
  res.statusCode = 200
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify({ ok: true }))
})

server.listen(3000)</code></pre>
<p>Cuando entendés esto, Express deja de ser una caja negra y pasa a ser una abstracción razonable sobre fundamentos que ya dominás.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un servidor JSON",
        description:
          "Completá el servidor para que responda JSON usando res.setHeader y res.end.",
        starterCode: `const http = require('http')

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json')
  res.___(JSON.stringify({ message: 'Hola desde Node' }))
})

server.listen(3000)`,
        evaluationRubric: rubric(
          [
            "Usa res.end para finalizar la respuesta",
            "Mantiene el header application/json",
            "Devuelve un payload JSON válido desde el servidor",
          ],
          [
            "La respuesta tiene que cerrarse explícitamente",
            "Pensá en el método que termina el ciclo de respuesta",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un servidor que queda colgado",
        description:
          "Repará el código porque el servidor escribe datos pero nunca cierra la respuesta.",
        starterCode: `const http = require('http')

http.createServer((req, res) => {
  res.statusCode = 200
  res.write('Respuesta parcial')
}).listen(3000)`,
        evaluationRubric: rubric(
          [
            "Agrega el cierre correcto de la respuesta con res.end",
            "Mantiene un servidor HTTP nativo válido",
            "Elimina el comportamiento de request colgada",
          ],
          [
            "res.write no alcanza para finalizar la respuesta",
            "HTTP necesita una señal explícita de que terminó el body",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un servidor con routing por URL",
        description:
          "Escribí un servidor desde cero que responda distinto para /, /about y cualquier otra ruta.",
        starterCode: `const http = require('http')

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.end('Home')
    return
  }

  if (req.url === '/about') {
    res.end('About')
    return
  }

  res.statusCode = 404
  res.end('Not Found')
})

server.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000')
})`,
        evaluationRubric: rubric(
          [
            "Lee req.url para decidir la respuesta",
            "Devuelve respuestas distintas para varias rutas",
            "Maneja un caso 404 para paths no contemplados",
          ],
          [
            "Podés resolverlo con if o switch",
            "No te olvides del status 404 para rutas desconocidas",
          ]
        ),
      },
    ],
  },
  {
    slug: "expressjs",
    title: "Express.js",
    order: 5,
    theory: `<h2>Express como capa de productividad sobre HTTP</h2>
<p>Express simplifica el trabajo sobre Node HTTP. En vez de manejar todo manualmente con request y response nativos, te deja definir rutas como <code>app.get()</code> o <code>app.post()</code>, acceder a parámetros con <code>req.params</code>, al cuerpo con <code>req.body</code> y responder con helpers como <code>res.json()</code>.</p>
<p>La idea importante es que Express no reemplaza los fundamentos: los abstrae. Si no entendés qué hace <code>listen</code>, qué significa una request o cómo fluye una respuesta, terminás copiando recetas sin arquitectura. Y eso, hermano, SIEMPRE explota después.</p>
<pre><code>const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.json({ message: 'Hello World' })
})

app.listen(3000)</code></pre>
<p>Express suma ergonomía, pero la cabeza sigue teniendo que entender HTTP, rutas y ciclo request-response.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una ruta GET con params",
        description:
          "Completá la ruta GET /users/:id para que busque un usuario en memoria y lo devuelva como JSON.",
        starterCode: `const express = require('express')
const app = express()

const users = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Luis' },
]

app.get('/users/:id', (req, res) => {
  const userId = Number(req.params.id)
  const user = users.find((item) => item.id === userId)

  res.json(___)
})`,
        evaluationRubric: rubric(
          [
            "Usa el usuario encontrado como respuesta JSON",
            "Lee el parámetro id desde req.params",
            "Mantiene una ruta GET válida en Express",
          ],
          [
            "El valor ya fue encontrado en la variable user",
            "No hace falta reinventar la búsqueda: el foco está en responder bien",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un listen mal configurado",
        description:
          "Repará la app porque intenta iniciar el servidor con una llamada incorrecta a app.listen().",
        starterCode: `const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('OK')
})

app.listen = 3000`,
        evaluationRubric: rubric(
          [
            "Llama a app.listen como función",
            "Usa un puerto válido para iniciar el servidor",
            "Mantiene la app Express lista para recibir requests",
          ],
          [
            "listen no es una propiedad para asignar un número",
            "Pensá en cómo se inicia realmente un servidor Express",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea una app Express mínima",
        description:
          "Implementá una aplicación Express desde cero con una ruta GET / que responda { message: \"Hello World\" }.",
        starterCode: `const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.json({ message: 'Hello World' })
})

app.listen(3000, () => {
  console.log('Servidor Express listo en http://localhost:3000')
})`,
        evaluationRubric: rubric(
          [
            "Crea una instancia de Express con express()",
            "Define la ruta GET / con res.json",
            "Inicia el servidor con app.listen",
          ],
          [
            "Primero necesitás la app, después la ruta y recién ahí el listen",
            "res.json es la forma más directa para responder un objeto",
          ]
        ),
      },
    ],
  },
  {
    slug: "middlewares",
    title: "Middlewares",
    order: 6,
    theory: `<h2>Funciones que interceptan el flujo de la request</h2>
<p>Un middleware es una función que se ejecuta entre la llegada de la request y la respuesta final. Puede leer datos, modificar objetos, cortar el flujo o delegarlo al siguiente paso con <code>next()</code>. En Express, el orden importa MUCHO: los middlewares forman una tubería.</p>
<p>Hay middlewares de logging, autenticación, parseo de JSON y manejo de errores. Si uno no llama a <code>next()</code> ni responde, la request queda frenada. Ese detalle parece chico, pero define si tu aplicación fluye o se clava. Por eso hay que pensar el pipeline, no solo copiar <code>app.use()</code>.</p>
<pre><code>app.use((req, res, next) => {
  console.log(req.method, req.url)
  next()
})</code></pre>
<p>Middleware es composición de responsabilidades. Si no entendés el flujo, terminás construyendo una pared de funciones opacas que nadie puede razonar.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un middleware de logging",
        description:
          "Completá el middleware para registrar en consola el método HTTP y la URL de cada request.",
        starterCode: `app.use((req, res, next) => {
  console.log(req.___, req.___)
  next()
})`,
        evaluationRubric: rubric(
          [
            "Usa req.method y req.url para loggear la request",
            "Mantiene la llamada a next() para no bloquear el flujo",
            "Deja un middleware válido y reutilizable",
          ],
          [
            "Pensá qué propiedades básicas trae una request HTTP en Express",
            "El log tiene que mostrar verbo y path o URL",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un middleware que bloquea requests",
        description:
          "Repará el middleware porque nunca llama a next() y las requests no llegan a la ruta final.",
        starterCode: `app.use((req, res, next) => {
  console.log('Autorizando request...')
})`,
        evaluationRubric: rubric(
          [
            "Agrega next() cuando el middleware no responde directamente",
            "Mantiene el log existente o equivalente",
            "Permite que la request continúe hacia el siguiente paso",
          ],
          [
            "Si el middleware no responde, tiene que ceder el control",
            "El tercer parámetro no está de adorno: es parte del contrato",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un middleware de autenticación",
        description:
          "Escribí un middleware que verifique la presencia del header Authorization y rechace la request con 401 si falta.",
        starterCode: `function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization

  if (!authorization) {
    res.status(401).json({ error: 'Falta Authorization' })
    return
  }

  next()
}`,
        evaluationRubric: rubric(
          [
            "Lee el header Authorization desde req.headers",
            "Responde 401 cuando el header no existe",
            "Llama a next() cuando la request está autorizada para seguir",
          ],
          [
            "Un middleware puede cortar el flujo si detecta una condición inválida",
            "Pensá en el patrón early return para el caso no autorizado",
          ]
        ),
      },
    ],
  },
  {
    slug: "rest-api-design",
    title: "REST API Design",
    order: 7,
    theory: `<h2>Diseñar recursos, verbos y respuestas coherentes</h2>
<p>Una API REST bien pensada usa recursos claros y aprovecha los métodos HTTP con intención. <code>GET</code> obtiene datos, <code>POST</code> crea, <code>PUT</code> actualiza y <code>DELETE</code> elimina. No es solo convención estética: esa coherencia mejora mantenibilidad, semántica y entendimiento entre equipos.</p>
<p>También importan los status codes. Un <code>201 Created</code> comunica algo distinto de un <code>200 OK</code>. Un <code>404 Not Found</code> evita que el cliente crea que todo salió bien cuando en realidad el recurso no existe. Diseñar bien una API es pensar contrato, no solo código que más o menos responde algo.</p>
<pre><code>app.post('/products', (req, res) => {
  const product = { id: 1, ...req.body }
  res.status(201).json(product)
})</code></pre>
<p>REST no es una checklist de verbos. Es una forma consistente de modelar cómo otros sistemas hablan con tu aplicación.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa endpoints REST para /products",
        description:
          "Completá el status code correcto para la creación de un producto en una API REST.",
        starterCode: `app.post('/products', (req, res) => {
  const product = { id: 1, ...req.body }
  res.status(___).json(product)
})`,
        evaluationRubric: rubric(
          [
            "Usa 201 para un recurso creado correctamente",
            "Mantiene la respuesta JSON del producto creado",
            "Respeta la semántica REST para POST",
          ],
          [
            "200 funciona técnicamente, pero no comunica creación de recurso",
            "Pensá cuál es el status clásico para POST exitoso con creación",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige status codes incorrectos",
        description:
          "Repará la API porque devuelve 200 en un POST de creación y no maneja el 404 cuando un recurso no existe.",
        starterCode: `app.post('/products', (req, res) => {
  res.status(200).json({ id: 1, ...req.body })
})

app.get('/products/:id', (req, res) => {
  const product = null
  res.json(product)
})`,
        evaluationRubric: rubric(
          [
            "Cambia el POST para devolver 201 en la creación",
            "Agrega manejo de 404 cuando el producto no se encuentra",
            "Mantiene una API más alineada con convenciones REST",
          ],
          [
            "POST de creación y recurso inexistente son dos casos con status distintos",
            "No devolver null con 200 cuando el recurso claramente no existe",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña endpoints REST para /orders",
        description:
          "Escribí desde cero cuatro endpoints REST para /orders usando GET, POST, PUT y DELETE.",
        starterCode: `app.get('/orders', (req, res) => {
  res.json([])
})

app.post('/orders', (req, res) => {
  res.status(201).json({ id: 1, ...req.body })
})

app.put('/orders/:id', (req, res) => {
  res.json({ id: Number(req.params.id), ...req.body })
})

app.delete('/orders/:id', (req, res) => {
  res.status(204).end()
})`,
        evaluationRubric: rubric(
          [
            "Define los cuatro métodos HTTP pedidos sobre el recurso /orders",
            "Usa status codes coherentes con cada operación",
            "Mantiene una convención REST clara y legible",
          ],
          [
            "Pensá el recurso como una colección y cada verbo como una intención distinta",
            "DELETE suele responder 204 cuando no devuelve body",
          ]
        ),
      },
    ],
  },
  {
    slug: "crud-completo",
    title: "CRUD Completo",
    order: 8,
    theory: `<h2>Implementar Create, Read, Update y Delete de punta a punta</h2>
<p>Un CRUD completo necesita más que cuatro rutas. También requiere parsear JSON con <code>express.json()</code>, validar datos básicos, buscar recursos por ID y devolver respuestas consistentes. Incluso cuando trabajás con un array en memoria, ya aparece el modelo mental que después usarás con base de datos.</p>
<p>El desafío suele estar en las actualizaciones y borrados: encontrar el índice correcto, no mutar mal la estructura y responder con errores si el recurso no existe. Si te salteás esa base, después en una base real terminás metiendo bugs peores pero con más infraestructura alrededor.</p>
<pre><code>app.use(express.json())

app.put('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id)
  const task = tasks.find((item) => item.id === taskId)
  if (!task) {
    res.status(404).json({ error: 'Task no encontrada' })
    return
  }
  Object.assign(task, req.body)
  res.json(task)
})</code></pre>
<p>CRUD parece básico, pero ahí aprendés contrato HTTP, validación, estado y consistencia. Es la obra gruesa de cualquier API.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un CRUD de usuarios",
        description:
          "Completá la ruta POST para agregar un usuario nuevo a un array en memoria.",
        starterCode: `const users = []

app.post('/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  }

  users.___(newUser)
  res.status(201).json(newUser)
})`,
        evaluationRubric: rubric(
          [
            "Agrega el nuevo usuario al array en memoria",
            "Mantiene la respuesta 201 con el usuario creado",
            "Conserva la lógica básica de creación dentro del CRUD",
          ],
          [
            "Pensá en el método estándar de arrays para agregar un elemento al final",
            "El recurso ya está construido: falta persistirlo en memoria",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un PUT que no actualiza el array",
        description:
          "Repará el handler porque crea un objeto actualizado, pero nunca lo guarda de nuevo en la colección.",
        starterCode: `const users = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Luis' },
]

app.put('/users/:id', (req, res) => {
  const userId = Number(req.params.id)
  const index = users.findIndex((item) => item.id === userId)

  const updatedUser = { ...users[index], name: req.body.name }

  res.json(updatedUser)
})`,
        evaluationRubric: rubric(
          [
            "Guarda el usuario actualizado nuevamente en el array",
            "Considera el caso en que el índice no exista y responda 404",
            "Mantiene una actualización coherente del recurso",
          ],
          [
            "Crear updatedUser no alcanza si nunca lo reasignás en users",
            "findIndex puede devolver -1: no ignores ese detalle",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa CRUD completo para /tasks",
        description:
          "Escribí desde cero un CRUD para /tasks con validación básica de campos requeridos.",
        starterCode: `const express = require('express')
const app = express()

app.use(express.json())

const tasks = []

app.get('/tasks', (req, res) => {
  res.json(tasks)
})

app.post('/tasks', (req, res) => {
  if (!req.body.title) {
    res.status(400).json({ error: 'title es requerido' })
    return
  }

  const task = { id: tasks.length + 1, title: req.body.title }
  tasks.push(task)
  res.status(201).json(task)
})

app.put('/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id)
  const task = tasks.find((item) => item.id === taskId)

  if (!task) {
    res.status(404).json({ error: 'Task no encontrada' })
    return
  }

  task.title = req.body.title ?? task.title
  res.json(task)
})

app.delete('/tasks/:id', (req, res) => {
  const index = tasks.findIndex((item) => item.id === Number(req.params.id))

  if (index === -1) {
    res.status(404).json({ error: 'Task no encontrada' })
    return
  }

  tasks.splice(index, 1)
  res.status(204).end()
})`,
        evaluationRubric: rubric(
          [
            "Implementa al menos GET, POST, PUT y DELETE para /tasks",
            "Valida campos requeridos en la creación",
            "Maneja casos de recurso inexistente con 404",
          ],
          [
            "Pensá el CRUD como colección + recurso individual",
            "No te olvides de express.json() si vas a leer req.body",
          ]
        ),
      },
    ],
  },
  {
    slug: "manejo-errores",
    title: "Manejo de Errores",
    order: 9,
    theory: `<h2>Errores controlados en vez de caos silencioso</h2>
<p>En Express, un middleware de errores tiene cuatro parámetros: <code>(err, req, res, next)</code>. Esa firma especial le dice al framework que debe ejecutarse cuando algo falla. En handlers async, además, conviene usar <code>try/catch</code> o una utilidad equivalente para no dejar rechazos sueltos sin manejar.</p>
<p>También es útil modelar errores de negocio con una clase propia, por ejemplo <code>AppError</code>, que incluya status code y mensaje. Así evitás mezclar cualquier excepción con respuestas HTTP inconsistentes. Una app seria no improvisa errores: los diseña como parte del contrato.</p>
<pre><code>class AppError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
  }
}

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({ error: err.message })
})</code></pre>
<p>Si no diseñás el manejo de errores, el sistema parece funcionar hasta que algo sale mal. Y ahí recién descubrís la deuda técnica.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un error middleware",
        description:
          "Completá la firma del middleware global de errores con los cuatro parámetros requeridos por Express.",
        starterCode: `app.use((___) => {
  res.status(500).json({ error: err.message })
})`,
        evaluationRubric: rubric(
          [
            "Incluye err, req, res y next en la firma",
            "Mantiene un middleware de errores reconocible por Express",
            "Deja una respuesta JSON coherente ante fallos",
          ],
          [
            "La diferencia está en la cantidad y orden de parámetros",
            "Express detecta un error middleware por su firma, no por el nombre",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un async handler sin try/catch",
        description:
          "Repará el handler porque una excepción asíncrona puede quedar sin manejo y nunca llegar al middleware global.",
        starterCode: `app.get('/reports', async (req, res, next) => {
  const reports = await loadReports()
  throw new Error('Falló la carga')
  res.json(reports)
})`,
        evaluationRubric: rubric(
          [
            "Envuelve la lógica async en try/catch o deriva el error con next(error)",
            "Evita errores no manejados dentro del handler",
            "Mantiene el flujo alineado con un middleware global de errores",
          ],
          [
            "Cuando algo puede fallar dentro de async, tenés que capturarlo o propagarlo bien",
            "next(error) conecta el handler con el middleware de errores",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea AppError y middleware global",
        description:
          "Escribí una clase AppError y un middleware global que responda con status code y mensaje.",
        starterCode: `class AppError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
  }
}

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    error: err.message || 'Error interno del servidor',
  })
})`,
        evaluationRubric: rubric(
          [
            "Define una clase AppError con mensaje y statusCode",
            "Implementa un middleware global con cuatro parámetros",
            "Responde con un status coherente según el error recibido",
          ],
          [
            "Una clase propia ayuda a separar errores esperables de fallos genéricos",
            "Si no hay statusCode, el fallback razonable suele ser 500",
          ]
        ),
      },
    ],
  },
  {
    slug: "variables-entorno",
    title: "Variables de Entorno",
    order: 10,
    theory: `<h2>Separar configuración del código fuente</h2>
<p>Las variables de entorno permiten configurar la aplicación sin hardcodear secretos o valores que cambian entre ambientes. En Node.js las leés desde <code>process.env</code>, y muchas veces se cargan desde un archivo <code>.env</code> usando <code>dotenv</code> en desarrollo.</p>
<p>La ventaja no es solo seguridad. También mejora deploy, mantenimiento y claridad arquitectónica: el código expresa lógica; la configuración expresa ambiente. Cuando mezclás ambas cosas, terminás subiendo credenciales al repo o acoplando tu app a una sola máquina. Y eso es una receta para el desastre.</p>
<pre><code>require('dotenv').config()

const config = {
  port: process.env.PORT || '3000',
  databaseUrl: process.env.DATABASE_URL || '',
}</code></pre>
<p>Configurar bien no es un detalle administrativo. Es parte del diseño profesional de una aplicación backend.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa valores de entorno con fallback",
        description:
          "Completá el objeto de configuración leyendo PORT y DATABASE_URL desde process.env con valores por defecto.",
        starterCode: `const config = {
  port: process.env.___ || '3000',
  databaseUrl: process.env.___ || 'postgres://localhost:5432/app',
}`,
        evaluationRubric: rubric(
          [
            "Lee PORT desde process.env con un default razonable",
            "Lee DATABASE_URL desde process.env con fallback",
            "Mantiene la separación entre configuración y lógica de negocio",
          ],
          [
            "Pensá en los nombres más comunes para puerto y conexión a base de datos",
            "El operador || o ?? puede ayudarte con el valor por defecto",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige credenciales hardcodeadas",
        description:
          "Repará el módulo porque guarda credenciales sensibles directamente en el código fuente.",
        starterCode: `const dbConfig = {
  host: 'localhost',
  user: 'admin',
  password: 'super-secreta',
}

module.exports = dbConfig`,
        evaluationRubric: rubric(
          [
            "Reemplaza valores sensibles por process.env",
            "Mantiene la configuración centralizada en un objeto o módulo",
            "Evita credenciales hardcodeadas en el repositorio",
          ],
          [
            "La password no debería vivir fija en el código",
            "Pensá qué campos conviene mover a variables de entorno",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un módulo config.ts",
        description:
          "Escribí un módulo centralizado que lea variables de entorno y exporte una configuración reutilizable.",
        starterCode: `import 'dotenv/config'

export const config = {
  port: Number(process.env.PORT || 3000),
  databaseUrl: process.env.DATABASE_URL || 'postgres://localhost:5432/app',
  nodeEnv: process.env.NODE_ENV || 'development',
}`,
        evaluationRubric: rubric(
          [
            "Centraliza las variables de entorno en un solo módulo",
            "Carga dotenv o usa una estrategia equivalente para desarrollo",
            "Exporta una configuración lista para reutilizar en la app",
          ],
          [
            "config.ts debería ser una fuente única de verdad para valores de entorno",
            "Convertí tipos cuando tenga sentido, por ejemplo el puerto a number",
          ]
        ),
      },
    ],
  },
  {
    slug: "testing-basico",
    title: "Testing Básico",
    order: 11,
    theory: `<h2>Verificar comportamiento en vez de confiar a ciegas</h2>
<p>Testing en Node.js puede hacerse con herramientas como Jest o Vitest. Lo importante no es la marca de la herramienta sino el objetivo: describir comportamiento esperado y detectar regresiones. Con <code>describe</code>, <code>it</code> y <code>expect</code> estructurás escenarios y assertions de forma legible.</p>
<p>Para endpoints HTTP suele usarse <code>supertest</code>, que permite probar rutas sin depender de un browser. Ahí verificás status codes, bodies y contratos de la API. Testear no es una formalidad burocrática: es una red de seguridad para evolucionar el sistema sin romperlo.</p>
<pre><code>describe('sum', () => {
  it('devuelve la suma de dos números', () => {
    expect(sum(2, 3)).toBe(5)
  })
})</code></pre>
<p>Si escribís código sin verificar nada, no estás desarrollando con criterio: estás apostando. Y eso no es ingeniería.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un test de suma",
        description:
          "Completá la assertion para verificar que la función suma devuelve el resultado esperado.",
        starterCode: `function sum(a, b) {
  return a + b
}

describe('sum', () => {
  it('suma dos números', () => {
    expect(sum(2, 3)).___(5)
  })
})`,
        evaluationRubric: rubric(
          [
            "Usa toBe para comparar un valor primitivo esperado",
            "Mantiene la estructura describe/it/expect válida",
            "Verifica correctamente el resultado de sum(2, 3)",
          ],
          [
            "Para números primitivos no necesitás una comparación profunda",
            "Pensá en el matcher más directo para igualdad exacta",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige assertions incorrectas para arrays",
        description:
          "Repará el test porque usa un matcher inadecuado para comparar arrays.",
        starterCode: `describe('users', () => {
  it('devuelve una lista', () => {
    const users = ['Ana', 'Luis']
    expect(users).toBe(['Ana', 'Luis'])
  })
})`,
        evaluationRubric: rubric(
          [
            "Reemplaza toBe por un matcher apropiado para estructuras como arrays",
            "Mantiene el test legible y correcto",
            "Comprende la diferencia entre igualdad referencial y estructural",
          ],
          [
            "Dos arrays con el mismo contenido no son la misma referencia",
            "Pensá en el matcher de comparación profunda",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe tests para GET /users",
        description:
          "Escribí tests desde cero para un endpoint GET /users verificando status 200 y que el body sea un array.",
        starterCode: `const request = require('supertest')

describe('GET /users', () => {
  it('responde 200 y devuelve un array', async () => {
    const response = await request(app).get('/users')

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
  })
})`,
        evaluationRubric: rubric(
          [
            "Usa supertest o una estrategia equivalente para consultar el endpoint",
            "Verifica explícitamente el status 200",
            "Comprueba que el body de respuesta sea un array",
          ],
          [
            "Primero obtené la respuesta y después validá status y contenido",
            "Array.isArray ayuda a dejar clara la intención del test",
          ]
        ),
      },
    ],
  },
  {
    slug: "deploy",
    title: "Deploy",
    order: 12,
    theory: `<h2>Preparar una app Node.js para producción</h2>
<p>Deploy no es simplemente subir código. También implica definir scripts correctos, manejar variables de entorno en producción, elegir un process manager si hace falta y entender cómo plataformas como Railway o Render asignan puertos y exigen cierta convención de arranque.</p>
<p>Por ejemplo, muchas plataformas cloud te inyectan <code>process.env.PORT</code>. Si tu app ignora eso y hardcodea un puerto, puede fallar aunque localmente funcione perfecto. Lo mismo con Docker: el contenedor tiene que copiar dependencias, exponer el puerto y arrancar la app con un comando claro. Producción castiga la improvisación.</p>
<pre><code>const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log('Servidor listo en puerto', PORT)
})</code></pre>
<p>Deploy sano significa que tu aplicación está pensada para correr en ambientes reales, no solo en tu máquina.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa scripts de producción",
        description:
          "Completá el package.json agregando scripts razonables para start y build en producción.",
        starterCode: `{
  "scripts": {
    "start": "___",
    "build": "___"
  }
}`,
        evaluationRubric: rubric(
          [
            "Define un script start coherente para ejecutar la app en producción",
            "Define un script build válido cuando el proyecto necesita compilación",
            "Mantiene una estructura JSON consistente en package.json",
          ],
          [
            "Pensá en un proyecto TypeScript que compila a dist antes de arrancar",
            "start y build expresan dos momentos distintos del deploy",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige PORT sin fallback",
        description:
          "Repará la app porque depende de process.env.PORT pero no define un valor por defecto para entornos donde no existe.",
        starterCode: `const PORT = process.env.PORT

app.listen(PORT, () => {
  console.log('Servidor iniciado')
})`,
        evaluationRubric: rubric(
          [
            "Agrega un fallback razonable cuando PORT no existe",
            "Mantiene el arranque del servidor compatible con cloud y desarrollo local",
            "Evita que la app falle por configuración incompleta",
          ],
          [
            "Muchas plataformas inyectan PORT, pero localmente puede faltar",
            "Un valor por defecto clásico es 3000",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe un Dockerfile básico",
        description:
          "Escribí desde cero un Dockerfile simple para una app Node.js/Express preparada para producción.",
        starterCode: `FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]`,
        evaluationRubric: rubric(
          [
            "Usa una imagen base válida de Node.js",
            "Define WORKDIR, copia dependencias y el código de la app",
            "Expone un puerto y arranca la aplicación con un comando claro",
          ],
          [
            "Pensá el Dockerfile como la receta mínima para reconstruir tu app en otro entorno",
            "El orden COPY package.json → install → COPY resto suele mejorar cacheo",
          ]
        ),
      },
    ],
  },
];

export async function seedNodejs(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "nodejs-basics",
      title: "Node.js Basics",
      order: 10,
      color: "#68a063",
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
