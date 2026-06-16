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
    slug: "intro-auth",
    title: "Introduction to Authentication vs Authorization",
    order: 1,
    theory: `<h2>Introduction to Authentication vs Authorization</h2>
<p>Autenticación y autorización suelen mezclarse, pero resuelven problemas distintos. Autenticación responde a la pregunta “¿quién sos?”: verificar identidad con una contraseña, un token, un magic link o un proveedor externo. Autorización responde “¿qué podés hacer?”: decidir si ese usuario autenticado puede leer, editar, borrar o administrar un recurso concreto.</p>
<p>La diferencia importa porque un sistema puede autenticar correctamente a alguien y aun así fallar gravemente si no controla permisos. Un usuario común puede iniciar sesión, pero no debería poder ver el panel de administración ni consultar datos de otros usuarios. Confundir estos conceptos lleva a bugs de seguridad muy reales, no a un error teórico de terminología.</p>
<p>La forma profesional de pensar auth es en capas: primero probás identidad y recién después evaluás permisos sobre recursos. Si entendés esa separación, después JWT, sesiones, OAuth o RBAC dejan de ser magia y pasan a ser herramientas para resolver partes distintas del problema.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la definición de autenticación",
        description:
          "Completá el glosario para diferenciar claramente autenticación de autorización en un backend web.",
        starterCode: `const authConcepts = {
  authentication: 'Authentication verifies ___ before creating a session or issuing a token.',
  authorization: 'Authorization decides ___ an authenticated user can access.'
}

console.log(authConcepts)`,
        evaluationRubric: rubric(
          [
            "Completa authentication con la idea de identidad o credentials",
            "Completa authorization con la idea de acciones, recursos o permisos",
            "Mantiene la diferencia conceptual entre ambos términos",
          ],
          [
            "Pensá autenticación como prueba de identidad",
            "Pensá autorización como reglas de acceso luego del login",
            "No uses ambas palabras como si fueran sinónimos",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el flujo de auth vs authorization",
        description:
          "Repará el middleware porque mezcla validación de identidad con permisos administrativos en un solo chequeo incorrecto.",
        starterCode: `function canAccessAdminPanel(request) {
  if (request.body.password === 'super-secret') {
    return true
  }

  return request.user?.role === 'admin'
}

console.log(canAccessAdminPanel({
  body: { password: 'guess-me' },
  user: { id: 'u_1', role: 'student' },
}))`,
        evaluationRubric: rubric(
          [
            "Separa autenticación de autorización en condiciones distintas",
            "Evita usar una contraseña hardcodeada como criterio de acceso",
            "Usa el rol o permisos del usuario autenticado para el panel admin",
          ],
          [
            "El password pertenece al proceso de login, no al control del recurso",
            "Para un panel admin necesitás verificar identidad y después permisos",
            "Pensá qué datos deberían venir ya resueltos en request.user",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un sistema de verificación de identidad básico",
        description:
          "Implementá una función simple de login que valide email y password, y devuelva un objeto con estado autenticado y permisos básicos.",
        starterCode: `const users = [
  {
    id: 'u_1',
    email: 'mario@example.com',
    password: '123456',
    role: 'student',
  },
]

function login(email, password) {
  // buscar usuario
  // validar credenciales
  // devolver { authenticated, user } o un error claro
}`,
        evaluationRubric: rubric(
          [
            "Busca un usuario por email y valida credenciales",
            "Devuelve una estructura clara indicando si la autenticación fue exitosa",
            "Incluye información útil del usuario para una autorización posterior",
          ],
          [
            "Primero identidad, después permisos",
            "No hace falta cifrado todavía: el foco es el flujo conceptual",
            "Un objeto con authenticated y user suele dejar la intención clara",
          ]
        ),
      },
    ],
  },
  {
    slug: "hashing-passwords",
    title: "Hashing & Salting Passwords",
    order: 2,
    theory: `<h2>Hashing &amp; Salting Passwords</h2>
