import { type PrismaClient } from '@prisma/client'

type CapstoneSeed = {
  moduleSlug: string
  title: string
  description: string
  brief: string
  initialCode: string
  language: string
}

const capstones: CapstoneSeed[] = [
  {
    moduleSlug: 'html-basics',
    title: 'Landing personal en HTML puro',
    description: 'Construí una página completa de presentación personal con estructura semántica y formulario.',
    brief:
      'Tu misión es crear una web de presentación personal para un perfil junior fullstack. La página tiene que incluir una navegación interna funcional, una sección hero con nombre y propuesta de valor, una sección sobre vos, una sección de proyectos o experiencia, un formulario de contacto y un footer con enlaces relevantes. Priorizá HTML semántico y jerarquía clara de contenidos.\n\nNo hace falta CSS complejo: lo importante acá es demostrar estructura, accesibilidad base y organización del documento. Usá etiquetas correctas como header, nav, main, section, article, form y footer cuando corresponda. El formulario debe tener labels asociados y campos razonables para nombre, email y mensaje.',
    initialCode: `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Mi presentación</title>
  </head>
  <body>
    <!-- TODO: agregar header con nav -->
    <main>
      <!-- TODO: agregar hero, sobre mí, proyectos y contacto -->
    </main>
    <!-- TODO: agregar footer -->
  </body>
</html>
`,
    language: 'html',
  },
  {
    moduleSlug: 'css-basics',
    title: 'Tarjeta de producto responsive',
    description: 'Diseñá un componente de producto con variables CSS, hover effects y adaptación responsive.',
    brief:
      'Diseñá una tarjeta de producto moderna para un e-commerce. Debe incluir imagen, nombre, precio, badge de oferta y botón de compra. El componente tiene que usar variables CSS para colores y spacing, además de al menos una transición o hover effect bien resuelto.\n\nLa tarjeta debe verse prolija en desktop y adaptarse a pantallas chicas con media queries. Buscamos una solución mantenible: nombres de clases claros, uso consistente de variables y una estructura que permita reutilizar el componente en una grilla más grande.',
    initialCode: `:root {
  --color-primary: #2563eb;
  --color-surface: #ffffff;
  --color-text: #111827;
  --radius: 18px;
}

.product-card {
  /* TODO: completar estilos base */
}

.product-card:hover {
  /* TODO: agregar hover */
}

@media (max-width: 768px) {
  .product-card {
    /* TODO: adaptar layout */
  }
}
`,
    language: 'css',
  },
  {
    moduleSlug: 'js-basics',
    title: 'Calculadora con historial',
    description: 'Implementá una calculadora funcional con operaciones básicas, historial y manejo de errores.',
    brief:
      'Desarrollá la lógica de una calculadora que soporte suma, resta, multiplicación y división. La solución debe poder recibir dos valores, una operación, devolver el resultado correcto y guardar un historial de operaciones realizadas. También tiene que manejar casos inválidos, por ejemplo divisiones por cero o inputs no numéricos.\n\nLa implementación debería ser clara y extensible. Separá la lógica de cálculo de la lógica de historial cuando tenga sentido. Si decidís usar funciones auxiliares o un objeto para organizar estado, mejor todavía, siempre que mantengas el código legible.',
    initialCode: `const history = [];

function calculate(a, b, operation) {
  // TODO: validar inputs y resolver operación
}

function addToHistory(entry) {
  // TODO: guardar operaciones realizadas
}

function getHistory() {
  return history;
}
`,
    language: 'javascript',
  },
  {
    moduleSlug: 'terminal-basics',
    title: 'Organizador de archivos por extensión',
    description: 'Escribí un script bash que ordene archivos automáticamente en carpetas por tipo.',
    brief:
      'Necesitás crear un script bash que recorra un directorio y mueva archivos a subdirectorios según su extensión. Por ejemplo, archivos .jpg a images, .pdf a documents y .sh a scripts. El script debe contemplar directorios inexistentes, mostrar mensajes útiles y evitar romper si no encuentra archivos para una extensión.\n\nLa meta no es hacer magia rara de shell, sino demostrar comprensión de variables, condicionales, loops y comandos básicos. Si querés, podés asumir que el directorio objetivo llega como argumento del script.',
    initialCode: `#!/usr/bin/env bash

TARGET_DIR="\${1:-.}"

# TODO: validar directorio
# TODO: crear carpetas por extensión
# TODO: mover archivos y mostrar resumen
`,
    language: 'bash',
  },
  {
    moduleSlug: 'git-basics',
    title: 'Flujo git de punta a punta',
    description: 'Documentá los comandos de un flujo git completo incluyendo branching, merge y resolución de conflictos.',
    brief:
      'Tu tarea es escribir una secuencia de comandos git para cubrir un flujo real de trabajo: inicializar un repositorio, crear un branch de feature, hacer commits, volver a main, mergear la feature y resolver un conflicto. La respuesta tiene que ser clara, ordenada y mostrar que entendés qué problema resuelve cada paso.\n\nNo alcanza con tirar comandos aislados. Queremos ver un flujo coherente, con comandos útiles para inspeccionar estado y una resolución básica del conflicto antes de finalizar el merge. Podés agregar comentarios usando líneas con # para explicar decisiones importantes.',
    initialCode: `# TODO: escribir el flujo completo de comandos git
# 1. inicializar repo
# 2. crear branch
# 3. hacer cambios y commits
# 4. mergear en main
# 5. resolver conflicto
`,
    language: 'bash',
  },
  {
    moduleSlug: 'js-advanced',
    title: 'EventEmitter personalizado',
    description: 'Implementá un sistema de eventos con on, off, emit y once.',
    brief:
      'Construí una clase o factory que implemente un EventEmitter similar al de Node.js. Tiene que permitir registrar listeners con on, emitir eventos con emit, desuscribirse con off y soportar listeners de una sola ejecución con once.\n\nBuscamos diseño claro y buen manejo de edge cases: por ejemplo emitir eventos sin listeners, remover handlers inexistentes y evitar comportamiento inesperado si un listener modifica la colección durante la emisión. Priorizá una API prolija y consistente.',
    initialCode: `class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(eventName, listener) {
    // TODO
  }

  off(eventName, listener) {
    // TODO
  }

  once(eventName, listener) {
    // TODO
  }

  emit(eventName, ...args) {
    // TODO
  }
}
`,
    language: 'javascript',
  },
  {
    moduleSlug: 'typescript-basics',
    title: 'Tipos de e-commerce escalables',
    description: 'Creá un sistema de tipos para Product, Cart y Order usando generics y utilidades.',
    brief:
      'Diseñá un pequeño dominio de e-commerce en TypeScript. Tenés que modelar productos, items de carrito y órdenes, aprovechando interfaces o type aliases, generics y utility types cuando aporten claridad. El objetivo es que la solución sirva para validar estructuras y facilitar operaciones comunes sin caer en any.\n\nNos interesa ver type safety real: ids bien tipados, estados de orden controlados, carritos con totales o metadata opcional y algún ejemplo de reutilización mediante generics. Si agregás helpers tipados para calcular totales o transformar datos, mejor todavía.',
    initialCode: `type ProductId = string;

interface Product {
  // TODO
}

interface CartItem<TProduct = Product> {
  // TODO
}

interface Order<TItem = CartItem> {
  // TODO
}

// TODO: agregar utilidades tipadas
`,
    language: 'typescript',
  },
  {
    moduleSlug: 'react-fundamentals',
    title: 'Todo App con filtros y persistencia',
    description: 'Construí un gestor de tareas en React con filtros, localStorage y transiciones visuales.',
    brief:
      'Desarrollá una aplicación de tareas en React que permita crear, marcar como completadas, filtrar por estado y persistir la información en localStorage. La interfaz debería contemplar estados vacíos, feedback visual y una estructura de componentes razonable.\n\nAdemás del funcionamiento, evaluamos organización del estado, uso correcto de hooks y buenas prácticas de renderizado. Si incorporás pequeñas animaciones o transiciones CSS para altas/bajas de tareas, suma, siempre que no compliquen innecesariamente la solución.',
    initialCode: `import { useEffect, useMemo, useState } from 'react'

export default function TodoApp() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    // TODO: cargar desde localStorage
  }, [])

  const visibleTasks = useMemo(() => {
    // TODO: filtrar tareas
    return tasks
  }, [tasks, filter])

  return <div>{/* TODO: renderizar app */}</div>
}
`,
    language: 'jsx',
  },
  {
    moduleSlug: 'nextjs-fundamentals',
    title: 'API REST con Route Handlers',
    description: 'Creá una API en Next.js con route handlers, autenticación y validación de datos.',
    brief:
      'Implementá una API REST sobre Next.js App Router usando route handlers. La API debería exponer endpoints CRUD básicos para un recurso, validar payloads de entrada y proteger rutas sensibles mediante un middleware o helper de autenticación.\n\nNos importa ver separación de responsabilidades: validación, manejo de errores y respuestas HTTP coherentes. Si incluís helpers reutilizables para construir responses o validar sesiones, eso va a jugar a favor siempre que mantengas claridad.',
    initialCode: `import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  // TODO: listar recursos
  return NextResponse.json({ items: [] })
}

export async function POST(request: NextRequest) {
  // TODO: validar body, autenticar y crear recurso
  return NextResponse.json({ ok: true }, { status: 201 })
}
`,
    language: 'typescript',
  },
  {
    moduleSlug: 'nodejs-basics',
    title: 'Servidor Express con CRUD',
    description: 'Implementá un servidor HTTP con Express, rutas CRUD y manejo centralizado de errores.',
    brief:
      'Construí un servidor con Express que exponga un CRUD para un recurso simple, por ejemplo tareas o productos. La aplicación tiene que contar con middlewares adecuados, respuestas HTTP correctas y un manejador centralizado de errores para evitar duplicación.\n\nValoramos estructura, legibilidad y separación entre rutas, lógica y manejo de errores. Aunque el almacenamiento sea en memoria, el contrato del servidor debe ser consistente y fácil de extender a futuro.',
    initialCode: `const express = require('express')

const app = express()
app.use(express.json())

const items = []

app.get('/items', (req, res) => {
  // TODO
})

// TODO: implementar POST, PUT, DELETE y error handler

module.exports = app
`,
    language: 'javascript',
  },
  {
    moduleSlug: 'databases-basics',
    title: 'Schema SQL de red social',
    description: 'Diseñá el schema de una red social simple y escribí las queries principales.',
    brief:
      'Diseñá un schema SQL para una red social simplificada con usuarios, publicaciones, comentarios y follows o likes. Tu propuesta debería incluir claves primarias, relaciones, restricciones importantes y tipos razonables para cada tabla.\n\nDespués del schema, escribí queries representativas: crear una publicación, listar el feed de un usuario, obtener comentarios con autor y consultar métricas básicas. Queremos ver que pensás tanto el modelo como las operaciones reales sobre esos datos.',
    initialCode: `-- TODO: crear tablas principales


-- TODO: escribir queries importantes
`,
    language: 'sql',
  },
  {
    moduleSlug: 'auth-basics',
    title: 'Autenticación JWT robusta',
    description: 'Implementá un sistema JWT con refresh tokens, blacklist y middleware de protección.',
    brief:
      'Implementá la base de un sistema de autenticación con access tokens JWT y refresh tokens. La solución tiene que contemplar login, validación de credenciales, emisión de tokens, renovación de sesión y protección de rutas mediante middleware.\n\nAdemás, agregá una estrategia razonable para invalidar tokens comprometidos o cerrar sesión, por ejemplo mediante blacklist o rotación controlada. No alcanza con generar un token y listo: queremos ver pensamiento de seguridad, manejo de expiración y estructura mantenible.',
    initialCode: `const jwt = require('jsonwebtoken')

function generateAccessToken(user) {
  // TODO
}

function generateRefreshToken(user) {
  // TODO
}

function authMiddleware(req, res, next) {
  // TODO
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  authMiddleware,
}
`,
    language: 'javascript',
  },
]

export async function seedCapstones(prisma: PrismaClient): Promise<void> {
  for (const capstone of capstones) {
    const module = await prisma.module.findFirst({
      where: { slug: capstone.moduleSlug },
      select: { id: true },
    })

    if (!module) {
      console.warn(`Skipping capstone seed: module ${capstone.moduleSlug} not found`)
      continue
    }

    await prisma.capstone.upsert({
      where: { moduleId: module.id },
      update: {
        title: capstone.title,
        description: capstone.description,
        brief: capstone.brief,
        initialCode: capstone.initialCode,
        language: capstone.language,
      },
      create: {
        moduleId: module.id,
        title: capstone.title,
        description: capstone.description,
        brief: capstone.brief,
        initialCode: capstone.initialCode,
        language: capstone.language,
      },
    })
  }
}
