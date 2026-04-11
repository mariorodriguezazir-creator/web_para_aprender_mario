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
    slug: "intro-databases",
    title: "Introduction to Databases",
    order: 1,
    theory: `<h2>Introduction to Databases</h2>
<p>Una base de datos es un sistema diseñado para almacenar información de manera estructurada y permitir que múltiples usuarios o aplicaciones la consulten, inserten o actualicen sin convertir todo en un caos de archivos sueltos. El valor real no está solo en guardar datos, sino en poder recuperarlos rápido, mantener consistencia y evitar duplicaciones innecesarias.</p>
<p>Cuando hablamos de DBMS hablamos del software que administra esa base: define cómo se guardan los datos, qué reglas existen, quién puede acceder y cómo se ejecutan las consultas. Pasar de archivos planos a un DBMS es pasar de una caja llena de papeles desordenados a una biblioteca con catálogo, reglas y responsables claros.</p>
<p>Ese cambio conceptual es FUNDAMENTAL porque después todas las decisiones técnicas —modelado, consultas, índices, transacciones— se apoyan sobre esta idea base: los datos necesitan estructura, reglas y una forma confiable de ser manipulados.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la definición de DBMS",
        description:
          "Completá la explicación para definir qué hace un DBMS y por qué es mejor que guardar datos en archivos aislados.",
        starterCode: `const glossary = {
  dbms: 'A DBMS is software that ___ data, enforces ___, and lets applications ___ information efficiently.'
}

console.log(glossary.dbms)`,
        evaluationRubric: rubric(
          [
            "Completa la idea de almacenar o gestionar datos",
            "Incluye la noción de reglas o consistencia",
            "Describe que el sistema permite consultar o manipular información",
          ],
          [
            "Pensá en verbos como store, manage, query o retrieve",
            "Un DBMS no solo guarda datos: también impone reglas",
            "Comparalo mentalmente con archivos sueltos para entender su propósito",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige terminología básica de bases de datos",
        description:
          "Repará el glosario porque mezcla términos de bases relacionales y documentales en el contexto incorrecto.",
        starterCode: `const relationalTerms = {
  collection: 'users',
  document: 1,
  fieldList: ['id', 'email']
}

console.log(relationalTerms)`,
        evaluationRubric: rubric(
          [
            "Reemplaza collection por table si habla de una base relacional",
            "Reemplaza document por row o record según corresponda",
            "Mantiene terminología consistente dentro del mismo modelo de datos",
          ],
          [
            "No mezcles lenguaje de MongoDB con lenguaje SQL",
            "En una tabla relacional hablamos de rows y columns",
            "El error no es de sintaxis: es de concepto",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña un modelo simple para un blog",
        description:
          "Escribí desde cero un modelo mínimo para un sistema de blog identificando entidades, atributos y relaciones principales.",
        starterCode: `const blogModel = {
  users: [
    { id: 1, name: 'Mario' },
  ],
  posts: [
    // agregar title, content, authorId
  ],
  comments: [
    // agregar postId, authorId, body
  ],
}

console.log(blogModel)`,
        evaluationRubric: rubric(
          [
            "Incluye al menos las entidades users, posts y comments",
            "Representa relaciones entre entidades con claves o referencias coherentes",
            "Define atributos mínimos útiles para cada entidad",
          ],
          [
            "Preguntate quién escribe el post y a qué post pertenece cada comentario",
            "No hace falta un diagrama formal si el modelo queda claro en código",
            "Pensá primero las relaciones y recién después los campos",
          ]
        ),
      },
    ],
  },
  {
    slug: "relational-vs-nosql",
    title: "Relational vs Non-Relational",
    order: 2,
    theory: `<h2>Relational vs Non-Relational</h2>
