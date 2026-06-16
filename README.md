# DevLearn Platform

Plataforma web de aprendizaje de programación, diseñada para un flujo **práctica-primero**: el alumno escribe código real en un IDE embebido, recibe evaluación con IA y un motor de repetición espaciada combate el olvido (curva de Ebbinghaus).

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack) |
| UI | React 19 + Tailwind CSS v4 |
| ORM | Prisma 6 |
| Base de datos | Supabase (PostgreSQL) |
| Auth | Supabase Auth + `@supabase/ssr` |
| IDE embebido | Monaco Editor |
| IA evaluadora | Gemini 2.5 Pro |
| IA chatbot | Gemini 2.5 Flash |
| Lenguaje | TypeScript 5 |

## Funcionalidades

- **Curriculum DB-driven** — módulos, lecciones, teoría y ejercicios en base de datos, sin redeployment
- **3 tipos de ejercicio por lección** — Build from Scratch, Debug Broken Code, Complete Partial Code
- **AI Code Evaluator** — feedback estructurado con rubric de 8 criterios (Gemini)
- **AI Chatbot** — asistente contextual consciente de la lección y el historial de errores
- **Challenge Hub** — ejercicios junior / mid / senior por módulo, desbloqueables post-capstone
- **Capstone por módulo** — proyecto integrador con evaluación ≥ 7/8 criterios para graduarse
- **Failure block** — 3 fallos consecutivos en el mismo ejercicio → cooldown de 2 horas
- **SM-2 Spaced Repetition** — lecciones resurgen en intervalos calculados para combatir el olvido
- **Review queue** — dashboard de lecciones pendientes de repaso
- **Live preview** — HTML/CSS con preview en tiempo real, JS con consola embebida
- **Chat rate limiting** — 20 mensajes por hora por usuario (server-side + client-side)

## Módulos de contenido

`HTML` · `CSS` · `JavaScript` · `JavaScript Avanzado` · `TypeScript` · `React` · `Next.js` · `Node.js` · `Bases de datos` · `Git` · `Terminal` · `Auth`

## Estructura del proyecto

```
app/
├── actions/          # Server Actions (auth, challenges, capstones, reviews, attempts)
├── api/chat/         # Route handler del chatbot IA
├── auth/             # Login / Register / Callback
├── capstone/         # Workspace del proyecto integrador por módulo
├── challenges/       # Hub y workspace de challenges por dificultad
├── lessons/          # Lecciones con IDE, preview y ejercicios
└── reviews/          # Cola de repaso SM-2

components/
├── block/            # Countdown de cooldown por bloqueo
├── capstone/         # Editor y feedback del capstone
├── challenges/       # Cards, workspace y resultado de challenges
├── chat/             # Widget del chatbot
├── editor/           # Monaco Editor wrapper
├── exercise/         # Lista y cliente de ejercicios
├── lesson/           # Navegación entre lecciones
├── preview/          # Preview HTML y consola JS
└── reviews/          # Controles y sesión de repaso

lib/
├── data/             # Queries a base de datos (Prisma)
├── evaluation/       # Lógica de evaluación con fallback
├── hooks/            # Rate limiting
├── prompts/          # Prompts para Gemini (evaluación, chat, capstone)
├── supabase/         # Clientes client/server de Supabase
├── types/            # Tipos compartidos
└── utils/sm2.ts      # Algoritmo SM-2 de repetición espaciada

prisma/
├── schema.prisma     # Modelos: User, Module, Lesson, Exercise, Attempt, BlockEvent, ChatRateLimit, etc.
├── migrations/       # Historial de migraciones
└── seeds/            # Seeds por módulo (html, css, js, react, nextjs, etc.)

doc/
├── prd.md            # Product Requirements Document (v4.0.0)
├── tech_brief.md     # Arquitectura técnica y ADRs
├── test_strategy.md  # Estrategia de testing
└── requeriments/     # Especificaciones detalladas
```

## Requisitos previos

- Node.js 20+
- npm 10+
- Proyecto en Supabase (con Auth habilitado)

## Setup

1. Instalar dependencias:

```bash
npm install
```

2. Crear archivo de entorno desde el template:

```bash
cp .env.local.example .env.local
```

3. Completar los valores en `.env.local`:

```env
DATABASE_URL=          # URL pooled de Supabase (puerto 6543, ?pgbouncer=true)
DIRECT_URL=            # URL directa de Supabase (puerto 5432)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
```

4. Aplicar migraciones:

```bash
npx prisma migrate deploy
```

5. Generar cliente de Prisma:

```bash
npx prisma generate
```

6. Poblar la base de datos con el curriculum:

```bash
npm run db:seed
```

7. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir: http://localhost:3000

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con Turbopack |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | Linter ESLint |
| `npm run db:seed` | Poblar DB con curriculum completo |

## Variables de entorno

`.env.local` está excluido de git. Nunca commitear credenciales reales.  
Usar `.env.local.example` como referencia.

## Troubleshooting

### Prisma migrate falla con P1013

Causa: valores placeholder en `.env.local`.  
Fix: reemplazar con credenciales reales de Supabase. Asegurarse que la contraseña esté URL-encoded.

### Error de conectividad con Supabase

- `DATABASE_URL` debe usar puerto `6543` con `?pgbouncer=true`
- `DIRECT_URL` debe usar puerto `5432`

### Monaco Editor no carga

El editor usa lazy loading. Verificar que `components/editor/monaco-editor-wrapper.tsx` usa `dynamic` con `{ ssr: false }`.

### Chat rate limit excedido (429)

El chatbot tiene un límite de 20 mensajes por hora por usuario. Si se excede, el servidor responde con 429. El cliente también muestra un mensaje de cooldown. Ajustar en `lib/hooks/useRateLimit.ts` y `app/api/chat/route.ts`.

## Documentación adicional

Ver [`doc/`](doc/) para:
- [`prd.md`](doc/prd.md) — Product Requirements Document completo
- [`tech_brief.md`](doc/tech_brief.md) — Arquitectura técnica, ADRs, schema
- [`test_strategy.md`](doc/test_strategy.md) — Estrategia de testing
- [`requeriments/`](doc/requeriments/) — Especificaciones de módulos
