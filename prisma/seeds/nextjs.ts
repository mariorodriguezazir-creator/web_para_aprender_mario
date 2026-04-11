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
    slug: "intro-nextjs",
    title: "Introducción a Next.js y App Router",
    order: 1,
    theory: `<h2>Next.js: React con convenciones listas para producción</h2>
<p>Next.js es un framework sobre React que resuelve routing, rendering híbrido, optimización de assets, data fetching y deployment con una arquitectura coherente. La gran diferencia es que no arrancás desde una app vacía armando todo a mano: el framework ya te da estructura para pensar páginas, layouts y rendering desde el servidor.</p>
<p>Con el App Router, la carpeta <code>app/</code> pasa a definir la navegación de la aplicación. Un archivo <code>app/page.tsx</code> representa la ruta raíz, mientras que una carpeta como <code>app/about/page.tsx</code> crea la ruta <code>/about</code>. Este modelo reemplaza gran parte del enfoque anterior basado en Pages Router y habilita layouts anidados, loading states, errores por segmento y Server Components por defecto.</p>
<pre><code>app/
  page.tsx
  about/
    page.tsx

export default function HomePage() {
  return &lt;main&gt;Hola Next.js&lt;/main&gt;;
}</code></pre>
<p>La idea fundamental es entender que Next.js no es solo React con carpetas: es una forma opinionated de construir apps web modernas con decisiones de arquitectura ya resueltas.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una página básica de Next.js",
        description:
          "Completá el contenido de la página inicial para renderizar un título y un párrafo dentro del App Router.",
        starterCode: `export default function Page() {
  return (
    <main>
      ___
    </main>
  )
}`,
        evaluationRubric: rubric(
          [
            "Completa el retorno con JSX válido dentro de main",
            "Incluye un título y un párrafo sobre Next.js",
            "Mantiene un componente de página válido para App Router",
          ],
          [
            "Pensá en qué renderiza normalmente una página raíz",
            "No necesitás lógica extra: foco en la estructura JSX básica",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una exportación de página",
        description:
          "Repará el archivo para que Next.js reconozca correctamente el componente de página del App Router.",
        starterCode: `function Page() {
  return <main>Bienvenido a Next.js</main>
}

export { Page }`,
        evaluationRubric: rubric(
          [
            "Usa un default export para el componente de página",
            "Mantiene un componente funcional válido",
            "Respeta la convención requerida por App Router",
          ],
          [
            "Next.js espera una exportación por defecto en page.tsx",
            "El problema no está en el JSX sino en cómo se exporta el componente",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea tu primera página Next.js",
        description:
          "Escribí una página Page desde cero que explique en pantalla qué es Next.js y para qué sirve el App Router.",
        starterCode: `export default function Page() {
  return (
    <main>
      <h1>Next.js Fundamentals</h1>
      <p>Estoy aprendiendo App Router y rendering moderno.</p>
    </main>
  )
}`,
        evaluationRubric: rubric(
          [
            "Crea un componente Page con export default",
            "Renderiza al menos un encabezado y un párrafo",
            "Expresa el propósito de Next.js o App Router en el contenido",
          ],
          [
            "Arrancá con export default function Page()",
            "La página debe devolver JSX válido dentro de un nodo raíz",
          ]
        ),
      },
    ],
  },
  {
    slug: "file-system-routing",
    title: "Routing basado en sistema de archivos",
    order: 2,
    theory: `<h2>Las rutas salen de la estructura del proyecto</h2>
<p>En Next.js, una ruta no se configura en un array central sino en la estructura de carpetas. Si creás <code>app/blog/page.tsx</code>, obtenés la ruta <code>/blog</code>. Si creás <code>app/blog/[slug]/page.tsx</code>, definís un segmento dinámico. Este enfoque reduce configuración manual y hace que la navegación sea fácil de ubicar visualmente en el proyecto.</p>
<p>También existen archivos especiales que agregan comportamiento al segmento: <code>layout.tsx</code>, <code>loading.tsx</code>, <code>error.tsx</code> y <code>route.ts</code>. La carpeta deja de ser solo un contenedor y pasa a expresar arquitectura. Por eso es clave pensar bien la jerarquía: cada carpeta comunica intención de navegación y composición.</p>
<pre><code>app/
  blog/
    page.tsx
    [slug]/
      page.tsx