<p>Las bases relacionales organizan la información en tablas con columnas bien definidas, relaciones explícitas y consultas poderosas mediante SQL. Ese enfoque brilla cuando necesitás integridad fuerte, joins, restricciones y un modelo consistente para procesos de negocio como pagos, usuarios, pedidos o inventario.</p>
<p>Las bases no relacionales priorizan flexibilidad, escalado horizontal o acceso rápido a ciertos patrones de datos. MongoDB trabaja con documentos, Redis con estructuras en memoria y otros motores se especializan en grafos, series temporales o key-value. No existe una ganadora universal: existe la herramienta adecuada para el problema correcto.</p>
<p>La decisión arquitectónica no debería salir de modas. Tiene que salir de entender cómo se relacionan los datos, qué consistencia necesitás y qué consultas reales va a ejecutar tu sistema.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa casos de uso por tipo de base",
        description:
          "Completá el mapeo eligiendo entre relational o nosql según el problema planteado.",
        starterCode: `const recommendations = [
  { useCase: 'Sistema de pagos con órdenes y facturas', database: '___' },
  { useCase: 'Logs semi-estructurados generados por miles de eventos', database: '___' },
]

console.table(recommendations)`,
        evaluationRubric: rubric(
          [
            "Asigna relational al caso con relaciones y consistencia fuerte",
            "Asigna nosql al caso con datos flexibles o eventos semi-estructurados",
            "Mantiene una justificación implícita coherente con el problema",
          ],
          [
            "Pagos y facturas suelen necesitar reglas estrictas",
            "Logs masivos no siempre requieren un esquema rígido",
            "Pensá en la forma de los datos y no en la popularidad de la tecnología",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una mala elección de tecnología",
        description:
          "Revisá la propuesta porque eligió una base inadecuada para un sistema con relaciones estrictas entre usuarios, pedidos y pagos.",
        starterCode: `const architectureDecision = {
  project: 'E-commerce con pagos, órdenes, stock y reportes',
  chosenDatabase: 'MongoDB',
  reason: 'Tiene collections, así que sirve para todo'
}

console.log(architectureDecision)`,
        evaluationRubric: rubric(
          [
            "Identifica que la justificación es demasiado superficial",
            "Propone una alternativa relacional o una estrategia híbrida razonada",
            "Explica la importancia de relaciones, integridad o reporting",
          ],
          [
            "El problema no es MongoDB en sí, sino la justificación pobre",
            "Pensá en joins, constraints y consistencia para pagos",
            "Una respuesta híbrida también puede ser válida si está bien argumentada",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Propone base de datos para una app social",
        description:
          "Diseñá una propuesta para una red social pequeña indicando qué base usarías para perfiles, publicaciones, reacciones y feed.",
        starterCode: `const proposal = {
  project: 'Mini social network',
  primaryDatabase: '',
  optionalSecondaryDatabase: '',
  justification: [
    // explicar relaciones, volumen y patrón de lectura
  ],
}

console.log(proposal)`,
        evaluationRubric: rubric(
          [
            "Elige una tecnología principal coherente con el dominio propuesto",
            "Justifica la decisión según relaciones, lecturas o escalabilidad",
            "Considera si una solución híbrida agrega valor real",
          ],
          [
            "No respondas por costumbre: pensá qué consultas haría el feed",
            "Perfiles y relaciones fuertes pueden empujar a relacional",
            "Si proponés dos bases, explicá claramente la responsabilidad de cada una",
          ]
        ),
      },
    ],
  },
  {
    slug: "sql-basics",
    title: "SQL Basics",
    order: 3,
    theory: `<h2>SQL Basics</h2>
<p>SQL es el lenguaje estándar para consultar y modificar datos en bases relacionales. Las operaciones más comunes son SELECT para leer, INSERT para crear, UPDATE para modificar y DELETE para eliminar. Parece simple, pero dominar estas cuatro ya te obliga a pensar en tablas, filtros y efectos sobre datos reales.</p>
<p>La cláusula WHERE es la diferencia entre trabajar con intención o disparar una granada a la base. Sin un filtro correcto, un UPDATE o DELETE puede afectar todas las filas. Por eso SQL no se aprende memorizando keywords: se aprende entendiendo cómo cada sentencia impacta el estado de los datos.</p>
<p>Cuando la sintaxis y el modelo mental se alinean, ya podés leer y escribir información con precisión. Ahí empieza el trabajo serio con bases relacionales.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una consulta SELECT con filtro",
        description:
          "Completá la consulta para obtener nombre y email de usuarios activos.",
        starterCode: `SELECT ___, ___
FROM users
WHERE status = 'active' AND country = '___';`,
        evaluationRubric: rubric(
          [
            "Selecciona columnas relevantes como name y email",
            "Mantiene una cláusula WHERE válida",
            "Completa un valor de filtro coherente para country",
          ],
          [
            "Pensá qué datos tendría sentido mostrar en una lista de usuarios",
            "SELECT define columnas antes del FROM",
            "El filtro de country necesita un valor literal válido",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un UPDATE mal escrito",
        description:
          "Repará la sentencia porque tiene errores de sintaxis y además le falta un filtro seguro.",
        starterCode: `UPDATE users
SET email = 'nuevo@email.com',
WHERE id == 7`,
        evaluationRubric: rubric(
          [
            "Elimina la coma inválida antes de WHERE",
            "Usa el operador correcto para comparar en SQL",
            "Mantiene un WHERE que limite la actualización a una fila concreta",
          ],
          [
            "SQL no usa == en comparaciones básicas",
            "Revisá la puntuación después de SET",
            "Un UPDATE sin filtro correcto puede ser peligroso",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe CRUD básico para la tabla users",
        description:
          "Creá sentencias INSERT, SELECT, UPDATE y DELETE para una tabla users usando campos realistas.",
        starterCode: `-- Crear un usuario

-- Obtener usuarios activos

-- Actualizar el nombre de un usuario por id

-- Eliminar un usuario por id`,
        evaluationRubric: rubric(
          [
            "Incluye las cuatro operaciones CRUD pedidas",
            "Usa nombres de tabla y columnas coherentes",
            "Agrega filtros por id o estado donde corresponde",
          ],
          [
            "Pensá una sentencia por bloque comentado",
            "UPDATE y DELETE deberían tener WHERE",
            "INSERT necesita columnas y VALUES compatibles",
          ]
        ),
      },
    ],
  },
  {
    slug: "database-design",
    title: "Database Design & Normalization",
    order: 4,
    theory: `<h2>Database Design & Normalization</h2>
<p>Diseñar una base no es dibujar tablas al azar. Primero se identifican entidades, atributos y relaciones; después se decide dónde vive cada dato y qué claves conectan el modelo. Una buena estructura evita duplicación innecesaria y hace que el sistema sea más fácil de mantener, consultar y evolucionar.</p>
<p>La normalización busca exactamente eso: reducir redundancia y anomalías. En primera forma normal evitás listas dentro de una celda; en segunda y tercera forma separás dependencias parciales o transitivas. No es academicismo vacío: es la diferencia entre un sistema que escala con orden y uno que se rompe cuando cambiás un dato en un solo lugar.</p>
<p>Si el diseño inicial está mal, después terminás pagando esa deuda en cada consulta, cada migración y cada bug. Por eso la obra gruesa del dato arranca acá.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una descomposición inicial de tablas",
        description:
          "Completá la separación de una tabla desnormalizada en estructuras más sanas.",
        starterCode: `-- Tabla problemática
-- orders(order_id, customer_name, customer_email, product_names, total)

CREATE TABLE customers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  ___ TEXT NOT NULL
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES ___(id),
  total NUMERIC(10, 2) NOT NULL
);`,
        evaluationRubric: rubric(
          [
            "Completa email como atributo del cliente",
            "Referencia correctamente la tabla customers desde orders",
            "Muestra una separación básica entre cliente y pedido",
          ],
          [
            "El mail pertenece al cliente, no al pedido",
            "Preguntate qué tabla tiene el id que debe referenciarse",
            "La idea es sacar datos repetidos de orders",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un esquema con duplicación",
        description:
          "Revisá el diseño porque repite información de productos dentro de cada pedido y vuelve difícil mantener precios o nombres.",
        starterCode: `CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  product_price NUMERIC(10, 2) NOT NULL,
  quantity INTEGER NOT NULL
);`,
        evaluationRubric: rubric(
          [
            "Identifica que product_name y product_price deberían vivir en otra tabla",
            "Propone una tabla products y otra tabla intermedia order_items o equivalente",
            "Explica cómo se reduce redundancia con la corrección",
          ],
          [
            "¿Qué pasa si cambia el precio o nombre de un producto?",
            "Un pedido puede tener muchos productos y un producto puede estar en muchos pedidos",
            "Pensá en una relación muchos a muchos con datos adicionales como quantity",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña un esquema normalizado para e-commerce",
        description:
          "Escribí desde cero un esquema base para users, products, orders y order_items con claves primarias y foráneas.",
        starterCode: `CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL
);

-- Crear products

-- Crear orders

-- Crear order_items`,
        evaluationRubric: rubric(
          [
            "Define las cuatro tablas pedidas con claves coherentes",
            "Usa foreign keys para conectar pedidos con usuarios e ítems",
            "Separa productos de items de pedido evitando duplicación",
          ],
          [
            "orders debería apuntar a users",
            "order_items suele relacionar orders con products",
            "Pensá qué datos pertenecen al catálogo y cuáles a una compra puntual",
          ]
        ),
      },
    ],
  },
  {
    slug: "sql-joins",
    title: "SQL Joins",
    order: 5,
    theory: `<h2>SQL Joins</h2>
<p>Los joins permiten combinar información distribuida en varias tablas usando las relaciones del modelo. Un INNER JOIN devuelve coincidencias en ambos lados; un LEFT JOIN conserva todas las filas de la izquierda aunque falte relación; otros joins cubren necesidades más específicas. Entender esto cambia por completo cómo razonás tus consultas.</p>
<p>El punto clave no es memorizar nombres, sino saber qué conjunto querés obtener. Si necesitás clientes con o sin pedidos, no usás el mismo join que para mostrar solo pedidos válidos con su usuario. El tipo de join expresa una intención de negocio.</p>
<p>Cuando alguien se equivoca con joins, casi siempre el problema no es de sintaxis. Es que no entendió qué filas deberían sobrevivir al cruce. Ahí está el concepto importante.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un INNER JOIN entre usuarios y pedidos",
        description:
          "Completá la consulta para mostrar el nombre del usuario y el total de su pedido.",
        starterCode: `SELECT u.___, o.___
FROM users u
INNER JOIN orders o ON u.id = o.___;`,
        evaluationRubric: rubric(
          [
            "Selecciona columnas coherentes como name y total",
            "Completa la condición ON usando la foreign key correcta",
            "Mantiene alias consistentes entre SELECT y JOIN",
          ],
          [
            "Pensá qué campo de orders apunta a users",
            "Los alias u y o ya te dicen de dónde sale cada columna",
            "La consulta busca un dato del usuario y uno del pedido",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un JOIN que excluye clientes sin pedidos",
        description:
          "Repará la consulta porque usa un INNER JOIN cuando el requisito pide listar todos los clientes aunque no hayan comprado.",
        starterCode: `SELECT c.name, o.id
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id;`,
        evaluationRubric: rubric(
          [
            "Reemplaza INNER JOIN por LEFT JOIN o equivalente correcto",
            "Mantiene la relación entre customers y orders",
            "Alinea el tipo de join con el requerimiento funcional",
          ],
          [
            "Preguntate qué filas deben aparecer aunque del otro lado no exista nada",
            "LEFT JOIN preserva la tabla izquierda",
            "El problema no es la condición ON sino el tipo de cruce",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe una consulta con tres tablas",
        description:
          "Creá una consulta que una users, orders y order_items para mostrar pedidos recientes con email del usuario y cantidad total.",
        starterCode: `-- Escribir consulta con JOIN entre users, orders y order_items
-- Filtrar pedidos creados después de '2024-01-01'
-- Ordenar por fecha descendente`,
        evaluationRubric: rubric(
          [
            "Une correctamente las tres tablas usando sus claves",
            "Agrega filtro temporal con WHERE",
            "Ordena resultados por fecha de forma descendente",
          ],
          [
            "Primero resolvé qué tabla se une con cuál",
            "La fecha probablemente viva en orders",
            "Podés seleccionar email, order id y quantity si querés dejar clara la consulta",
          ]
        ),
      },
    ],
  },
  {
    slug: "indexes-performance",
    title: "Indexes & Performance",
    order: 6,
    theory: `<h2>Indexes & Performance</h2>
<p>Un índice es una estructura auxiliar que acelera ciertas búsquedas evitando que la base recorra toda la tabla fila por fila. Es como el índice de un libro: no cambia el contenido, pero te lleva mucho más rápido a lo que necesitás. En bases grandes, esta diferencia es GIGANTE.</p>
<p>Ahora bien, indexar todo sería una mala idea. Cada índice ocupa espacio y también tiene costo al insertar o actualizar datos porque debe mantenerse. Por eso hay que mirar consultas reales, columnas usadas en filtros, joins y ordenamientos, y luego verificar con herramientas como EXPLAIN si el motor realmente aprovecha ese índice.</p>
<p>Performance no se mejora a ciegas. Primero entendés el patrón de acceso, después medís y recién ahí optimizás. Si no, solo estás moviendo piezas sin criterio.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un CREATE INDEX útil",
        description:
          "Completá el índice para acelerar búsquedas frecuentes por email en la tabla users.",
        starterCode: `CREATE INDEX idx_users_email
ON users(___);`,
        evaluationRubric: rubric(
          [
            "Indexa la columna email",
            "Mantiene una sintaxis SQL válida para CREATE INDEX",
            "Relaciona el índice con el patrón de búsqueda propuesto",
          ],
          [
            "El nombre del índice ya da una pista fuerte",
            "Pensá en la columna usada por WHERE email = ...",
            "No hace falta inventar otra tabla ni otro campo",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Identifica un cuello de botella por índice faltante",
        description:
          "Analizá el caso porque la consulta es lenta y todavía no hay un índice sobre la columna filtrada.",
        starterCode: `-- Consulta frecuente
SELECT *
FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC;

-- Índices actuales: PRIMARY KEY (id)`,
        evaluationRubric: rubric(
          [
            "Detecta que customer_id necesita indexación para el filtro",
            "Considera created_at si quiere optimizar también el ordenamiento",
            "Explica por qué el índice actual sobre id no ayuda a esta consulta",
          ],
          [
            "El motor filtra por customer_id, no por id",
            "Un índice compuesto puede tener sentido si el patrón se repite mucho",
            "Pensá en qué columnas aparecen en WHERE y ORDER BY",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Optimiza una consulta de reporting",
        description:
          "Reescribí una consulta lenta y proponé índices razonables para mejorar filtros y joins frecuentes.",
        starterCode: `SELECT *
FROM orders o, users u
WHERE o.user_id = u.id
  AND u.country = 'AR'
  AND o.status = 'paid';`,
        evaluationRubric: rubric(
          [
            "Reemplaza el estilo de join implícito por un JOIN explícito más claro",
            "Propone índices coherentes para columnas de filtro o relación",
            "Mantiene el resultado funcional de la consulta",
          ],
          [
            "JOIN explícito mejora legibilidad y mantenimiento",
            "Pensá en índices sobre o.user_id, o.status o u.country según el patrón",
            "No optimices por intuición vacía: justificá cada índice",
          ]
        ),
      },
    ],
  },
  {
    slug: "transactions-acid",
    title: "Transactions & ACID",
    order: 7,
    theory: `<h2>Transactions & ACID</h2>
<p>Una transacción agrupa varias operaciones como una sola unidad lógica. Si todas salen bien, se hace COMMIT; si alguna falla, se hace ROLLBACK y la base vuelve al estado anterior. Eso es crucial en dominios como pagos, transferencias o stock, donde dejar el proceso a medias sería un desastre.</p>
<p>Las propiedades ACID resumen las garantías esperadas: atomicidad, consistencia, aislamiento y durabilidad. No son palabras decorativas. Son la promesa de que el sistema no va a dejar datos corruptos ante errores, concurrencia o reinicios inesperados.</p>
<p>Cuando una operación de negocio involucra varios pasos dependientes, pensar en transacciones no es opcional. Es parte del diseño correcto del flujo de datos.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un bloque transaccional",
        description:
          "Completá el cierre correcto para confirmar la operación después de dos updates exitosos.",
        starterCode: `BEGIN;

UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;

___;`,
        evaluationRubric: rubric(
          [
            "Usa COMMIT para confirmar cambios exitosos",
            "Mantiene una transacción SQL coherente",
            "Entiende que el cierre depende de que no haya errores",
          ],
          [
            "Si todo salió bien, no querés deshacer la operación",
            "BEGIN abre la transacción; falta la instrucción que la confirma",
            "ROLLBACK sería para el caso de error",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una transferencia sin rollback",
        description:
          "Repará la función porque si falla el segundo paso, la primera actualización queda aplicada y rompe la consistencia.",
        starterCode: `await client.query('BEGIN')

await client.query("UPDATE accounts SET balance = balance - 100 WHERE id = 1")
await client.query("UPDATE accounts SET balance = balance + 100 WHERE id = 2")

await client.query('COMMIT')`,
        evaluationRubric: rubric(
          [
            "Agrega manejo de errores con try/catch o equivalente",
            "Ejecuta ROLLBACK cuando una query falla",
            "Mantiene COMMIT solo para el camino exitoso",
          ],
          [
            "Pensá qué pasa si la segunda query lanza una excepción",
            "Una transacción necesita camino feliz y camino de error",
            "ROLLBACK protege la atomicidad",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe una transferencia bancaria completa",
        description:
          "Implementá desde cero una transacción de transferencia con validación de saldo, débito, crédito y manejo de errores.",
        starterCode: `async function transfer(client, fromAccountId, toAccountId, amount) {
  await client.query('BEGIN')

  try {
    // validar saldo disponible
    // debitar cuenta origen
    // acreditar cuenta destino
    await client.query('COMMIT')
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  }
}`,
        evaluationRubric: rubric(
          [
            "Incluye BEGIN, COMMIT y ROLLBACK en el flujo correcto",
            "Valida saldo antes de debitar la cuenta origen",
            "Mantiene la operación atómica ante cualquier falla",
          ],
          [
            "La validación de saldo debería ocurrir dentro de la transacción",
            "No acredites la segunda cuenta si no pudiste debitar la primera",
            "Usá try/catch para separar éxito y error",
          ]
        ),
      },
    ],
  },
  {
    slug: "postgresql-nodejs",
    title: "PostgreSQL with Node.js",
    order: 8,
    theory: `<h2>PostgreSQL with Node.js</h2>
<p>Cuando conectás Node.js con PostgreSQL, lo normal es usar un pool de conexiones para reutilizar sockets y evitar abrir una conexión nueva por cada request. Eso mejora rendimiento y hace que la aplicación sea mucho más estable bajo carga. En backend profesional, estos detalles importan muchísimo.</p>
<p>Otro punto crítico es la seguridad. Las consultas deben parametrizarse para evitar SQL injection. Si interpolás texto del usuario dentro del string SQL, le estás regalando al atacante la posibilidad de alterar la consulta. La interfaz correcta usa placeholders y un array de valores.</p>
<p>Integrar Node con una base no es solo “hacer que ande”. Es manejar conexiones, errores y seguridad como corresponde.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la configuración del pool",
        description:
          "Completá una conexión básica a PostgreSQL con la URL de la base y un límite razonable de conexiones.",
        starterCode: `import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.___,
  max: ___,
})`,
        evaluationRubric: rubric(
          [
            "Lee DATABASE_URL desde process.env",
            "Completa max con un número válido para el pool",
            "Mantiene una configuración coherente para un servicio Node.js",
          ],
          [
            "La variable de entorno típica para Postgres es DATABASE_URL",
            "El pool espera un número entero para max",
            "No hace falta un valor gigante para un ejemplo básico",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una consulta vulnerable a SQL injection",
        description:
          "Repará la función porque construye la query con interpolación directa de datos del usuario.",
        starterCode: `async function findUserByEmail(pool, email) {
  const query = "SELECT * FROM users WHERE email = '" + email + "'"
  return pool.query(query)
}`,
        evaluationRubric: rubric(
          [
            "Reemplaza interpolación por placeholders como $1",
            "Pasa los valores en un arreglo separado",
            "Mantiene la intención funcional de buscar por email",
          ],
          [
            "El problema está en cómo se arma el string SQL",
            "pg soporta parámetros posicionales",
            "La query y los datos del usuario deben viajar separados",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea una función async para listar usuarios",
        description:
          "Escribí una función completa que consulte usuarios activos, maneje errores y devuelva filas usando pg.",
        starterCode: `import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

async function listActiveUsers() {
  // implementar query parametrizada y manejo de errores
}`,
        evaluationRubric: rubric(
          [
            "Ejecuta una consulta válida contra PostgreSQL",
            "Usa async/await con manejo de errores claro",
            "Devuelve o imprime las filas obtenidas de manera coherente",
          ],
          [
            "Podés envolver la query en try/catch",
            "pool.query ya resuelve la conexión en muchos casos simples",
            "Pensá si querés devolver result.rows o formatear los datos",
          ]
        ),
      },
    ],
  },
  {
    slug: "mongodb-basics",
    title: "MongoDB Basics",
    order: 9,
    theory: `<h2>MongoDB Basics</h2>
<p>MongoDB organiza la información en documentos JSON-like agrupados en collections. Ese modelo permite guardar estructuras más flexibles que una tabla relacional tradicional, algo útil cuando los datos cambian seguido o no todas las entidades comparten exactamente los mismos campos.</p>
<p>Las operaciones más comunes son insertar documentos, buscarlos con filtros, actualizarlos y agregarlos en pipelines para análisis. La gran ventaja es la flexibilidad; la gran responsabilidad es no convertir esa flexibilidad en desorden. Si no pensás bien el modelo documental, terminás con estructuras inconsistentes y consultas difíciles de mantener.</p>
<p>MongoDB no elimina la necesidad de modelar. Solo cambia las herramientas y el tipo de estructura con la que trabajás.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una inserción de documento",
        description:
          "Completá el documento para insertar un producto con nombre, precio y categoría.",
        starterCode: `db.products.insertOne({
  name: 'Mechanical Keyboard',
  price: ___,
  category: '___'
})`,
        evaluationRubric: rubric(
          [
            "Completa un precio numérico válido",
            "Completa una categoría coherente para el producto",
            "Mantiene un documento JSON-like bien formado",
          ],
          [
            "price debería ser un número, no un string si querés filtrar mejor",
            "La categoría tiene que describir el tipo de producto",
            "Revisá comas y llaves para mantener sintaxis correcta",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una búsqueda con proyección inválida",
        description:
          "Repará la consulta porque mezcla mal el filtro y la proyección al buscar usuarios activos.",
        starterCode: `db.users.find(
  { status: 'active', { name: 1, email: 1 } }
)`,
        evaluationRubric: rubric(
          [
            "Separa correctamente el filtro del documento de proyección",
            "Mantiene campos de proyección válidos como name y email",
            "Deja una llamada find sintácticamente correcta",
          ],
          [
            "find recibe filtro y proyección en parámetros distintos",
            "La proyección suele ser el segundo argumento",
            "El problema principal está en la forma del objeto",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe un pipeline de agregación simple",
        description:
          "Creá un pipeline con $match y $group para contar órdenes pagadas por país.",
        starterCode: `db.orders.aggregate([
  // filtrar status: 'paid'
  // agrupar por country
  // contar documentos por grupo
])`,
        evaluationRubric: rubric(
          [
            "Incluye una etapa $match para filtrar órdenes pagadas",
            "Incluye una etapa $group agrupando por country",
            "Calcula un contador por grupo usando un acumulador válido",
          ],
          [
            "$sum: 1 suele servir para contar documentos",
            "En $group el campo _id define la agrupación",
            "Primero filtrá y después agregá",
          ]
        ),
      },
    ],
  },
  {
    slug: "orm-prisma",
    title: "ORM Patterns with Prisma",
    order: 10,
    theory: `<h2>ORM Patterns with Prisma</h2>
<p>Un ORM traduce operaciones del lenguaje de programación a consultas contra la base de datos. Prisma agrega además un schema declarativo, migraciones y un cliente tipado que vuelve mucho más segura la interacción con datos desde TypeScript. Esa seguridad te ayuda a detectar errores antes de runtime.</p>
<p>Ahora, usar ORM no significa dejar de entender SQL o modelado. Si no entendés relaciones, cardinalidad o costo de consultas, el ORM no te salva: solo te oculta el problema detrás de una API más linda. Prisma es una herramienta excelente siempre que la uses con fundamentos sólidos.</p>
<p>La mejor combinación es esta: modelo bien pensado, migraciones controladas y un cliente tipado que haga simple lo repetitivo sin ocultarte los conceptos clave.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un modelo Prisma con relación",
        description:
          "Completá el schema agregando la relación entre Post y User.",
        starterCode: `model User {
  id    Int    @id @default(autoincrement())
  email String @unique
  posts Post[]
}

model Post {
  id       Int    @id @default(autoincrement())
  title    String
  authorId Int
  author   User   @relation(fields: [___], references: [___])
}`,
        evaluationRubric: rubric(
          [
            "Usa authorId como campo de relación",
            "Referencia correctamente el id del modelo User",
            "Mantiene un schema Prisma válido y consistente",
          ],
          [
            "La relación ya tiene el campo authorId definido",
            "En references suele ir la clave primaria del modelo relacionado",
            "No hace falta inventar un campo extra",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una consulta Prisma mal formada",
        description:
          "Repará la consulta porque intenta buscar por id usando una estructura incorrecta en where.",
        starterCode: `const user = await prisma.user.findUnique({
  where: 7,
  include: {
    posts: true,
  },
})`,
        evaluationRubric: rubric(
          [
            "Corrige where para usar un objeto con id",
            "Mantiene el include de posts",
            "Deja una llamada findUnique compatible con Prisma Client",
          ],
          [
            "findUnique espera un objeto, no un número suelto",
            "Pensá en la forma where: { id: ... }",
            "La relación posts ya está bien pedida en include",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe operaciones CRUD con Prisma Client",
        description:
          "Implementá funciones create, read, update y delete para un modelo Post usando Prisma Client.",
        starterCode: `import { prisma } from '../lib/prisma'

async function createPost() {
  // prisma.post.create(...)
}

async function listPosts() {
  // prisma.post.findMany(...)
}

async function updatePost(id, title) {
  // prisma.post.update(...)
}

async function deletePost(id) {
  // prisma.post.delete(...)
}`,
        evaluationRubric: rubric(
          [
            "Incluye operaciones create, findMany, update y delete",
            "Usa la API correcta de Prisma Client para cada caso",
            "Mantiene argumentos coherentes con el modelo Post",
          ],
          [
            "Cada operación de Prisma recibe un objeto con data o where según corresponda",
            "Pensá qué campos mínimos necesita create",
            "update y delete necesitan identificar una fila concreta",
          ]
        ),
      },
    ],
  },
];

export async function seedDatabases(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "databases-basics",
      title: "Databases",
      order: 11,
      color: "#336791",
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
