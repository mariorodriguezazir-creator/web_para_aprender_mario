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
    slug: "que-es-la-terminal",
    title: "Qué es la terminal y por qué usarla",
    order: 1,
    theory:
      "<h2>Qué es una terminal y por qué sigue siendo clave</h2><p>La terminal es una interfaz de línea de comandos, también conocida como CLI. En vez de hacer clic sobre botones o carpetas como en una GUI, escribís instrucciones de texto que el sistema operativo interpreta y ejecuta. El shell es el programa que interpreta esos comandos, por eso muchas veces se habla de terminal y shell casi como sinónimos.</p><p>Los desarrolladores la usan porque es rápida, automatizable, reproducible y muy poderosa. Con pocos comandos podés navegar carpetas, crear proyectos, instalar dependencias, usar Git y administrar servidores. Una GUI puede ser cómoda para explorar visualmente; la CLI te da velocidad y control.</p><p>También vas a escuchar bash, zsh, cmd y PowerShell. Bash y zsh son shells comunes en Linux y macOS; cmd y PowerShell son herramientas habituales en Windows. Distintas herramientas, mismo paradigma: trabajar escribiendo comandos.</p><pre><code>GUI: clics y ventanas\nCLI: comandos como pwd, ls y cd\n\nShells comunes:\n- bash\n- zsh\n- cmd\n- PowerShell</code></pre><p>La terminal no es una pantalla negra misteriosa. Es una herramienta profesional de control total.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá el comando para imprimir el directorio actual.",
        starterCode: "___",
        evaluationRubric: rubric(
          ["Escribe pwd", "La respuesta imprime el directorio actual"],
          ["Pensá en print working directory", "Es un comando corto"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El comando está mal escrito. Corregilo para mostrar el directorio actual.",
        starterCode: "print working dir",
        evaluationRubric: rubric(
          ["Reemplaza el texto incorrecto por pwd", "Usa sintaxis real de terminal"],
          ["No se escribe en lenguaje natural", "Usá el comando estándar"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para mostrar tu nombre de usuario en la terminal.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Escribe un comando válido", "La respuesta muestra el usuario actual"],
          ["En Unix suele usarse whoami", "Pensá en identificar al usuario actual"]
        ),
      },
    ],
  },
  {
    slug: "navegacion-sistema-archivos",
    title: "Navegar el sistema de archivos",
    order: 2,
    theory:
      "<h2>Cómo moverte por carpetas sin perderte</h2><p>La navegación es la base de todo trabajo en terminal. Los tres comandos esenciales son <code>pwd</code>, <code>ls</code> y <code>cd</code>. <code>pwd</code> te dice dónde estás, <code>ls</code> lista archivos y carpetas, y <code>cd</code> cambia de directorio.</p><p>También tenés que entender rutas absolutas y relativas. Una ruta absoluta arranca desde la raíz del sistema; una relativa parte desde la carpeta actual. El símbolo <code>~</code> representa tu directorio personal y <code>..</code> la carpeta padre. Estas notaciones aparecen TODO el tiempo.</p><pre><code>pwd\nls\nls -la\ncd proyectos\ncd ..\ncd ~</code></pre><p>La clave conceptual es simple: la terminal siempre opera desde un contexto actual. Si no sabés dónde estás, hacés lío seguro.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá el comando para listar archivos incluyendo ocultos con formato detallado.",
        starterCode: "ls ___",
        evaluationRubric: rubric(
          ["Agrega -la", "El comando final equivale a ls -la"],
          ["Necesitás ver archivos ocultos", "La respuesta combina dos flags"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El comando tiene un problema de sintaxis. Corregilo para subir un nivel y entrar a home.",
        starterCode: "cd.. /home",
        evaluationRubric: rubric(
          ["Separa correctamente cd de la ruta", "Usa ../home como ruta válida"],
          ["Entre cd y la ruta va un espacio", ".. representa el directorio padre"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para ir a tu directorio personal.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa un comando válido para volver al home", "La respuesta refleja navegación básica"],
          ["Podés usar cd ~ o simplemente cd", "Home es tu carpeta personal"]
        ),
      },
    ],
  },
  {
    slug: "archivos-y-directorios",
    title: "Crear, mover, copiar, eliminar",
    order: 3,
    theory:
      "<h2>Operaciones básicas sobre archivos y carpetas</h2><p>En terminal, crear y reorganizar archivos es parte del trabajo diario. <code>mkdir</code> crea directorios, <code>touch</code> crea archivos vacíos, <code>cp</code> copia, <code>mv</code> mueve o renombra y <code>rm</code> elimina. Ojo con <code>rm -rf</code>: es poder bruto. Si no entendés qué estás borrando, podés destruir una carpeta completa sin vuelta atrás.</p><p>También conviene mantener nombres claros y consistentes como <code>mi-proyecto</code> o <code>index.html</code>. Una buena base de terminal no es memorizar verbos sueltos: es entender qué operación modifica el sistema de archivos.</p><pre><code>mkdir mi-proyecto\ntouch index.html\ncp archivo.txt backup/\nmv viejo.txt nuevo.txt\nrm archivo-viejo.txt</code></pre><p>Velocidad sin criterio es peligro. Velocidad con criterio es productividad profesional.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá el comando para crear un directorio llamado mi-proyecto.",
        starterCode: "___ mi-proyecto",
        evaluationRubric: rubric(
          ["Completa con mkdir", "El comando final crea un directorio"],
          ["No crea archivos, crea carpetas", "Empieza con m"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El comando usa una palabra que no existe en la shell. Corregilo para copiar el archivo.",
        starterCode: "copy archivo.txt backup/",
        evaluationRubric: rubric(
          ["Reemplaza copy por cp", "Mantiene origen y destino correctos"],
          ["En Unix-like shells se usa cp", "Pensá en copy abreviado"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para crear un archivo llamado index.html.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa un comando válido", "El archivo se llama index.html"],
          ["El comando clásico es touch", "No hace falta contenido todavía"]
        ),
      },
    ],
  },
  {
    slug: "lectura-y-busqueda",
    title: "Leer archivos y buscar contenido",
    order: 4,
    theory:
      "<h2>Cómo inspeccionar archivos y encontrar información rápido</h2><p>Una cosa es moverte por carpetas; otra es leer y buscar contenido de forma eficiente. <code>cat</code> muestra un archivo completo, <code>less</code> permite navegarlo por páginas, <code>head</code> muestra las primeras líneas y <code>tail</code> las últimas.</p><p>Para buscar texto existe <code>grep</code>. Para buscar archivos por nombre existe <code>find</code>. Y con el operador pipe <code>|</code>, la salida de un comando pasa como entrada al siguiente. Ahí la terminal se vuelve realmente poderosa.</p><pre><code>cat README.md\nless server.log\nhead -n 5 datos.txt\ntail -n 10 server.log\ngrep \"error\" log.txt\nfind . -name \"*.js\"</code></pre><p>Muchas veces la diferencia entre alguien principiante y alguien sólido está en combinar bien los básicos.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá el nombre del archivo para buscar la palabra error con grep.",
        starterCode: "grep \"error\" ___",
        evaluationRubric: rubric(
          ["Completa con log.txt", "El comando final es grep \"error\" log.txt"],
          ["Falta el archivo donde buscar", "El nombre pedido es log.txt"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "Falta un guion en la opción de find. Corregilo para buscar archivos .js.",
        starterCode: "find . name \"*.js\"",
        evaluationRubric: rubric(
          ["Agrega la opción -name", "Mantiene el punto como directorio inicial"],
          ["Las flags de find llevan guion", "Buscá por nombre con -name"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para mostrar las últimas 10 líneas de server.log.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa tail", "La respuesta apunta a server.log"],
          ["Pensá en el final del archivo", "Podés indicar 10 líneas explícitamente"]
        ),
      },
    ],
  },
  {
    slug: "permisos-y-procesos",
    title: "Permisos y procesos",
    order: 5,
    theory:
      "<h2>Controlar permisos y procesos en ejecución</h2><p>En sistemas tipo Unix, cada archivo tiene permisos para lectura, escritura y ejecución. Cuando hacés <code>ls -l</code>, ves algo como <code>-rwxr-xr-x</code>. Esa notación indica qué puede hacer el dueño, el grupo y otros usuarios. Con <code>chmod</code> podés cambiar esos permisos, por ejemplo con <code>chmod +x script.sh</code>.</p><p>También necesitás entender procesos. Con <code>ps</code> podés listarlos y con <code>kill</code> enviar señales. <code>SIGTERM</code> intenta cerrar un proceso de forma ordenada; <code>SIGKILL</code> lo mata de inmediato. No son lo mismo.</p><pre><code>ls -l\nchmod +x script.sh\nps aux\nkill -SIGTERM 1234\nnpm run dev &amp;</code></pre><p>No todo se resuelve a martillazos. Primero entendé permisos y señales; después actuás.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá el permiso necesario para volver ejecutable el script.",
        starterCode: "chmod ___ script.sh",
        evaluationRubric: rubric(
          ["Completa con +x", "El comando final vuelve ejecutable a script.sh"],
          ["La x representa ejecución", "No necesitás un número en este caso"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El objetivo es detener el proceso de forma elegante, no forzarlo. Corregí la señal usada.",
        starterCode: "kill -SIGKILL 1234",
        evaluationRubric: rubric(
          ["Reemplaza SIGKILL por SIGTERM", "Mantiene el PID indicado"],
          ["Primero intentá terminar con gracia", "SIGTERM es menos agresiva"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para listar todos los procesos en ejecución.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa un comando válido", "La respuesta representa un listado amplio del sistema"],
          ["En Unix es común ps aux", "Pensá en process status"]
        ),
      },
    ],
  },
  {
    slug: "variables-de-entorno",
    title: "Variables de entorno y .env",
    order: 6,
    theory:
      "<h2>Configurar el entorno sin hardcodear todo</h2><p>Las variables de entorno permiten guardar configuración fuera del código. En vez de escribir valores sensibles o dependientes del entorno directamente en tu app, los definís como claves del sistema. Ejemplos comunes son <code>NODE_ENV</code>, <code>DATABASE_URL</code> o <code>PATH</code>. En shells tipo Unix se suelen crear con <code>export</code> y leer con <code>echo $NOMBRE</code>.</p><p>En Node.js también aparecen los archivos <code>.env</code>, donde escribís pares clave-valor como <code>DATABASE_URL=postgres://localhost</code>. Después esos valores se leen desde <code>process.env</code>. OJO: nunca deberías commitear archivos <code>.env</code> con secretos reales.</p><pre><code>export NODE_ENV=production\necho $PATH\nDATABASE_URL=postgres://localhost\nconsole.log(process.env.NODE_ENV)</code></pre><p>La separación es clara: el código define comportamiento, el entorno define configuración.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá el nombre de la variable para establecer el entorno de producción.",
        starterCode: "export ___=production",
        evaluationRubric: rubric(
          ["Completa con NODE_ENV", "El comando final establece NODE_ENV=production"],
          ["Es la variable típica de Node.js", "Empieza con NODE"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige la sintaxis",
        description: "La variable en el archivo .env está mal escrita. Corregila respetando la sintaxis correcta.",
        starterCode: "DATABASE URL=postgres://localhost",
        evaluationRubric: rubric(
          ["Usa guion bajo en lugar de espacio", "La clave queda como DATABASE_URL"],
          ["En .env no puede haber espacios en la clave", "Usá mayúsculas con underscore"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para imprimir el valor de la variable PATH.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa echo", "Hace referencia a PATH con la sintaxis del shell"],
          ["En Unix las variables se leen con $", "PATH controla dónde busca ejecutables"]
        ),
      },
    ],
  },
  {
    slug: "package-managers-node-terminal",
    title: "npm y Node.js desde la terminal",
    order: 7,
    theory:
      "<h2>Trabajar con Node y npm desde la terminal</h2><p>Cuando desarrollás con JavaScript moderno, la terminal se vuelve el centro de operaciones. <code>node</code> ejecuta JavaScript fuera del navegador. <code>npm</code> administra paquetes y scripts del proyecto. Con <code>npm init</code> creás un <code>package.json</code>, que funciona como manifiesto de la aplicación.</p><p>Después usás <code>npm install</code> para agregar dependencias, <code>npm run</code> para ejecutar scripts y <code>npx</code> para correr binarios de paquetes sin instalarlos globalmente. También necesitás entender qué es <code>node_modules</code>: la carpeta que contiene las dependencias instaladas localmente.</p><pre><code>node --version\nnpm init -y\nnpm install express\nnpm run dev\nnpx prisma studio</code></pre><p>La terminal no es un accesorio de Node. Es el lugar desde donde se inicializan proyectos y se ejecutan herramientas reales.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá la dependencia a instalar con npm.",
        starterCode: "npm install ___",
        evaluationRubric: rubric(
          ["Completa con express", "El comando final instala una dependencia válida"],
          ["Es un paquete conocido de Node.js", "La respuesta esperada es express"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El comando del script tiene un error gramatical. Corregilo para ejecutar dev.",
        starterCode: "npm runs dev",
        evaluationRubric: rubric(
          ["Reemplaza runs por run", "El comando final ejecuta el script dev"],
          ["npm usa run en singular", "Pensá en npm run <script>"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para inicializar un proyecto nuevo de Node.js.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa npm init o una variante válida", "La respuesta inicia un proyecto Node"],
          ["Podés usar la forma interactiva o con -y", "Esto crea package.json"]
        ),
      },
    ],
  },
  {
    slug: "terminal-flujo-trabajo",
    title: "Flujo de trabajo profesional",
    order: 8,
    theory:
      "<h2>Integrar comandos en un flujo real de trabajo</h2><p>La terminal cobra sentido cuando combinás comandos para crear un proyecto desde cero. Podés crear una carpeta con <code>mkdir</code>, entrar con <code>cd</code>, inicializar Node con <code>npm init -y</code>, iniciar Git con <code>git init</code> y crear archivos base con <code>touch</code>.</p><p>Los desarrolladores profesionales hacen esto todo el tiempo porque la CLI permite repetir un setup de forma consistente. Incluso podés encadenar comandos con <code>&amp;&amp;</code> para que el siguiente corra solo si el anterior salió bien.</p><pre><code>mkdir mi-app\ncd mi-app\nnpm init -y\ngit init\ntouch index.html .gitignore</code></pre><p>Aprender comandos sueltos sirve, pero el valor profesional aparece cuando podés encadenarlos en un workflow claro y repetible.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el flujo",
        description: "Completá el comando que falta para entrar a la carpeta recién creada.",
        starterCode: "mkdir mi-app && ___ mi-app",
        evaluationRubric: rubric(
          ["Completa con cd", "El flujo final entra en la carpeta mi-app"],
          ["Después de crear la carpeta hay que entrar", "Usá el comando de cambio de directorio"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el setup",
        description: "El comando de inicialización de npm está mal escrito. Corregilo.",
        starterCode: "npm init -yes",
        evaluationRubric: rubric(
          ["Reemplaza -yes por -y", "El comando final inicializa npm sin preguntas"],
          ["La bandera corta es una sola letra", "Se usa muchísimo al crear proyectos"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe la secuencia desde cero",
        description: "Escribí la secuencia completa para crear una carpeta de proyecto, entrar en ella e inicializar npm.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Incluye creación de carpeta", "Incluye ingreso al directorio", "Incluye inicialización de npm"],
          ["Pensá en mkdir, cd y npm init -y", "Podés escribirlos separados o encadenados"]
        ),
      },
    ],
  },
];

export async function seedTerminal(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "terminal-basics",
      title: "Terminal",
      order: 4,
      color: "#2d2d2d",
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