// /blog y /blog/react-server-components</code></pre>
<p>El routing por archivos funciona porque la estructura del proyecto se convierte en una representación directa de la URL.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una ruta hija",
        description:
          "Completá la estructura para que la carpeta productos genere correctamente la ruta /productos.",
        starterCode: `app/
  productos/
    ___`,
        evaluationRubric: rubric(
          [
            "Completa con el archivo correcto para una ruta en App Router",
            "La estructura resultante representa la URL /productos",
            "Usa la convención de nombres válida de Next.js",
          ],
          [
            "Pensá qué archivo define el contenido principal de un segmento",
            "No se necesita un router manual: la carpeta ya marca la ruta",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una ruta dinámica",
        description:
          "Repará la estructura para que Next.js interprete correctamente el parámetro dinámico slug.",
        starterCode: `app/
  blog/
    slug/
      page.tsx`,
        evaluationRubric: rubric(
          [
            "Reemplaza el segmento estático por uno dinámico con corchetes",
            "Mantiene el archivo page.tsx dentro del segmento correcto",
            "La estructura representa una ruta como /blog/mi-post",
          ],
          [
            "Los parámetros dinámicos no se nombran como carpetas normales",
            "El bug está en la convención del nombre del directorio",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña rutas desde cero",
        description:
          "Escribí la estructura de carpetas mínima para tener /dashboard y /dashboard/settings dentro de app/.",
        starterCode: `app/
  dashboard/
    page.tsx
    settings/
      page.tsx`,
        evaluationRubric: rubric(
          [
            "Define correctamente la carpeta dashboard y su page.tsx",
            "Agrega un subsegmento settings con su propia página",
            "La jerarquía refleja la navegación pedida sin configuración adicional",
          ],
          [
            "Cada segmento necesita su propio page.tsx si querés renderizar contenido",
            "Pensá la URL como un espejo directo de la estructura de carpetas",
          ]
        ),
      },
    ],
  },
  {
    slug: "server-components",
    title: "React Server Components",
    order: 3,
    theory: `<h2>Componentes que se ejecutan en el servidor</h2>
<p>En el App Router, los componentes son Server Components por defecto. Eso significa que pueden ejecutar lógica del lado del servidor, consultar datos directamente y enviar al cliente una representación ya preparada sin incluir todo el costo de JavaScript interactivo en el navegador. Es un cambio fuerte en el modelo mental: no todo componente necesita correr en el cliente.</p>
<p>La ventaja es que podés acercar el rendering a la fuente de datos y reducir bundles. Pero también hay límites claros: un Server Component no puede usar <code>useState</code>, <code>useEffect</code> ni handlers de eventos del navegador. Si necesitás interacción, ese fragmento debe pasar a un Client Component. La arquitectura mejora cuando entendés qué parte pertenece a servidor y qué parte pertenece a cliente.</p>
<pre><code>async function ProductList() {
  const products = await fetch('https://example.com/api/products').then((res) =&gt; res.json())

  return (
    &lt;ul&gt;
      {products.map((product: { id: number; name: string }) =&gt; (
        &lt;li key={product.id}&gt;{product.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p>Server Components te obligan a pensar dónde se ejecuta cada pieza de tu interfaz. Y esa distinción importa MUCHÍSIMO.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un Server Component async",
        description:
          "Completá la consulta para que el componente obtenga posts y los renderice desde el servidor.",
        starterCode: `export default async function PostsPage() {
  const posts = await ___

  return (
    <ul>
      {posts.map((post: { id: number; title: string }) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}`,
        evaluationRubric: rubric(
          [
            "Completa una operación async válida para obtener datos",
            "Mantiene el componente como async Server Component",
            "Renderiza la lista usando los datos resultantes",
          ],
          [
            "Pensá en un fetch que termine en res.json()",
            "No hace falta useEffect: el componente ya corre en el servidor",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un hook inválido en servidor",
        description:
          "Repará el componente para que deje de usar un hook de cliente que no corresponde en un Server Component.",
        starterCode: `import { useState } from 'react'

export default function Page() {
  const [count, setCount] = useState(0)

  return <button onClick={() => setCount(count + 1)}>{count}</button>
}`,
        evaluationRubric: rubric(
          [
            "Elimina el uso de useState en un componente que permanece del lado del servidor",
            "Quita la interacción dependiente del navegador o mueve la lógica a cliente",
            "Mantiene un componente compatible con Server Components",
          ],
          [
            "Los Server Components no pueden usar hooks de estado ni eventos del navegador",
            "Si querés interacción, necesitás cambiar la naturaleza del componente",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye una lista en servidor",
        description:
          "Implementá un Server Component async que obtenga usuarios y renderice una lista sin usar hooks del cliente.",
        starterCode: `export default async function UsersPage() {
  const users = await fetch('https://jsonplaceholder.typicode.com/users').then((res) =>
    res.json()
  )

  return (
    <ul>
      {users.map((user: { id: number; name: string }) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  )
}`,
        evaluationRubric: rubric(
          [
            "Declara un componente async ejecutado en servidor",
            "Obtiene datos antes de renderizar la interfaz",
            "Evita hooks y eventos propios de Client Components",
          ],
          [
            "Pensá el componente como una función async que prepara datos y devuelve JSX",
            "La interacción no es necesaria para este ejercicio: foco en rendering del servidor",
          ]
        ),
      },
    ],
  },
  {
    slug: "client-components",
    title: "Client Components y use client",
    order: 4,
    theory: `<h2>Cuando la UI necesita correr en el navegador</h2>
<p>Si un componente necesita estado local, efectos, acceso al DOM o handlers de eventos, debe ejecutarse como Client Component. Para eso se agrega la directiva "use client" al comienzo del archivo. Esa línea marca un límite explícito: ese módulo y sus imports asociados pasan a formar parte del bundle del navegador.</p>
<p>La directiva no se usa por costumbre, sino por necesidad. Si la ponés en todos lados, perdés los beneficios del rendering de servidor y enviás más JavaScript al cliente. La pregunta correcta es: ¿esta pieza necesita interacción o APIs del navegador? Si la respuesta es sí, "use client". Si no, dejala como Server Component.</p>
<pre><code>"use client"

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return &lt;button onClick={() =&gt; setCount(count + 1)}&gt;{count}&lt;/button&gt;
}</code></pre>
<p>La directiva "use client" no es decoración. Es una decisión de arquitectura sobre dónde corre tu código.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un Client Component",
        description:
          "Completá la directiva necesaria para que el componente pueda usar useState y responder a eventos.",
        starterCode: `___

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return <button onClick={() => setCount(count + 1)}>{count}</button>
}`,
        evaluationRubric: rubric(
          [
            "Agrega la directiva correcta al inicio del archivo",
            "Mantiene el hook useState en un contexto válido",
            "Permite que el botón funcione como componente interactivo",
          ],
          [
            "La solución es una directiva de una sola línea",
            "Debe ir antes de imports y del resto del código",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una directiva mal ubicada",
        description:
          "Repará el archivo para que Next.js reconozca correctamente la directiva de cliente.",
        starterCode: `import { useState } from 'react'

"use client"

export default function SearchBox() {
  const [query, setQuery] = useState('')

  return <input value={query} onChange={(event) => setQuery(event.target.value)} />
}`,
        evaluationRubric: rubric(
          [
            "Mueve la directiva al inicio del archivo",
            "Mantiene el componente como Client Component válido",
            "Conserva la interacción basada en useState",
          ],
          [
            "La posición de la directiva es obligatoria",
            "No alcanza con que exista: debe estar antes de los imports",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea una búsqueda interactiva",
        description:
          "Implementá un Client Component desde cero con un input controlado que muestre el texto escrito por el usuario.",
        starterCode: `"use client"

import { useState } from 'react'

export default function SearchPreview() {
  const [query, setQuery] = useState('')

  return (
    <section>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <p>Buscando: {query}</p>
    </section>
  )
}`,
        evaluationRubric: rubric(
          [
            "Incluye la directiva use client en la primera línea",
            "Usa useState para controlar el valor del input",
            "La UI refleja en pantalla el estado escrito por el usuario",
          ],
          [
            "Pensá en un input controlado y un párrafo que dependa del estado",
            "La clave es combinar directiva, hook y evento onChange",
          ]
        ),
      },
    ],
  },
  {
    slug: "layouts-templates",
    title: "Layouts y Templates en Next.js",
    order: 5,
    theory: `<h2>Compartir estructura sin duplicar pantallas</h2>
<p>Un archivo <code>layout.tsx</code> envuelve todas las páginas hijas de un segmento y preserva su estado entre navegaciones. Es ideal para barras laterales, navegación principal o marcos compartidos. Un <code>template.tsx</code>, en cambio, también envuelve, pero se vuelve a montar en cada navegación. Ese detalle cambia el comportamiento y es útil cuando querés reiniciar estado o efectos por transición.</p>
<p>La diferencia no es académica. Si tu sidebar debe persistir mientras cambiás entre páginas internas, layout. Si necesitás reiniciar una animación o forzar un nuevo ciclo de vida en cada navegación, template. Next.js te da ambas herramientas porque layout compartido y remount intencional son necesidades distintas.</p>
<pre><code>export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    &lt;section&gt;
      &lt;aside&gt;Menú&lt;/aside&gt;
      &lt;div&gt;{children}&lt;/div&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>La arquitectura del App Router mejora cuando distinguís qué estructura debe persistir y cuál debe reiniciarse.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un layout compartido",
        description:
          "Completá el layout para renderizar el contenido hijo dentro de la estructura compartida.",
        starterCode: `export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <aside>Menú</aside>
      <main>___</main>
    </section>
  )
}`,
        evaluationRubric: rubric(
          [
            "Renderiza children dentro del layout",
            "Mantiene la firma correcta del componente layout",
            "Preserva una estructura compartida para las páginas hijas",
          ],
          [
            "Pensá qué prop representa el contenido anidado",
            "El layout no inventa la página: la envuelve",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un layout sin children",
        description:
          "Repará el componente para que reciba y renderice la prop que Next.js entrega a un layout.",
        starterCode: `export default function ShopLayout() {
  return (
    <section>
      <h1>Tienda</h1>
      <main>{content}</main>
    </section>
  )
}`,
        evaluationRubric: rubric(
          [
            "Agrega la prop children con tipado correcto",
            "Reemplaza la referencia inexistente por children",
            "Mantiene una estructura válida de layout en App Router",
          ],
          [
            "Next.js no pasa una variable llamada content por defecto",
            "La convención del layout depende de una prop específica",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Diseña una estructura con template",
        description:
          "Escribí un ejemplo mínimo de template o layout que envuelva children y separe encabezado del contenido principal.",
        starterCode: `export default function MarketingTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header>Landing</header>
      <main>{children}</main>
    </div>
  )
}`,
        evaluationRubric: rubric(
          [
            "Crea un componente contenedor válido para App Router",
            "Recibe children y los renderiza dentro de la estructura",
            "Separa claramente la zona compartida del contenido dinámico",
          ],
          [
            "El foco no está en estilos sino en la composición del árbol",
            "Podés usar layout o template, pero la estructura debe ser válida",
          ]
        ),
      },
    ],
  },
  {
    slug: "loading-error-ui",
    title: "Loading UI y manejo de errores",
    order: 6,
    theory: `<h2>Estados de espera y fallos por segmento</h2>
<p>Next.js permite definir archivos especiales como <code>loading.tsx</code> y <code>error.tsx</code> dentro de un segmento. <code>loading.tsx</code> muestra una interfaz temporal mientras una parte de la ruta espera datos o rendering. <code>error.tsx</code> captura errores de ese segmento y ofrece una salida controlada para que la app no colapse entera.</p>
<p>Esto mejora muchísimo la experiencia del usuario porque el feedback aparece en el lugar correcto. En vez de una pantalla vacía o una explosión global, cada segmento comunica si está cargando o si algo salió mal. Además, el componente de error recibe acceso a un <code>reset()</code> para reintentar. Es una arquitectura más granular y más humana para manejar incertidumbre.</p>
<pre><code>// app/dashboard/loading.tsx
export default function Loading() {
  return &lt;p&gt;Cargando dashboard...&lt;/p&gt;
}

// app/dashboard/error.tsx
"use client"

export default function Error({ reset }: { reset: () =&gt; void }) {
  return &lt;button onClick={reset}&gt;Reintentar&lt;/button&gt;
}</code></pre>
<p>No alcanza con que la app funcione cuando todo sale bien. También tiene que comunicar espera y error con claridad.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una interfaz de loading",
        description:
          "Completá el componente para mostrar un mensaje claro de carga en el segmento actual.",
        starterCode: `export default function Loading() {
  return <p>___</p>
}`,
        evaluationRubric: rubric(
          [
            "Renderiza un mensaje de carga entendible para el usuario",
            "Mantiene un componente Loading válido para App Router",
            "La solución no revela lógica innecesaria ni complejidad extra",
          ],
          [
            "Pensá en feedback explícito mientras la interfaz espera datos",
            "Un texto simple ya cumple el objetivo del archivo loading.tsx",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un error boundary de segmento",
        description:
          "Repará el componente para que use correctamente la directiva de cliente y la función reset provista por Next.js.",
        starterCode: `export default function Error({ retry }: { retry: () => void }) {
  return <button onClick={retry}>Reintentar</button>
}`,
        evaluationRubric: rubric(
          [
            "Agrega la directiva use client si el componente usa eventos",
            "Usa la prop reset en lugar de una prop inexistente",
            "Mantiene un error boundary compatible con App Router",
          ],
          [
            "error.tsx con eventos necesita ejecutarse en cliente",
            "Next.js provee una función concreta para reintentar el segmento",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea loading y error UI desde cero",
        description:
          "Implementá ejemplos mínimos de Loading y Error para un segmento que informe carga y permita reintentar ante un fallo.",
        starterCode: `"use client"

export function ErrorState({ reset }: { reset: () => void }) {
  return <button onClick={reset}>Reintentar carga</button>
}

export function LoadingState() {
  return <p>Cargando contenido...</p>
}`,
        evaluationRubric: rubric(
          [
            "Representa claramente un estado de carga y uno de error",
            "Usa reset como acción de recuperación en el error",
            "Mantiene componentes simples y alineados con el patrón de Next.js",
          ],
          [
            "Uno comunica espera; el otro ofrece recuperación",
            "Si hay onClick, necesitás contexto de cliente para ese componente",
          ]
        ),
      },
    ],
  },
  {
    slug: "data-fetching",
    title: "Data Fetching en Server Components",
    order: 7,
    theory: `<h2>Traer datos donde más sentido tiene</h2>
<p>En el App Router, traer datos dentro de un Server Component suele ser la opción natural. Podés hacer <code>await fetch()</code> directamente en el componente sin pasar por <code>useEffect</code> para casos que solo necesitan renderizar información inicial. Eso simplifica mucho el flujo porque el HTML llega ya preparado con los datos resueltos.</p>
<p>Además, Next.js agrega capacidades sobre <code>fetch</code> como caching y revalidación. No es solo una llamada HTTP común: es parte de la estrategia de rendering. Si entendés esto, dejás de pensar en data fetching como algo exclusivamente del cliente y empezás a ubicarlo según responsabilidad, performance y necesidad de interacción.</p>
<pre><code>export default async function ProductsPage() {
  const products = await fetch('https://example.com/api/products', {
    next: { revalidate: 60 },
  }).then((res) =&gt; res.json())

  return &lt;pre&gt;{JSON.stringify(products, null, 2)}&lt;/pre&gt;
}</code></pre>
<p>Data fetching en Server Components es más simple cuando entendés que el servidor puede preparar la UI antes de enviarla.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un fetch con revalidación",
        description:
          "Completá las opciones del fetch para revalidar datos cada 60 segundos desde un Server Component.",
        starterCode: `export default async function Page() {
  const data = await fetch('https://example.com/api/stats', {
    next: { ___: 60 },
  }).then((res) => res.json())

  return <pre>{JSON.stringify(data, null, 2)}</pre>
}`,
        evaluationRubric: rubric(
          [
            "Usa la opción correcta de Next.js para revalidación",
            "Mantiene un fetch válido dentro de un Server Component",
            "El componente sigue resolviendo datos antes del render",
          ],
          [
            "Next.js extiende fetch con una clave específica para esta estrategia",
            "La solución va dentro del objeto next",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un fetch del lado equivocado",
        description:
          "Repará el componente para evitar un useEffect innecesario cuando la data puede resolverse directamente en el servidor.",
        starterCode: `"use client"

import { useEffect, useState } from 'react'

export default function Page() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then(setPosts)
  }, [])

  return <p>{posts.length}</p>
}`,
        evaluationRubric: rubric(
          [
            "Elimina el uso innecesario de cliente para data inicial",
            "Convierte el componente a async Server Component o equivalente",
            "Mantiene el render de la cantidad de posts usando datos resueltos correctamente",
          ],
          [
            "Para datos iniciales sin interacción, no necesitás useEffect",
            "Pensá cómo quedaría el componente si pudiera usar await directamente",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa data fetching desde cero",
        description:
          "Escribí un Server Component que obtenga artículos y muestre sus títulos usando fetch y await en el cuerpo del componente.",
        starterCode: `export default async function ArticlesPage() {
  const articles = await fetch('https://jsonplaceholder.typicode.com/posts').then((res) =>
    res.json()
  )

  return (
    <ul>
      {articles.slice(0, 5).map((article: { id: number; title: string }) => (
        <li key={article.id}>{article.title}</li>
      ))}
    </ul>
  )
}`,
        evaluationRubric: rubric(
          [
            "Declara un componente async para resolver datos en servidor",
            "Usa fetch y renderiza una lista a partir de la respuesta",
            "Evita hooks de cliente para datos iniciales del ejemplo",
          ],
          [
            "Primero resolvé la data y después mapeala en JSX",
            "Pensá en la ventaja de llegar al render con los datos listos",
          ]
        ),
      },
    ],
  },
  {
    slug: "server-actions",
    title: "Server Actions y mutaciones de datos",
    order: 8,
    theory: `<h2>Mutar datos sin crear una API manual para todo</h2>
<p>Las Server Actions permiten ejecutar lógica del servidor directamente desde formularios o llamadas controladas del App Router. En vez de crear una API interna para cada mutación sencilla, podés definir una función con la directiva <code>'use server'</code> y conectarla con un formulario. Esto acerca la intención de mutar datos al lugar donde se dispara la acción, sin perder el límite servidor-cliente.</p>
<p>La clave conceptual es que una acción del servidor sigue siendo código del servidor. Puede acceder a base de datos, secretos o lógica sensible sin exponerla al navegador. El formulario del cliente envía la intención; la mutación se ejecuta donde corresponde. Eso sí: hay que diseñar bien validaciones, errores y qué parte interactiva queda del lado cliente.</p>
<pre><code>async function createPost(formData: FormData) {
  'use server'

  const title = formData.get('title')
  console.log('Crear post:', title)
}

export default function Page() {
  return (
    &lt;form action={createPost}&gt;
      &lt;input name='title' /&gt;
      &lt;button type='submit'&gt;Guardar&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>Las Server Actions son poderosas porque dejan que la mutación viva cerca de la UI, pero ejecutándose en el lugar correcto.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una Server Action",
        description:
          "Completá la directiva necesaria dentro de la función para que Next.js la trate como Server Action.",
        starterCode: `async function saveMessage(formData: FormData) {
  ___

  const message = formData.get('message')
  console.log(message)
}`,
        evaluationRubric: rubric(
          [
            "Agrega la directiva correcta dentro de la función",
            "Mantiene la función como mutación del servidor",
            "La acción sigue pudiendo recibir FormData",
          ],
          [
            "No es la misma directiva que convierte un componente en cliente",
            "La línea va dentro de la función async",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el uso de action en un formulario",
        description:
          "Repará el formulario para conectar correctamente la Server Action en lugar de ejecutar la función durante el render.",
        starterCode: `async function createUser(formData: FormData) {
  'use server'
  console.log(formData.get('name'))
}

export default function Page() {
  return (
    <form action={createUser()}>
      <input name="name" />
      <button type="submit">Crear</button>
    </form>
  )
}`,
        evaluationRubric: rubric(
          [
            "Pasa la función a action sin invocarla durante el render",
            "Mantiene el formulario conectado a la Server Action",
            "Evita ejecutar la mutación antes del submit real",
          ],
          [
            "El atributo action necesita una referencia, no el resultado de la llamada",
            "El error se parece mucho a pasar mal un handler en React",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea una mutación con Server Action",
        description:
          "Implementá una Server Action que reciba un formulario de contacto y registre nombre y mensaje desde un form del App Router.",
        starterCode: `async function submitContact(formData: FormData) {
  'use server'

  const name = formData.get('name')
  const message = formData.get('message')

  console.log({ name, message })
}

export default function ContactPage() {
  return (
    <form action={submitContact}>
      <input name="name" />
      <textarea name="message" />
      <button type="submit">Enviar</button>
    </form>
  )
}`,
        evaluationRubric: rubric(
          [
            "Define una Server Action con use server",
            "Conecta la acción a un formulario mediante action",
            "Lee datos del FormData para representar la mutación solicitada",
          ],
          [
            "Pensá en la acción como lógica del servidor disparada por el submit",
            "No hace falta una API route para este ejemplo simple",
          ]
        ),
      },
    ],
  },
  {
    slug: "metadata-seo",
    title: "Metadata API y optimización SEO",
    order: 9,
    theory: `<h2>SEO como parte del contrato de cada página</h2>
<p>Next.js permite definir metadata por ruta usando exports estáticos o funciones dinámicas como <code>generateMetadata</code>. Con eso configurás título, descripción, Open Graph, robots y más sin tocar manualmente el <code>head</code> como se hacía antes en muchas apps React. La metadata deja de ser un parche y pasa a formar parte formal de la página.</p>
<p>Esto es importante porque SEO no es solo "poner un title". También implica describir bien el contenido, mejorar previews compartidas y darle contexto correcto a buscadores y redes sociales. Si una página existe, su metadata debería expresar intención con la misma seriedad que su contenido visible.</p>
<pre><code>import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Curso de Next.js',
  description: 'Aprendé App Router, Server Components y deployment',
}</code></pre>
<p>Una buena metadata hace visible el valor de tu página antes incluso de que el usuario entre.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa metadata básica",
        description:
          "Completá la configuración estática para agregar una descripción SEO válida a la página.",
        starterCode: `import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog de Next.js',
  ___
}`,
        evaluationRubric: rubric(
          [
            "Agrega una propiedad description válida dentro de metadata",
            "Mantiene el objeto tipado con Metadata de Next.js",
            "La metadata comunica claramente el contenido de la página",
          ],
          [
            "Pensá en la segunda pieza SEO más importante después del título",
            "La solución debe ser sintácticamente válida y semánticamente útil",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una metadata mal exportada",
        description:
          "Repará el archivo para que Next.js reconozca correctamente la Metadata API y sus claves principales.",
        starterCode: `export const meta = {
  pageTitle: 'Perfil de usuario',
  description: 'Detalle del perfil'
}`,
        evaluationRubric: rubric(
          [
            "Renombra la exportación a metadata",
            "Usa la clave title en lugar de pageTitle",
            "Mantiene un objeto compatible con la Metadata API de Next.js",
          ],
          [
            "Next.js busca un nombre de export específico",
            "La clave del título también debe coincidir con la API real",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe metadata desde cero",
        description:
          "Implementá una exportación metadata con title, description y openGraph para una landing sobre aprendizaje de Next.js.",
        starterCode: `import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aprendé Next.js',
  description: 'Curso introductorio sobre App Router, SEO y rendering híbrido',
  openGraph: {
    title: 'Aprendé Next.js',
    description: 'Curso introductorio sobre App Router, SEO y rendering híbrido',
  },
}`,
        evaluationRubric: rubric(
          [
            "Define metadata con title y description válidos",
            "Agrega configuración openGraph coherente con el contenido",
            "Refuerza buenas prácticas SEO y de compartido social",
          ],
          [
            "Pensá en cómo se verá la página en buscadores y al compartir un link",
            "El objeto metadata puede anidar configuraciones como openGraph",
          ]
        ),
      },
    ],
  },
  {
    slug: "image-optimization",
    title: "Optimización de imágenes con next/image",
    order: 10,
    theory: `<h2>Imágenes optimizadas como responsabilidad del framework</h2>
<p>El componente <code>next/image</code> optimiza imágenes automáticamente con lazy loading, tamaños apropiados y formatos eficientes cuando es posible. En lugar de usar un <code>img</code> genérico y resolver todo a mano, Next.js integra performance en el componente mismo. Eso mejora Core Web Vitals y reduce trabajo manual.</p>
<p>Pero optimizar no es solo cambiar una etiqueta por otra. También implica declarar <code>width</code>, <code>height</code> y <code>alt</code> con intención. Esos datos ayudan a evitar layout shift y mejoran accesibilidad. Una imagen en producción no es decoración suelta: afecta rendimiento, semántica y experiencia.</p>
<pre><code>import Image from 'next/image'

export default function HeroImage() {
  return (
    &lt;Image
      src='/hero.png'
      alt='Portada del curso'
      width={1200}
      height={630}
    /&gt;
  )
}</code></pre>
<p>Cuando usás next/image correctamente, el framework trabaja por vos para servir imágenes más sanas y más rápidas.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una imagen optimizada",
        description:
          "Completá las props obligatorias para renderizar una imagen optimizada y accesible con next/image.",
        starterCode: `import Image from 'next/image'

export default function Avatar() {
  return <Image src="/avatar.png" ___ />
}`,
        evaluationRubric: rubric(
          [
            "Agrega alt, width y height o el set equivalente necesario",
            "Mantiene el uso del componente Image de Next.js",
            "La solución favorece accesibilidad y estabilidad visual",
          ],
          [
            "next/image necesita más información que un img básico",
            "Pensá en texto alternativo y dimensiones explícitas",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una imagen mal importada",
        description:
          "Repará el componente para usar el import correcto y las props necesarias del optimizador de imágenes.",
        starterCode: `import { Image } from 'next/image'

export default function Cover() {
  return <Image src="/cover.jpg" alt="Portada" />
}`,
        evaluationRubric: rubric(
          [
            "Corrige el import para usar el default export de next/image",
            "Agrega las dimensiones requeridas o el patrón válido equivalente",
            "Mantiene el componente alineado con buenas prácticas de optimización",
          ],
          [
            "next/image no exporta Image como named export en este caso",
            "Además del import, revisá qué props faltan para que funcione bien",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea una galería optimizada desde cero",
        description:
          "Implementá un componente con next/image que muestre una imagen de curso con alt descriptivo y dimensiones explícitas.",
        starterCode: `import Image from 'next/image'

export default function CourseImage() {
  return (
    <Image
      src="/nextjs-course.png"
      alt="Vista previa del curso de Next.js"
      width={800}
      height={450}
    />
  )
}`,
        evaluationRubric: rubric(
          [
            "Usa el componente Image de Next.js",
            "Declara un alt descriptivo y dimensiones explícitas",
            "Construye un ejemplo que refleje optimización real de imágenes",
          ],
          [
            "No vuelvas a img si el objetivo es practicar optimización nativa de Next.js",
            "El alt debe describir la imagen, no repetir un nombre de archivo",
          ]
        ),
      },
    ],
  },
  {
    slug: "api-routes",
    title: "API Routes con Route Handlers",
    order: 11,
    theory: `<h2>Endpoints definidos dentro del App Router</h2>
<p>En el App Router, las API routes se implementan con archivos <code>route.ts</code>. En vez de exportar un handler único con switch, definís funciones como <code>GET</code>, <code>POST</code>, <code>PUT</code> o <code>DELETE</code>. Cada una recibe una request y devuelve una response. Esto integra la capa HTTP dentro de la misma estructura de segmentos del framework.</p>
<p>La ventaja es que podés convivir con páginas y endpoints bajo la misma convención de carpetas. Por ejemplo, <code>app/api/users/route.ts</code> puede exponer usuarios, mientras otras rutas renderizan UI. Además, la API moderna usa objetos web estándar como <code>Request</code> y <code>Response</code>, o helpers como <code>NextResponse</code>.</p>
<pre><code>import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ ok: true })
}

export async function POST(request: Request) {
  const body = await request.json()
  return NextResponse.json({ received: body }, { status: 201 })
}</code></pre>
<p>Los Route Handlers convierten al App Router en una arquitectura donde UI y endpoints comparten el mismo mapa conceptual.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un handler GET",
        description:
          "Completá la respuesta JSON para que el endpoint devuelva un estado de salud simple.",
        starterCode: `import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.___
}`,
        evaluationRubric: rubric(
          [
            "Usa el helper correcto para devolver JSON",
            "Mantiene un Route Handler GET válido",
            "La respuesta representa un payload simple y coherente",
          ],
          [
            "NextResponse tiene un helper específico para este caso",
            "No hace falta construir manualmente una Response básica",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un POST handler",
        description:
          "Repará el endpoint para leer correctamente el cuerpo de la request y responder con el status adecuado.",
        starterCode: `import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = request.json()

  return NextResponse.json({ body }, { code: 201 })
}`,
        evaluationRubric: rubric(
          [
            "Agrega await al parseo de request.json()",
            "Usa la opción status en lugar de una clave inexistente",
            "Mantiene el Route Handler compatible con la API real de Next.js",
          ],
          [
            "request.json() devuelve una promesa",
            "La configuración del código HTTP usa una clave conocida del estándar",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea endpoints desde cero",
        description:
          "Implementá un route.ts con un GET que devuelva cursos y un POST que reciba un nuevo curso desde la request.",
        starterCode: `import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json([{ id: 1, name: 'Next.js Fundamentals' }])
}

export async function POST(request: Request) {
  const course = await request.json()

  return NextResponse.json({ created: course }, { status: 201 })
}`,
        evaluationRubric: rubric(
          [
            "Define al menos un handler GET y un handler POST válidos",
            "Lee y devuelve datos usando Request y NextResponse",
            "Refleja el patrón moderno de Route Handlers del App Router",
          ],
          [
            "Pensá cada verbo HTTP como una función exportada distinta",
            "GET responde datos; POST recibe y confirma una creación",
          ]
        ),
      },
    ],
  },
  {
    slug: "deployment-vercel",
    title: "Deploy en Vercel y variables de entorno",
    order: 12,
    theory: `<h2>Producción no es apretar un botón sin entender nada</h2>
<p>Vercel es la plataforma más integrada con Next.js y simplifica muchísimo el deployment. Detecta el proyecto, compila, despliega previews por rama y maneja variables de entorno por ambiente. Pero ojo: desplegar bien no es solo subir código. También implica entender qué secretos viven en servidor, cuáles variables se exponen al cliente y cómo cambia el comportamiento entre desarrollo, preview y producción.</p>
<p>En Next.js, las variables con prefijo <code>NEXT_PUBLIC_</code> pueden llegar al navegador. Las demás deben usarse solo en servidor. Esa diferencia es CRÍTICA. Si filtrás una clave sensible al cliente por no entender el contrato, rompés seguridad. Deployment y configuración son parte de la arquitectura, no un detalle de última hora.</p>
<pre><code>// .env.local
DATABASE_URL='postgres://local'
NEXT_PUBLIC_APP_NAME='DevLearn'

export default function Page() {
  return &lt;h1&gt;{process.env.NEXT_PUBLIC_APP_NAME}&lt;/h1&gt;
}</code></pre>
<p>Desplegar bien significa entender qué se construye, dónde corre y qué configuración pertenece a cada ambiente.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa una variable pública",
        description:
          "Completá el acceso a la variable de entorno pública para mostrar el nombre de la aplicación en la UI.",
        starterCode: `export default function Page() {
  return <h1>{process.env.___}</h1>
}`,
        evaluationRubric: rubric(
          [
            "Usa una variable con prefijo NEXT_PUBLIC_ para el cliente",
            "Mantiene un acceso válido a process.env en el ejemplo",
            "Refuerza la diferencia entre variables públicas y privadas",
          ],
          [
            "Si el valor se muestra en la UI, no puede ser una variable secreta del servidor",
            "El prefijo correcto comunica que la variable puede exponerse al navegador",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una variable sensible expuesta",
        description:
          "Repará el ejemplo para evitar mostrar en un componente cliente una variable que debería quedar solo del lado del servidor.",
        starterCode: `"use client"

export default function ConfigPanel() {
  return <p>{process.env.DATABASE_URL}</p>
}`,
        evaluationRubric: rubric(
          [
            "Evita exponer DATABASE_URL en un componente del cliente",
            "Reemplaza el uso por una variable pública o elimina la exposición sensible",
            "Mantiene el ejemplo alineado con buenas prácticas de seguridad en Next.js",
          ],
          [
            "No toda variable de entorno puede ir al navegador",
            "El nombre DATABASE_URL ya da una pista fuerte de que no debería exponerse",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Prepara una app para producción",
        description:
          "Implementá un ejemplo simple de página preparada para Vercel que use una variable pública y muestre un mensaje de entorno listo para deploy.",
        starterCode: `export default function DeploymentPage() {
  return (
    <main>
      <h1>{process.env.NEXT_PUBLIC_APP_NAME}</h1>
      <p>Aplicación lista para desplegar en Vercel con configuración separada por ambiente.</p>
    </main>
  )
}`,
        evaluationRubric: rubric(
          [
            "Usa una variable de entorno pública válida para el cliente",
            "Comunica una idea correcta de readiness para deployment",
            "Refuerza la separación entre configuración pública y secreta",
          ],
          [
            "Pensá en una página mínima que podría funcionar igual en preview y producción",
            "La clave es usar configuración segura y comprensible",
          ]
        ),
      },
    ],
  },
];

export async function seedNextjs(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "nextjs-fundamentals",
      title: "Next.js Fundamentals",
      order: 9,
      color: "#000000",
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