<p>Nunca deberías guardar contraseñas en texto plano. Si alguien accede a tu base, todas las cuentas quedan expuestas de inmediato. El hashing convierte la contraseña en una salida irreversible; en vez de guardar el secreto original, guardás un hash que luego comparás al momento del login.</p>
<p>El salt agrega aleatoriedad antes de generar el hash para que dos usuarios con la misma contraseña no terminen con el mismo valor almacenado. Eso frena ataques con rainbow tables y vuelve mucho más caro el cracking masivo. Librerías como bcrypt o argon2 ya resuelven este problema y además introducen work factors para hacer lento el cálculo a propósito.</p>
<p>La idea clave es esta: no “encriptás para después desencriptar”. Hasheás para comparar de forma segura. Si tu sistema puede recuperar la contraseña original, entonces probablemente la estás manejando mal.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el hash con bcrypt",
        description:
          "Completá la función para generar un hash seguro con bcrypt usando la contraseña recibida y un costo razonable.",
        starterCode: `import bcrypt from 'bcryptjs'

async function hashPassword(password) {
  const saltRounds = 12
  return bcrypt.___(password, saltRounds)
}`,
        evaluationRubric: rubric(
          [
            "Usa la función bcrypt.hash con password y saltRounds",
            "Mantiene la operación asíncrona correctamente",
            "No guarda ni devuelve la contraseña en texto plano",
          ],
          [
            "La API de bcrypt distingue entre hash y compare",
            "El costo ya está definido en saltRounds",
            "La salida esperada es un hash, no el salt por separado",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el uso de salts duplicados",
        description:
          "Revisá el registro de usuarios porque reutiliza un salt hardcodeado para todas las cuentas y debilita el almacenamiento.",
        starterCode: `import bcrypt from 'bcryptjs'

const reusedSalt = '$2a$12$1234567890123456789012'

async function createUser(password) {
  const passwordHash = await bcrypt.hash(password, reusedSalt)
  return { passwordHash }
}`,
        evaluationRubric: rubric(
          [
            "Elimina el salt hardcodeado compartido entre usuarios",
            "Usa bcrypt de una forma que genere salts únicos por hash o por usuario",
            "Explica por qué reutilizar el mismo salt es una mala práctica",
          ],
          [
            "bcrypt puede generar el salt internamente con el número de rounds",
            "El objetivo del salt es introducir variación por contraseña o por usuario",
            "Si todos comparten el mismo salt, perdés parte de la protección",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa hashing seguro desde cero",
        description:
          "Escribí funciones de registro y login que hagan hash de la contraseña al guardar y la comparen de forma segura al autenticar.",
        starterCode: `import bcrypt from 'bcryptjs'

const users = []

async function register(email, password) {
  // generar passwordHash
  // guardar usuario sin password plano
}

async function login(email, password) {
  // buscar usuario por email
  // comparar password contra passwordHash
}`,
        evaluationRubric: rubric(
          [
            "Genera y almacena passwordHash en registro",
            "Usa bcrypt.compare para validar login",
            "Evita persistir o devolver contraseñas en texto plano",
          ],
          [
            "register y login resuelven responsabilidades distintas",
            "compare recibe la contraseña ingresada y el hash guardado",
            "El array users debería terminar con hashes, no con passwords crudos",
          ]
        ),
      },
    ],
  },
  {
    slug: "sessions-cookies",
    title: "Sessions & Cookies",
    order: 3,
    theory: `<h2>Sessions &amp; Cookies</h2>
<p>Una cookie es un pequeño dato que el navegador almacena y envía automáticamente al servidor en requests posteriores al mismo dominio. Una sesión, en cambio, suele ser estado guardado del lado del servidor asociado a un identificador único. La combinación clásica es: el servidor genera un session ID y el navegador lo conserva en una cookie.</p>
<p>La seguridad depende muchísimo de cómo configures esa cookie. Flags como <code>httpOnly</code>, <code>secure</code> y <code>sameSite</code> reducen exposición a XSS, robo de tokens y ciertos ataques CSRF. Si dejás esas opciones mal configuradas, el mecanismo puede funcionar, sí, pero funciona INSEGURO, y eso es peor.</p>
<p>Las sesiones siguen siendo válidas y muy útiles cuando querés invalidar acceso fácilmente desde el servidor. El tradeoff es que necesitás una estrategia de almacenamiento y escalado para ese estado, sobre todo si tenés varias instancias de backend.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la configuración de cookies seguras",
        description:
          "Completá la respuesta HTTP para enviar una cookie de sesión con flags defensivos básicos.",
        starterCode: `response.cookie('sessionId', session.id, {
  httpOnly: ___,
  secure: process.env.NODE_ENV === 'production',
  sameSite: '___',
  maxAge: 1000 * 60 * 60,
})`,
        evaluationRubric: rubric(
          [
            "Activa httpOnly para reducir acceso desde JavaScript del navegador",
            "Completa sameSite con un valor defensivo coherente",
            "Mantiene una configuración de cookie realista para sesión",
          ],
          [
            "httpOnly suele ser true en cookies de auth",
            "sameSite ayuda a mitigar ciertos escenarios de CSRF",
            "La cookie no debería quedar abierta a cualquier script del cliente",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el manejo de session ID en cookie",
        description:
          "Repará el login porque está enviando información sensible equivocada al navegador y rompe el patrón clásico de sesiones.",
        starterCode: `app.post('/login', async (request, response) => {
  const session = { id: 'sess_123', userId: 'user_9' }

  response.cookie('sessionId', JSON.stringify(session), {
    httpOnly: false,
  })

  response.json({ ok: true })
})`,
        evaluationRubric: rubric(
          [
            "Guarda solo el identificador de sesión en la cookie",
            "Corrige la cookie para que sea httpOnly",
            "Mantiene el estado completo de la sesión del lado del servidor",
          ],
          [
            "La cookie no necesita llevar todo el objeto session",
            "Pensá qué parte debe vivir en el browser y qué parte en el servidor",
            "Exponer datos extra en la cookie aumenta superficie de riesgo",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un sistema de sesiones completo",
        description:
          "Implementá login, lectura de sesión y logout usando un Map como almacenamiento en memoria y una cookie con sessionId.",
        starterCode: `const sessionStore = new Map()

function createSession(userId) {
  // generar sessionId único
  // guardar { userId, createdAt }
}

function getSession(sessionId) {
  // leer del store
}

function destroySession(sessionId) {
  // eliminar del store
}`,
        evaluationRubric: rubric(
          [
            "Crea, lee y destruye sesiones usando un identificador único",
            "Relaciona cada sessionId con un userId y metadata mínima",
            "Piensa el flujo completo: login, request autenticada y logout",
          ],
          [
            "Un Map alcanza para practicar el concepto sin base de datos",
            "Necesitás una forma de asociar cookie -> sesión -> usuario",
            "Logout debería invalidar la sesión del servidor y la cookie del cliente",
          ]
        ),
      },
    ],
  },
  {
    slug: "jwt-tokens",
    title: "JWT (JSON Web Tokens)",
    order: 4,
    theory: `<h2>JWT (JSON Web Tokens)</h2>
<p>Un JWT es un token firmado que encapsula claims como <code>sub</code>, <code>role</code> o <code>exp</code>. El servidor lo firma con un secreto o una clave privada y luego puede verificar que el contenido no fue modificado. Eso permite un modelo stateless donde el backend no necesariamente guarda sesión en memoria o base para cada request.</p>
<p>Pero OJO: firmado no significa secreto. Si el token no está cifrado, su contenido puede leerse fácilmente, así que no deberías meter información sensible ahí adentro. Además, si un token es robado, el atacante puede usarlo hasta que expire, salvo que tengas estrategias adicionales como rotación, revocación o refresh tokens controlados.</p>
<p>JWT es una herramienta útil, no una bala de plata. Sirve cuando entendés bien expiración, firma, almacenamiento y revocación. Si no entendés esos fundamentos, terminás copiando snippets y dejando huecos de seguridad por todos lados.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la generación de JWT",
        description:
          "Completá la función para firmar un access token con subject, role y expiración corta.",
        starterCode: `import jwt from 'jsonwebtoken'

function issueAccessToken(user) {
  return jwt.___(
    { role: user.role },
    process.env.JWT_SECRET,
    {
      subject: user.id,
      expiresIn: '15m',
    }
  )
}`,
        evaluationRubric: rubric(
          [
            "Usa jwt.sign para crear el token",
            "Mantiene subject y expiresIn dentro de las opciones correctas",
            "Firma con la variable JWT_SECRET en lugar de un secreto hardcodeado",
          ],
          [
            "La librería jsonwebtoken separa payload, secret y options",
            "role puede ir como claim en payload",
            "subject suele representar el id del usuario autenticado",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige la verificación de token expirado",
        description:
          "Revisá el middleware porque trata tokens inválidos o expirados como si fueran válidos y deja pasar requests peligrosos.",
        starterCode: `import jwt from 'jsonwebtoken'

function verifyToken(token) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET)
  } catch (error) {
    return { valid: true, reason: 'expired but accepted' }
  }
}`,
        evaluationRubric: rubric(
          [
            "No marca como válido un token vencido o inválido",
            "Distingue error de verificación del caso exitoso",
            "Devuelve una respuesta segura para el middleware de auth",
          ],
          [
            "Si verify lanza excepción, el token NO es confiable",
            "Expirado sigue siendo inválido para el recurso protegido",
            "Podés devolver null, false o un objeto con valid: false",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa refresh tokens desde cero",
        description:
          "Creá funciones para emitir access y refresh tokens, verificar el refresh token y rotar el acceso sin pedir login otra vez.",
        starterCode: `import jwt from 'jsonwebtoken'

const refreshStore = new Map()

function issueTokens(user) {
  // crear accessToken corto
  // crear refreshToken más largo
  // guardar refresh token o jti en refreshStore
}

function refreshSession(refreshToken) {
  // verificar refresh token
  // validar que exista en refreshStore
  // emitir nuevo accessToken
}`,
        evaluationRubric: rubric(
          [
            "Emite access y refresh tokens con expiraciones diferentes",
            "Valida el refresh token antes de generar un nuevo access token",
            "Considera una estrategia mínima de almacenamiento o revocación",
          ],
          [
            "No uses el mismo token para todo",
            "El refresh token necesita más control porque dura más tiempo",
            "Guardá alguna referencia que te permita invalidarlo después",
          ]
        ),
      },
    ],
  },
  {
    slug: "oauth-social",
    title: "OAuth 2.0 & Social Login",
    order: 5,
    theory: `<h2>OAuth 2.0 &amp; Social Login</h2>
<p>OAuth 2.0 permite delegar autenticación o autorización a un proveedor externo como GitHub o Google sin que tu aplicación vea la contraseña del usuario. En un flujo típico redirigís al proveedor, el usuario acepta, y luego recibís un código que intercambiás por tokens. Tu backend valida la respuesta, obtiene identidad básica y recién ahí crea una sesión local.</p>
<p>Hay detalles que no podés ignorar. El parámetro <code>state</code> protege contra CSRF en el flujo de redirección y el <code>redirect_uri</code> debe coincidir exactamente con lo registrado. Si esos componentes están mal implementados, social login deja de ser una comodidad y pasa a ser un vector de ataque.</p>
<p>La mentalidad correcta es esta: OAuth no reemplaza todo tu sistema de auth. Resuelve la delegación con un proveedor, pero vos seguís necesitando vincular cuentas, manejar sesiones propias y aplicar autorización dentro de tu aplicación.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el flujo OAuth de GitHub",
        description:
          "Completá la URL de autorización agregando client_id, redirect_uri, scope y state para iniciar login con GitHub.",
        starterCode: `const params = new URLSearchParams({
  client_id: process.env.GITHUB_CLIENT_ID,
  redirect_uri: 'http://localhost:3000/api/auth/github/callback',
  scope: 'read:user user:email',
  state: '___',
})

const authorizationUrl = 'https://github.com/login/oauth/authorize?' + params.toString()`,
        evaluationRubric: rubric(
          [
            "Completa state con un valor aleatorio o verificable",
            "Mantiene una URL de autorización válida para GitHub OAuth",
            "Entiende que state protege el flujo de redirección",
          ],
          [
            "state no debería ser fijo ni predecible",
            "Pensá en un nonce asociado al usuario o la sesión actual",
            "El resto de la URL ya muestra el esqueleto correcto del flujo",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el manejo del state parameter",
        description:
          "Repará el callback porque ignora por completo el state recibido y deja el flujo vulnerable a CSRF.",
        starterCode: `app.get('/api/auth/github/callback', async (request, response) => {
  const code = request.query.code
  const state = request.query.state

  console.log('GitHub OAuth state:', state)

  const tokens = await exchangeCodeForToken(code)
  response.json(tokens)
})`,
        evaluationRubric: rubric(
          [
            "Compara el state recibido con un valor esperado guardado previamente",
            "Rechaza el callback cuando state no coincide o falta",
            "Mantiene el intercambio de code por token solo en el camino válido",
          ],
          [
            "Loguear state no es verificarlo",
            "Necesitás persistir el state antes de redirigir al proveedor",
            "El exchange debe ocurrir después del chequeo, no antes",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un login con Google OAuth",
        description:
          "Implementá las piezas mínimas de un flujo con Google: URL de inicio, callback, intercambio de código y creación de usuario local.",
        starterCode: `function getGoogleAuthUrl(state) {
  // construir URL con client_id, redirect_uri, response_type=code y scope
}

async function handleGoogleCallback(code, state) {
  // verificar state
  // intercambiar code por tokens
  // pedir profile del usuario a Google
  // crear o encontrar usuario local
}`,
        evaluationRubric: rubric(
          [
            "Construye la URL OAuth con parámetros esenciales",
            "Valida state antes de confiar en el callback",
            "Convierte identidad externa en una cuenta local utilizable por la app",
          ],
          [
            "No alcanza con obtener tokens: necesitás un usuario interno",
            "Google y GitHub cambian endpoints, pero el concepto del flujo es el mismo",
            "Separá bien inicio del flujo y procesamiento del callback",
          ]
        ),
      },
    ],
  },
  {
    slug: "auth-nextjs",
    title: "Auth in Next.js",
    order: 6,
    theory: `<h2>Auth in Next.js</h2>
<p>En Next.js la autenticación atraviesa varias capas: Route Handlers o API routes, Server Components, middleware y páginas protegidas. Eso obliga a pensar dónde vive la sesión, quién la lee y en qué momento se hace el redirect. No es lo mismo proteger algo desde el cliente que hacerlo del lado del servidor antes de renderizar.</p>
<p>Librerías como NextAuth simplifican providers, callbacks y manejo de sesión, pero no reemplazan los fundamentos. Seguís necesitando entender cookies, expiración, claims y autorización. Si no, terminás copiando configuración sin saber por qué falla SSR, por qué middleware no ve la sesión o por qué un usuario entra donde no debe.</p>
<p>La práctica profesional en Next.js consiste en elegir bien la capa: middleware para cortar requests temprano, servidor para proteger datos sensibles y cliente para mejorar UX. Cuando esas responsabilidades están claras, auth deja de sentirse caótica.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la configuración de NextAuth",
        description:
          "Completá una configuración mínima de NextAuth con provider de GitHub y estrategia de sesión JWT.",
        starterCode: `import GitHub from 'next-auth/providers/github'
import NextAuth from 'next-auth'

export const { handlers, auth } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],
  session: {
    strategy: '___',
  },
})`,
        evaluationRubric: rubric(
          [
            "Completa la estrategia de sesión con jwt",
            "Mantiene una configuración válida de provider en NextAuth",
            "Reconoce que la estrategia afecta cómo se persiste la sesión",
          ],
          [
            "El enunciado ya te dice qué estrategia usar",
            "En NextAuth la estrategia de sesión va dentro de session",
            "jwt es útil para sesiones stateless en muchos ejemplos",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el manejo de session en SSR",
        description:
          "Repará la página porque intenta proteger datos en el cliente cuando debería validar la sesión antes de renderizar en servidor.",
        starterCode: `export default async function DashboardPage() {
  const session = null

  if (typeof window !== 'undefined' && !session) {
    window.location.href = '/login'
  }

  return <section>Dashboard privado</section>
}`,
        evaluationRubric: rubric(
          [
            "Mueve el control de acceso al lado del servidor",
            "Evita depender de window dentro de un componente server de Next.js",
            "Redirige o bloquea el render cuando no hay sesión válida",
          ],
          [
            "En SSR el objetivo es que el contenido privado ni siquiera se renderice",
            "window no existe como fundamento de seguridad en server components",
            "Pensá en auth() o redirect() como piezas del flujo correcto",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa protected routes",
        description:
          "Escribí middleware y una página protegida en Next.js para permitir acceso solo a usuarios autenticados.",
        starterCode: `import { NextResponse } from 'next/server'

export function middleware(request) {
  // leer cookie o sesión
  // redirigir a /login si el usuario no está autenticado
  // permitir acceso en caso contrario
}

export const config = {
  matcher: ['/dashboard/:path*'],
}`,
        evaluationRubric: rubric(
          [
            "Intercepta rutas privadas con matcher coherente",
            "Redirige a login cuando falta autenticación",
            "Permite continuar la request cuando la sesión es válida",
          ],
          [
            "Middleware sirve para cortar acceso antes de llegar a la página",
            "Necesitás una condición clara para detectar autenticación",
            "Pensá el flujo completo entre cookie, middleware y destino protegido",
          ]
        ),
      },
    ],
  },
  {
    slug: "rbac",
    title: "Role-Based Access Control (RBAC)",
    order: 7,
    theory: `<h2>Role-Based Access Control (RBAC)</h2>
<p>RBAC organiza permisos alrededor de roles como <code>admin</code>, <code>teacher</code> o <code>student</code>. En vez de codificar reglas sueltas por todos lados, asociás capacidades a roles y luego roles a usuarios. Eso hace que el sistema sea más mantenible cuando crece la cantidad de pantallas, operaciones y perfiles.</p>
<p>Pero RBAC no se resuelve con un simple <code>if (role === 'admin')</code> pegado en cualquier parte. Necesitás un modelo coherente: qué permisos existen, cómo se asignan y dónde se validan. Si esa lógica queda dispersa, terminás con inconsistencias donde una ruta protege bien y otra deja pasar de más.</p>
<p>La clave es diseñar autorización como una política, no como ocurrencias aisladas. Ahí es donde RBAC se vuelve una herramienta poderosa en lugar de un parche improvisado.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la verificación de roles",
        description:
          "Completá la función para permitir acceso solo cuando el usuario tenga uno de los roles requeridos.",
        starterCode: `function hasRequiredRole(user, allowedRoles) {
  return allowedRoles.___(user.role)
}

console.log(hasRequiredRole({ role: 'teacher' }, ['admin', 'teacher']))`,
        evaluationRubric: rubric(
          [
            "Usa un método correcto para verificar pertenencia del rol",
            "Evalúa el rol del usuario contra allowedRoles",
            "Mantiene una función reutilizable para autorización",
          ],
          [
            "Pensá en métodos de arrays para saber si un valor está incluido",
            "No hace falta comparar manualmente contra cada rol",
            "La función debería devolver un booleano claro",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige la herencia de permisos",
        description:
          "Revisá la política porque un rol con más privilegios queda bloqueado por una comparación demasiado rígida.",
        starterCode: `const permissionsByRole = {
  admin: ['course:read', 'course:write', 'user:ban'],
  teacher: ['course:read', 'course:write'],
  student: ['course:read'],
}

function can(user, permission) {
  return user.role === permission
}`,
        evaluationRubric: rubric(
          [
            "Corrige la validación para comparar permiso contra la lista del rol",
            "Permite que roles con más privilegios hereden o incluyan permisos menores",
            "Mantiene separadas las nociones de role y permission",
          ],
          [
            "role no es lo mismo que permission",
            "El mapa permissionsByRole ya te muestra dónde debería buscarse",
            "Pensá en includes o en una política derivada del rol",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un sistema RBAC desde cero",
        description:
          "Implementá una política RBAC mínima con roles, permisos y una función authorize(resourceAction, user).",
        starterCode: `const rolePermissions = {
  admin: [],
  teacher: [],
  student: [],
}

function authorize(user, permission) {
  // obtener permisos del rol
  // verificar si permission está permitido
}

console.log(authorize({ role: 'student' }, 'lesson:complete'))`,
        evaluationRubric: rubric(
          [
            "Define permisos coherentes por rol dentro de rolePermissions",
            "Implementa authorize devolviendo true o false según la política",
            "Hace que la autorización dependa del permiso solicitado y no solo del nombre del rol",
          ],
          [
            "Primero modelá la matriz de permisos y después la función",
            "Un permiso como lesson:complete o user:manage ayuda a pensar acciones reales",
            "Evitá hardcodear todas las reglas dentro de authorize si ya tenés un mapa",
          ]
        ),
      },
    ],
  },
  {
    slug: "security-best-practices",
    title: "Security Best Practices",
    order: 8,
    theory: `<h2>Security Best Practices</h2>
<p>La seguridad en autenticación no depende de un solo mecanismo heroico, sino de varias defensas trabajando juntas: contraseñas hasheadas, expiración razonable, cookies seguras, rate limiting, validación de inputs, logs útiles y revocación cuando corresponde. Si una sola pieza falla, las otras deberían reducir el impacto.</p>
<p>También importa mucho dónde guardás credenciales y tokens. Un access token sensible expuesto en <code>localStorage</code> queda más cerca de cualquier XSS; secretos hardcodeados en el repositorio son una invitación al desastre; y errores verbosos en login pueden ayudar a enumerar usuarios. Seguridad real es detalle, disciplina y consistencia.</p>
<p>La mentalidad correcta no es “hacer auth que funcione”, sino “hacer auth que falle de forma segura”. Ahí aparece la diferencia entre una demo simpática y un sistema que podrías defender en producción.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa las medidas de seguridad XSS",
        description:
          "Completá la configuración para endurecer una cookie de auth y reducir exposición frente a XSS.",
        starterCode: `const authCookie = {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
  name: 'session',
  storeTokenIn: '___',
}`,
        evaluationRubric: rubric(
          [
            "Evita almacenar el token en una ubicación insegura accesible por scripts",
            "Refuerza la idea de usar cookies httpOnly para auth sensible",
            "Mantiene coherencia con una estrategia defensiva contra XSS",
          ],
          [
            "Si el objetivo es reducir exposición a XSS, no elijas localStorage",
            "La cookie ya está configurada con flags defensivos: seguí esa lógica",
            "Pensá dónde NO puede leer JavaScript del cliente",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el almacenamiento de tokens",
        description:
          "Repará este login porque persiste access y refresh tokens de forma demasiado expuesta en el navegador.",
        starterCode: `async function handleLogin(response) {
  const { accessToken, refreshToken } = await response.json()

  localStorage.setItem('accessToken', accessToken)
  localStorage.setItem('refreshToken', refreshToken)
  document.cookie = 'debug-token=' + accessToken
}`,
        evaluationRubric: rubric(
          [
            "Identifica que access y refresh tokens no deberían duplicarse en múltiples storage inseguros",
            "Propone una estrategia más segura como cookies httpOnly para tokens sensibles",
            "Reduce exposición innecesaria del token en JavaScript del cliente",
          ],
          [
            "El refresh token merece todavía más protección que el access token",
            "Guardar el mismo token en varios lugares amplía superficie de ataque",
            "Pensá en qué storage puede controlar mejor el servidor",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa rate limiting básico",
        description:
          "Escribí un rate limiter simple para bloquear intentos repetidos de login por IP o email durante una ventana corta.",
        starterCode: `const attempts = new Map()

function isBlocked(key) {
  // revisar cantidad de intentos recientes
}

function registerAttempt(key) {
  // guardar timestamp del intento
}

function clearAttempts(key) {
  // limpiar luego de login exitoso
}`,
        evaluationRubric: rubric(
          [
            "Cuenta intentos dentro de una ventana de tiempo definida",
            "Bloquea temporalmente cuando se supera el umbral permitido",
            "Limpia o reinicia el estado después de un login exitoso cuando corresponde",
          ],
          [
            "Un Map con arrays de timestamps alcanza para practicar la idea",
            "Necesitás umbral y ventana temporal, no solo un contador eterno",
            "Rate limiting ayuda a frenar brute force aunque no reemplaza otras defensas",
          ]
        ),
      },
    ],
  },
];

export async function seedAuth(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "auth-basics",
      title: "Auth",
      order: 10,
      color: "#e8473f",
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
