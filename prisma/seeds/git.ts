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
    slug: "git-init-status-diff",
    title: "Inicializar repositorio y ver cambios",
    order: 1,
    theory:
      "<h2>Cómo empieza Git a seguir tu proyecto</h2><p>Git es un sistema de control de versiones. Cuando corrés <code>git init</code>, convertís una carpeta común en un repositorio Git. A partir de ahí, Git puede comparar archivos, detectar cambios y registrar historial.</p><p>Dos comandos esenciales son <code>git status</code> y <code>git diff</code>. <code>git status</code> muestra el estado del repositorio; <code>git diff</code> muestra exactamente qué cambió. Para entenderlos de verdad, necesitás el modelo mental de working directory, staging area y repository.</p><pre><code>git init\ngit status\ngit diff</code></pre><p>Si no entendés esas tres áreas, vas a usar Git como loro. Si las entendés, empezás a controlar tu historial con intención.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá el subcomando para ver qué cambió en el repositorio.",
        starterCode: "git ___",
        evaluationRubric: rubric(
          ["Completa con diff", "El comando final muestra cambios"],
          ["No muestra estado general, muestra diferencias", "Es una palabra de cuatro letras"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El comando para inicializar el repositorio está mal escrito. Corregilo.",
        starterCode: "git initial",
        evaluationRubric: rubric(
          ["Reemplaza initial por init", "El comando final inicializa Git"],
          ["Git usa una forma abreviada", "Pensá en initialize sin el final"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para revisar el estado actual de tu repositorio.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa un comando válido", "La respuesta corresponde al estado del repositorio"],
          ["Pensá en working tree y staging", "Es uno de los comandos más usados"]
        ),
      },
    ],
  },
  {
    slug: "git-add-commit",
    title: "Staging y commits",
    order: 2,
    theory:
      "<h2>Preparar cambios y registrarlos con intención</h2><p>Git no commitea automáticamente todo lo que tocás. Primero elegís qué cambios van al próximo commit con <code>git add</code>. Eso manda archivos a la staging area. Después usás <code>git commit -m</code> para registrar ese snapshot.</p><p>También conviene escribir mensajes claros, idealmente en formato convencional como <code>feat: add login form</code> o <code>fix: correct typo</code>. El objetivo es dejar un historial legible y útil.</p><pre><code>git add .\ngit commit -m \"fix: correct typo\"</code></pre><p>Si hacés commits gigantes y vagos, Git deja de ayudarte. Si hacés commits chicos y con propósito, Git se vuelve una máquina del tiempo profesional.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá el argumento para stagear todos los archivos del directorio actual.",
        starterCode: "git add ___",
        evaluationRubric: rubric(
          ["Completa con .", "El comando final agrega todos los archivos relevantes"],
          ["No es un nombre de archivo", "Se usa un punto"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "Falta la bandera necesaria para pasar un mensaje de commit. Corregilo.",
        starterCode: "git commit \"first commit\"",
        evaluationRubric: rubric(
          ["Agrega la bandera -m", "Mantiene el mensaje entre comillas"],
          ["Git no adivina que eso es un mensaje", "Necesitás message flag"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para commitear cambios stageados con el mensaje \"fix: correct typo\".",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa git commit -m", "Incluye exactamente el mensaje pedido"],
          ["El mensaje debe ir entre comillas", "No hace falta volver a usar git add acá"]
        ),
      },
    ],
  },
  {
    slug: "git-branches",
    title: "Crear y navegar ramas",
    order: 3,
    theory:
      "<h2>Trabajar en ramas sin romper la línea principal</h2><p>Una rama en Git es una línea de trabajo independiente. En vez de tocar todo directamente sobre <code>main</code>, creás una branch para una feature, un fix o un experimento. Eso permite aislar cambios y después integrarlos cuando estén listos.</p><p>Con <code>git branch</code> listás o creás ramas, con <code>git checkout -b</code> creás y cambiás en un solo paso, y con <code>git switch</code> podés cambiar de branch de forma más explícita. <code>HEAD</code> representa dónde estás parado actualmente en el historial.</p><pre><code>git branch\ngit checkout -b feature/login\ngit switch main</code></pre><p>Las ramas son como andamios temporales en una obra. Construís ahí y recién después integrás.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá la bandera necesaria para crear y cambiar a feature/login en un solo paso.",
        starterCode: "git checkout ___ feature/login",
        evaluationRubric: rubric(
          ["Completa con -b", "El comando final crea y cambia de rama"],
          ["checkout necesita una bandera para crear", "Es una bandera corta"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El nombre de rama tiene espacios. Corregilo con una convención válida.",
        starterCode: "git branch new feature",
        evaluationRubric: rubric(
          ["Usa un nombre sin espacios", "Mantiene el comando git branch"],
          ["Las ramas suelen usar guiones", "Probá con new-feature"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para listar todas las ramas del repositorio.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa un comando válido para ver branches", "La respuesta lista ramas del repo"],
          ["No necesitás checkout", "El subcomando mismo ya sirve para listar"]
        ),
      },
    ],
  },
  {
    slug: "git-merge",
    title: "Fusionar ramas",
    order: 4,
    theory:
      "<h2>Integrar trabajo de una rama en otra</h2><p>Cuando terminás una feature en una branch, necesitás integrarla. Ahí entra <code>git merge</code>. El caso más simple es el fast-forward; cuando ambas ramas avanzaron en paralelo, Git crea un merge commit.</p><p>El flujo típico es cambiar a <code>main</code> y luego mergear la rama de trabajo. Eso importa porque el merge se ejecuta sobre la rama actual.</p><pre><code>git checkout main\ngit merge feature/login</code></pre><p>Git no fusiona ideas abstractas. Fusiona historias concretas desde la rama actual.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la secuencia",
        description: "Completá el nombre de la rama a la que primero debés cambiar antes de mergear.",
        starterCode: "git checkout ___\ngit merge feature/login",
        evaluationRubric: rubric(
          ["Completa con main", "La secuencia deja listo el merge desde la rama principal"],
          ["El merge se hace estando en la rama destino", "La rama principal suele llamarse main"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El subcomando merge está mal escrito. Corregilo.",
        starterCode: "git merg feature/login",
        evaluationRubric: rubric(
          ["Reemplaza merg por merge", "Mantiene feature/login como rama origen"],
          ["Falta una letra", "Git usa el verbo completo"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe la secuencia desde cero",
        description: "Escribí la secuencia para cambiar a main y fusionar feature/navbar.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Incluye el cambio a main", "Incluye el merge de feature/navbar"],
          ["Son dos comandos seguidos", "Primero destino, después origen"]
        ),
      },
    ],
  },
  {
    slug: "git-conflictos",
    title: "Resolver conflictos",
    order: 5,
    theory:
      "<h2>Qué hacer cuando Git no puede decidir por vos</h2><p>Un conflicto aparece cuando dos ramas modifican la misma parte de un archivo y Git no puede resolver automáticamente cuál versión conservar. En ese caso inserta marcadores como <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code> y <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>.</p><p>Después de resolver el archivo, tenés que agregarlo nuevamente al staging con <code>git add</code> y completar el merge con un commit. Si querés cancelar un merge en progreso, existe <code>git merge --abort</code>.</p><pre><code>git add .\ngit commit -m \"resolve merge conflict\"\ngit merge --abort</code></pre><p>Resolver conflictos es una habilidad de lectura y decisión, no de pánico.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Después de resolver el conflicto, completá la parte faltante para finalizar el merge.",
        starterCode: "git add . && git commit ___",
        evaluationRubric: rubric(
          ["Completa con -m \"resolve merge conflict\"", "La secuencia finaliza el merge"],
          ["Falta la bandera de mensaje y el texto", "El mensaje describe la resolución"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El comando para cancelar el merge en progreso es incorrecto. Corregilo.",
        starterCode: "git merge --cancel",
        evaluationRubric: rubric(
          ["Reemplaza --cancel por --abort", "El comando final aborta el merge"],
          ["Git usa abort para retroceder un merge", "No existe --cancel acá"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para abortar un merge en progreso.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa el comando correcto", "La respuesta aplica a un merge activo"],
          ["Arranca con git merge", "La opción correcta revierte el merge actual"]
        ),
      },
    ],
  },
  {
    slug: "git-remote-push-pull",
    title: "Remotes, push y pull",
    order: 6,
    theory:
      "<h2>Conectar tu repo local con uno remoto</h2><p>Para colaborar o respaldar trabajo necesitás un remoto, normalmente llamado <code>origin</code>. Lo configurás con <code>git remote add origin URL</code>. Después usás <code>git push</code> para subir commits y <code>git pull</code> para traer cambios del remoto y fusionarlos. También existe <code>git fetch</code>, que descarga referencias remotas pero no mezcla nada automáticamente.</p><p><code>origin/main</code> representa la rama main del remoto origin. No es una branch local común: es una referencia remota.</p><pre><code>git remote add origin https://github.com/user/repo.git\ngit push origin main\ngit pull origin main\ngit fetch origin</code></pre><p>Subir y bajar cambios no es magia: son dos repositorios distintos coordinándose.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá el remoto al que se hace push de la rama main.",
        starterCode: "git push ___ main",
        evaluationRubric: rubric(
          ["Completa con origin", "El comando final empuja main al remoto esperado"],
          ["Es el nombre remoto más común", "No es la rama, es el remoto"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "Falta el nombre del remoto antes de la URL. Corregilo.",
        starterCode: "git remote add https://github.com/user/repo.git",
        evaluationRubric: rubric(
          ["Agrega origin como nombre remoto", "Mantiene la URL del repositorio"],
          ["remote add necesita nombre y URL", "El nombre usual es origin"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para descargar cambios del remoto sin fusionarlos automáticamente.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa fetch en lugar de pull", "La respuesta representa descarga sin merge"],
          ["No querés mezclar todavía", "Pensá en traer referencias primero"]
        ),
      },
    ],
  },
  {
    slug: "git-github",
    title: "GitHub y repositorios remotos",
    order: 7,
    theory:
      "<h2>Git no es GitHub, y eso importa</h2><p>Git es la herramienta de control de versiones. GitHub es una plataforma que aloja repositorios Git y agrega colaboración, issues y pull requests. No confundas producto con protocolo.</p><p>Cuando querés traer un proyecto remoto a tu máquina, usás <code>git clone</code>. Si querés conectar un repo local a GitHub, agregás un remoto con <code>git remote add origin</code>. También aparece el concepto de fork y la importancia de un buen README.</p><pre><code>git clone https://github.com/user/repo.git\ngit remote add origin https://github.com/user/repo.git</code></pre><p>GitHub potencia Git, pero no lo reemplaza. Primero entendé el control de versiones.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá la URL necesaria para clonar un repositorio remoto.",
        starterCode: "git clone ___",
        evaluationRubric: rubric(
          ["Completa con una URL válida de GitHub", "El comando final clona el repositorio"],
          ["La respuesta esperada usa https://github.com/...", "clone necesita la URL completa"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "El comando clone está usando un argumento extra incorrecto. Corregilo.",
        starterCode: "git clone repo https://github.com/user/repo.git",
        evaluationRubric: rubric(
          ["Elimina el argumento repo innecesario", "Mantiene la URL como único destino"],
          ["clone necesita la URL, no una palabra suelta", "La sintaxis es git clone URL"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para agregar un remoto llamado origin apuntando a una URL de GitHub.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa git remote add origin", "Incluye una URL de GitHub válida"],
          ["Primero va el nombre del remoto", "Después va la URL"]
        ),
      },
    ],
  },
  {
    slug: "git-gitignore",
    title: ".gitignore y buenas prácticas",
    order: 8,
    theory:
      "<h2>Decidir qué NO debe entrar al repositorio</h2><p>El archivo <code>.gitignore</code> define patrones de archivos o carpetas que Git debe ignorar. Esto evita subir dependencias pesadas, secretos, archivos generados o logs innecesarios. Ejemplos típicos son <code>node_modules/</code>, <code>.env</code> y <code>*.log</code>.</p><p>Si un archivo ya estaba trackeado, agregarlo a .gitignore no alcanza: primero tenés que dejar de seguirlo en Git. Ignorar bien es parte de mantener el repo limpio y profesional.</p><pre><code>.env\nnode_modules/\n*.log\ndist/</code></pre><p>Ignorar bien no es un detalle administrativo. Es parte de cuidar el proyecto.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la línea",
        description: "Escribí la línea de .gitignore para ignorar archivos .env.",
        starterCode: "___",
        evaluationRubric: rubric(
          ["Escribe .env", "La respuesta es un patrón válido"],
          ["No hace falta comando Git", "Es una línea del archivo .gitignore"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el patrón",
        description: "El patrón para ignorar logs está mal. Corregilo para todos los archivos .log.",
        starterCode: "*.logs",
        evaluationRubric: rubric(
          ["Reemplaza *.logs por *.log", "El patrón final ignora la extensión correcta"],
          ["La extensión es log en singular", "Pensá en archivo.log"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el patrón desde cero",
        description: "Escribí el patrón para ignorar toda la carpeta node_modules.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa el nombre correcto de la carpeta", "Incluye la barra final para indicar directorio"],
          ["Es una carpeta, no un archivo", "La línea suele terminar con /"]
        ),
      },
    ],
  },
  {
    slug: "git-revert-reset",
    title: "Deshacer cambios",
    order: 9,
    theory:
      "<h2>Volver atrás sin destruir trabajo por accidente</h2><p>Git ofrece varias formas de deshacer. <code>git revert</code> crea un nuevo commit que revierte otro anterior; es la opción segura cuando el commit ya fue compartido. <code>git reset</code>, en cambio, mueve HEAD hacia atrás y puede conservar o descartar cambios según uses <code>--soft</code>, <code>--mixed</code> o <code>--hard</code>.</p><p>También existe <code>git stash</code> para guardar temporalmente cambios sin commitearlos, <code>git log</code> para revisar historial y <code>git reflog</code> para encontrar referencias recientes.</p><pre><code>git reset --soft HEAD~1\ngit revert HEAD\ngit stash\ngit log --oneline</code></pre><p>Si ya lo empujaste y otras personas podrían haberlo visto, revertí. Si todavía es local y entendés el impacto, recién ahí evaluá reset.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el comando",
        description: "Completá la opción para deshacer el último commit manteniendo los archivos preparados.",
        starterCode: "git reset ___ HEAD~1",
        evaluationRubric: rubric(
          ["Completa con --soft", "El comando final conserva cambios staged"],
          ["No querés perder el trabajo", "La opción correcta es la menos agresiva"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el comando",
        description: "Se quiere deshacer un commit ya empujado de forma segura. Corregí el comando.",
        starterCode: "git reset --hard HEAD~1",
        evaluationRubric: rubric(
          ["Reemplaza reset --hard por git revert HEAD", "La solución es segura para historial compartido"],
          ["No reescribas historia pública así nomás", "Revert crea un commit nuevo"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para guardar temporalmente tus cambios sin commitearlos.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa stash", "La respuesta guarda cambios de forma temporal"],
          ["No querés commit todavía", "Es útil antes de cambiar de rama"]
        ),
      },
    ],
  },
  {
    slug: "git-workflow-profesional",
    title: "Workflow profesional",
    order: 10,
    theory:
      "<h2>Cómo se trabaja con Git en equipos reales</h2><p>En un flujo profesional, normalmente arrancás desde <code>main</code>, creás una feature branch, hacés commits atómicos con mensajes claros, subís la branch al remoto y abrís un pull request. Ese PR sirve para revisión de código y validación antes de integrar cambios.</p><p>También conviene leer el historial de forma compacta con <code>git log --oneline --graph</code> para entender cómo se conectan las ramas. Y cuando un cambio marca una versión importante, aparecen los tags.</p><pre><code>git checkout -b feature/auth\ngit add .\ngit commit -m \"feat: add login form\"\ngit push -u origin feature/auth\ngit log --oneline --graph --all</code></pre><p>El workflow importa porque el equipo importa.</p>",
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el workflow",
        description: "Completá la bandera necesaria para pasar el mensaje del commit convencional.",
        starterCode: "git checkout -b feature/auth && git add . && git commit ___ \"feat: add login form\"",
        evaluationRubric: rubric(
          ["Completa con -m", "El commit final usa formato convencional"],
          ["Falta la bandera de mensaje", "Git commit la necesita explícitamente"]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el commit",
        description: "El mensaje no sigue convención de commits. Corregilo con un mensaje tipo feat.",
        starterCode: "git commit -m \"added login\"",
        evaluationRubric: rubric(
          ["Usa un conventional commit válido", "El mensaje corregido expresa intención clara"],
          ["Probá con feat: add login", "Evitá mensajes vagos"]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe el comando desde cero",
        description: "Escribí el comando para ver un grafo visual y compacto de todos los commits.",
        starterCode: "",
        evaluationRubric: rubric(
          ["Usa git log con opciones compactas", "Incluye una visualización de grafo"],
          ["Pensá en --oneline y --graph", "Podés sumar --all para ver todo el historial"]
        ),
      },
    ],
  },
];

export async function seedGit(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "git-basics",
      title: "Git",
      order: 4,
      color: "#f05032",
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
