# docs/requirements/curriculum-syllabus.md
<!-- version: 8.0.0 | date: 2026-04-10 | feature: curriculum-syllabus | epic: Epic-2 -->

---
depends-on: curriculum-content.md (DB schema must be defined)
authority: HTML Living Standard (WHATWG 2026-04-01) · CSS Snapshot 2026 (W3C 2026-02-26) · ECMAScript 2024/ES2025
---

## Overview
Post-Epic-12 LIVE ✅ — 10 módulos activos en producción. Expansión completa del roadmap fullstack planificada para los próximos epics.

**Estado actual de producción (Supabase):**
- 10 módulos: HTML, CSS, JS, Terminal, Git, JS Avanzado, TypeScript, React, Next.js, Node.js
- 116 lecciones (12 HTML + 14 CSS + 14 JS + 8 Terminal + 10 Git + 10 JS Avanzado + 12 TypeScript + 12 React + 12 Next.js + 12 Node.js)
- 348 ejercicios (3 por lección)
- 10 capstones (1 por módulo)

**Roadmap completo:** 12 módulos · 136 lecciones × 3 exercises = 408 ejercicios · 12 capstones escalables · Challenge Hub (360 ejercicios adicionales)

v1 base: HTML(7) + CSS(7) + JS(7) = 21 lecciones. Epic-7 expandió a 5 módulos (58 lecciones). Roadmap completo: 12 módulos.

**Orden pedagógico deliberado**:
- Terminal (módulo 4) es prerequisito de Git (módulo 5) — Git se usa desde la terminal
- JS Avanzado (módulo 6) es prerequisito de TypeScript (módulo 7) — TS es un superset de JS; closures, prototipos y ES6+ deben asentar antes de tipar

Structure v1 (completado): HTML(7) + CSS(7) + JS(7) = 21 lessons × 3 exercises = 63 exercises + 3 capstones = 66 evaluable items.
**Roadmap completo — estado de módulos:**
| # | Módulo | Lecciones | Estado |
|---|---|---|---|
| 1 | HTML Basics | 12 | ✅ LIVE (Epic-7) |
| 2 | CSS Basics | 14 | ✅ LIVE (Epic-7) |
| 3 | JS Basics | 14 | ✅ LIVE (Epic-7) |
| 4 | Terminal | 8 | ✅ LIVE (Epic-7) |
| 5 | Git | 10 | ✅ LIVE (Epic-7) |
| 6 | JS Avanzado | 10 | ✅ LIVE (Epic-8) |
| 7 | TypeScript | 12 | ✅ LIVE (Epic-9) |
| 8 | React | 12 | ✅ LIVE (Epic-10) |
| 9 | Next.js | 12 | ✅ LIVE (Epic-11) |
| 10 | Node.js | 12 | ✅ LIVE (Epic-12) |
| 11 | Databases | 10 | 🔲 Planeado |
| 12 | Auth | 8 | 🔲 Planeado |

---

# MODULE 1 — HTML (6 lessons)
Standard: HTML Living Standard (WHATWG, 2026-04-01)
Reference: https://html.spec.whatwg.org · https://developer.mozilla.org/en-US/docs/Web/HTML
Slug: html | Color: #e34c26

---

## HTML-L1: Estructura del Documento
Slug: estructura-del-documento | Concepts: 10
Concepts: <!DOCTYPE html> · <html lang> · <head> · <meta charset="UTF-8"> · <meta name="viewport"> · <title> · <body> · HTML comments · lang attribute · Quirks mode

Learning objectives:
- Understand what HTML is and how the browser parses it
- Write a valid HTML document skeleton from memory

Theory summary: What HTML is (structure language, not programming), browser parsing order, DOCTYPE prevents quirks mode, head vs. body purpose. One complete minimal example.

### Exercise 1 — COMPLETE_PARTIAL: "Completa la estructura básica"
Starter: Page with missing charset, wrong lang, empty title.
Rubric: DOCTYPE correct · html[lang] present · meta charset in head · non-empty title · body has child

### Exercise 2 — DEBUG_CODE: "Encuentra los errores de estructura"
Bugs: (1) head not closed, (2) body before head, (3) meta charset inside body.
Rubric: All 3 bugs fixed, correct order DOCTYPE→html→head→body

### Exercise 3 — BUILD_FROM_SCRATCH: "Tu primera página HTML"
Build a valid HTML page: DOCTYPE, title, h1 with your name, p describing yourself.
Rubric: Valid structure · non-empty title · h1 present · p present · no unclosed tags

---

## HTML-L2: Texto y Semántica
Slug: texto-y-semantica | Concepts: 9
Concepts: h1-h6 · p · strong · em · span · blockquote · br · hr · Heading hierarchy

Learning objectives:
- Use heading hierarchy correctly
- Mark up text with strong, em, blockquote

Theory summary: Semantic HTML gives meaning not just appearance. strong = important, em = emphasis. Heading hierarchy matters for screen readers and SEO.

### Exercise 1 — COMPLETE_PARTIAL: "Completa el artículo"
Starter: Article with placeholders for h2, strong, em, blockquote.
Rubric: h2 present · strong used · em used · blockquote has content

### Exercise 2 — DEBUG_CODE: "Corrige los errores semánticos"
Bugs: (1) h3 as first heading (skips h1/h2), (2) <b> instead of <strong>, (3) <i> instead of <em>, (4) <br> for paragraph spacing.
Rubric: All 4 semantic issues corrected

### Exercise 3 — BUILD_FROM_SCRATCH: "Mi presentación personal"
Write intro section: h1 name, h2 subheading, p with strong and em, blockquote of a phrase.
Rubric: All 4 elements present · correct nesting · valid hierarchy

---

## HTML-L3: Listas y Navegación
Slug: listas-y-navegacion | Concepts: 9
Concepts: ul · ol · li · a href · target="_blank" · rel="noopener noreferrer" · nav · Absolute/relative URLs · Nested lists

Learning objectives:
- Create ordered and unordered lists
- Build accessible navigation with links

Theory summary: Every nav menu is a ul with a inside li. rel="noopener noreferrer" on target="_blank" is a security requirement, not optional.

### Exercise 1 — COMPLETE_PARTIAL: "Completa el menú de navegación"
Starter: nav > ul with empty li items and empty href.
Rubric: 3+ li items with text · each has a[href] · at least 1 is a real or #section URL

### Exercise 2 — DEBUG_CODE: "Corrige el menú roto"
Bugs: (1) ol used for nav, (2) a[target="_blank"] missing rel, (3) li directly in div, (4) ul nested outside li.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Menú de navegación"
Build nav > ul with links to 4 sections. One opens in new tab with correct rel.
Rubric: nav > ul > 4 li > a · 1 target="_blank" with rel="noopener noreferrer"

---

## HTML-L4: Imágenes y Medios
Slug: imagenes-y-medios | Concepts: 6
Concepts: img[src alt width height loading="lazy"] · figure · figcaption · Decorative vs informative alt · Aspect ratio · loading="eager"

Learning objectives:
- Embed images with alt, width, height, loading="lazy"
- Use figure/figcaption for captioned media

Theory summary: Every image needs alt. Informative images get descriptive alt; decorative images get alt="" (empty, not absent). loading="lazy" defers off-screen images.

### Exercise 1 — COMPLETE_PARTIAL: "Completa las imágenes"
Starter: figure block with img missing alt, width/height, empty figcaption.
Rubric: alt descriptive · width/height set · figcaption has text

### Exercise 2 — DEBUG_CODE: "Corrige los problemas de imágenes"
Bugs: (1) img with no alt at all, (2) decorative image via img instead of CSS, (3) figcaption before img, (4) loading="eager" on below-fold image.
Rubric: All 4 corrected

### Exercise 3 — BUILD_FROM_SCRATCH: "Mi galería de proyectos"
3 figure blocks, each with img (picsum.photos, descriptive alt, loading=lazy) + figcaption.
Rubric: 3 figures · img with alt + loading=lazy · figcaption present per figure

---

## HTML-L5: Estructura Semántica
Slug: estructura-semantica | Concepts: 8
Concepts: header · nav · main · section · article · aside · footer · Landmark elements

Learning objectives:
- Build a full semantic page layout using landmark elements
- Understand how screen readers use landmarks

Theory summary: Landmark elements (header, main, nav, footer) give browsers and assistive technologies a semantic map of the page. main appears only once. section needs a heading.

### Exercise 1 — COMPLETE_PARTIAL: "Reemplaza los divs"
Starter: div#header, div#content, div#sidebar, div#footer structure.
Rubric: All 4 divs replaced with correct semantic elements

### Exercise 2 — DEBUG_CODE: "Corrige la estructura semántica"
Bugs: (1) main used twice, (2) section with no heading, (3) article inside header, (4) footer inside main.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Estructura de mi portfolio"
Build complete page with header, nav, main (2 sections), aside, footer. Each section has a heading.
Rubric: All 5 landmarks present · main has 2 sections · each section has a heading · nav in header

---

## HTML-L6: Formularios
Slug: formularios | Concepts: 10
Concepts: form[action method] · input[type="text|email|password|checkbox|radio"] · label[for] · button[type] · textarea · select/option · required · minlength · maxlength · fieldset/legend

Learning objectives:
- Create accessible forms with properly associated labels
- Apply client-side validation attributes

Theory summary: Every input must have a label[for] paired by id. Placeholder is NOT a substitute for a label. button without type defaults to type="submit" — always set it explicitly.

### Exercise 1 — COMPLETE_PARTIAL: "Completa el formulario"
Starter: Form with inputs but no labels and no required attributes.
Rubric: Every input paired with label[for/id] · required on name and email · button type="submit"

### Exercise 2 — DEBUG_CODE: "Corrige el formulario roto"
Bugs: (1) input no label, (2) button no type inside form, (3) select with no default option, (4) textarea with only placeholder and no label.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Formulario de contacto"
Build contact form inside main > section: name (text, required), email (email, required), message (textarea, minlength=10), subject (select, 3 options), submit button.
Rubric: All fields · every input has label · required on name+email · textarea minlength=10 · button type=submit

---

## HTML Capstone: Mi Página de Presentación
Slug: capstone-html
Brief: Complete personal page combining all HTML module concepts.
Technical requirements:
- All landmark elements: header, nav, main (≥2 sections), aside, footer
- Nav with ≥3 links
- ≥1 figure with img (alt + loading=lazy) + figcaption
- "Sobre mí" section: headings, p, strong, em
- "Habilidades" section with a list
- Contact form: name, email, message, submit (all with labels)

Gemini rubric (pass = ≥7/8):
[ ] All landmarks present and correctly used
[ ] Valid heading hierarchy (no skips)
[ ] Nav has ul > li > a structure
[ ] ≥1 figure with img (alt + loading=lazy) + figcaption
[ ] All inputs have associated labels
[ ] Form has name + email + textarea + submit
[ ] No deprecated elements (b, i, center, font)
[ ] Consistent indentation (2 or 4 spaces)

---

# MODULE 2 — CSS (8 lessons)
Standard: CSS Snapshot 2026 (W3C, published 2026-02-26)
Reference: https://www.w3.org/TR/css-2026 · https://developer.mozilla.org/en-US/docs/Web/CSS
Slug: css | Color: #264de4

---

## CSS-L1: Selectores y Cascada
Slug: selectores-y-cascada | Concepts: 11
Concepts: element · .class · #id · Descendant A B · Child A>B · :hover · :first-child · :last-child · :nth-child(n) · Specificity · !important (when NOT to use)

### Exercise 1 — COMPLETE_PARTIAL: "Escribe los selectores"
Starter: HTML with classes and IDs set; CSS with /* SELECTOR HERE */ gaps.
Rubric: All 5 selectors correct

### Exercise 2 — DEBUG_CODE: "Resuelve los conflictos de especificidad"
Bugs: (1) ID selector where class intended (too specific), (2) a:hover overridden by more specific nav a, (3) :first-child vs :first-of-type confusion.
Rubric: All 3 specificity issues resolved

### Exercise 3 — BUILD_FROM_SCRATCH: "Estiliza el menú de navegación"
Style nav from HTML-L3: background on nav, a color + text-decoration:none, a:hover with color change.
Rubric: nav bg · a color + no underline · a:hover with color + underline

---

## CSS-L2: El Modelo de Caja
Slug: modelo-de-caja | Concepts: 11
Concepts: margin · padding · border · border-radius · box-sizing:border-box · width · height · max-width · display:block|inline|inline-block|none · overflow · box-shadow

### Exercise 1 — COMPLETE_PARTIAL: "Completa la tarjeta"
Starter: Card with gaps for padding, border, border-radius, box-sizing.
Rubric: All gaps filled · box-sizing:border-box on * selector

### Exercise 2 — DEBUG_CODE: "Corrige los problemas del modelo de caja"
Bugs: (1) width wider than container (no box-sizing), (2) margin:auto not centering (no width), (3) display:inline needs height (should be inline-block), (4) negative margin unintended overlap.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Tarjeta de perfil"
.card: box-sizing globally, width 300px, centered, padding 24px, 1px solid border, border-radius 12px, box-shadow.
Rubric: All properties · centered with margin:auto · global box-sizing reset

---

## CSS-L3: Tipografía
Slug: tipografia | Concepts: 9
Concepts: font-family (stack) · font-size (rem/em) · font-weight · font-style · line-height · letter-spacing · text-align · text-decoration · text-transform

### Exercise 1 — COMPLETE_PARTIAL: "Completa los estilos de texto"
Starter: Typography rules with missing values.
Rubric: font-family with fallback · rem size · unitless line-height · correct text props

### Exercise 2 — DEBUG_CODE: "Corrige los errores tipográficos"
Bugs: (1) font-size:10px on html (breaks rem), (2) line-height:1px (should be unitless 1.6), (3) font-family no fallback, (4) text using px when em/rem appropriate.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Tipografía de un artículo"
Style h1, h2, p with font-family (2 groups: heading/body), rem sizes, 1.5+ line-height, proper weights.
Rubric: 2 font groups · rem sizes · line-height ≥1.5 · heading/body weights distinct

---

## CSS-L4: Colores y Variables CSS
Slug: colores-y-variables | Concepts: 8
Concepts: color · background-color · opacity · --variable (CSS custom properties) · var() · hex · rgb() · hsl()

### Exercise 1 — COMPLETE_PARTIAL: "Define el sistema de colores"
Starter: :root with 4 empty --color-* variables; rules using var() with no values.
Rubric: All 4 variables defined with valid colors · var() calls work

### Exercise 2 — DEBUG_CODE: "Corrige las variables CSS"
Bugs: (1) var(--undefined-var) with no fallback, (2) CSS variable defined in wrong scope (not :root), (3) rgba used for opacity when variable would be cleaner, (4) #fff hardcoded where --color-bg should be used.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Sistema de diseño con variables"
Define :root with --color-primary, --color-secondary, --color-text, --color-bg. Apply only via var() to header, .card, button.
Rubric: 4 variables defined · all color props use var() · 3 components visible

---

## CSS-L5: Posicionamiento
Slug: posicionamiento | Concepts: 6
Concepts: position:static|relative|absolute|fixed|sticky · top/right/bottom/left · z-index · Containing block · overflow:hidden stacking context

### Exercise 1 — COMPLETE_PARTIAL: "Posiciona el badge"
Starter: Card with .badge that should sit top-right; all position props missing.
Rubric: card position:relative · badge position:absolute · top and right set

### Exercise 2 — DEBUG_CODE: "Corrige el posicionamiento"
Bugs: (1) absolute element not positioned (parent missing relative), (2) z-index on position:static element, (3) fixed header scrolling (should be fixed), (4) sticky not working (parent has overflow:hidden).
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Header fijo y overlay"
Fixed header (full width, z-index), main with padding-top to avoid overlap, .overlay covering viewport (position:fixed, inset:0, display:none).
Rubric: header fixed + z-indexed · main padding-top · overlay covers viewport correctly

---

## CSS-L6: Flexbox
Slug: flexbox | Concepts: 10
Concepts: display:flex · flex-direction · justify-content · align-items · align-self · gap · flex-wrap · flex-grow · flex-shrink · flex-basis · flex:1

### Exercise 1 — COMPLETE_PARTIAL: "Añade Flexbox al nav y las cards"
Starter: .nav and .cards with no flex props.
Rubric: Both have display:flex · nav has justify-content+gap · cards have flex-wrap:wrap+gap

### Exercise 2 — DEBUG_CODE: "Corrige los errores de Flexbox"
Bugs: (1) align-items and justify-content swapped, (2) explicit flex-wrap:nowrap causing overflow, (3) align-self on parent instead of child, (4) flex-basis:auto on fixed-width item.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Layout de cards responsivo"
.container with 4 .card children: flex-wrap, flex:1, min-width:200px, gap:16px, justify-content:center.
Rubric: flex-wrap:wrap · gap:16px · flex:1 + min-width · container centered

---

## CSS-L7: Media Queries y Responsive
Slug: media-queries-responsive | Concepts: 8
Concepts: @media(min-width) · Mobile-first · min-width · max-width · Breakpoints · vw/vh units · prefers-reduced-motion · Fluid typography

### Exercise 1 — COMPLETE_PARTIAL: "Añade breakpoints"
Starter: Single-column layout with gaps for @media rules.
Rubric: 2 breakpoints added (768px, 1024px) · layout changes at each · mobile-first order

### Exercise 2 — DEBUG_CODE: "Corrige el responsive roto"
Bugs: (1) max-width used (desktop-first, should be min-width), (2) px units inside @media for font-size (should be rem), (3) media query duplicates override canceling each other, (4) missing :root font-size causing rem calc failure.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Layout responsivo completo"
1-column on mobile, 2-column ≥768px, 3-column ≥1024px. Cards 100% width on mobile. gap:16px.
Rubric: 3 column states correct · gap present · font-size responsive · min-width breakpoints

---

## CSS-L8: CSS Grid
Slug: css-grid | Concepts: 9
Concepts: display:grid · grid-template-columns · grid-template-rows · gap · grid-column · grid-row · repeat() · fr · minmax() · auto-fill/auto-fit

### Exercise 1 — COMPLETE_PARTIAL: "Completa el grid de 3 columnas"
Starter: 3-column layout (sidebar + main + aside) with missing column defs and gaps.
Rubric: grid-template-columns with 3 columns (e.g. 200px 1fr 200px) · gap set · items in correct areas

### Exercise 2 — DEBUG_CODE: "Corrige el grid roto"
Bugs: (1) grid-column:1/5 on 3-column grid (exceeds), (2) fr inside inline element (no sizing context), (3) gap on grid items instead of container, (4) grid-row used where grid-column intended.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Portfolio grid responsivo"
.portfolio using repeat(auto-fit, minmax(240px, 1fr)), gap:24px. Each .project-card has title and description.
Rubric: auto-fit with minmax · gap:24px · 1-col on narrow / multi-col on wide · cards have content

---

## CSS Capstone: Estiliza Tu Página de Presentación
Slug: capstone-css
Brief: Full CSS styling for the HTML Capstone page (or equivalent structure).
Technical requirements:
- CSS custom properties on :root (≥4 variables)
- Universal box-sizing:border-box reset
- Font stacks (heading + body groups)
- Flexbox for nav
- CSS Grid for projects section
- Hover transitions on interactive elements
- Fixed header (position:fixed + padding-top on main)
- Responsive: 1-col mobile, multi-col ≥768px

Gemini rubric (pass = ≥7/8):
[ ] CSS variables defined on :root, used for all colors (no hardcoded hex in rules)
[ ] Universal box-sizing reset present
[ ] Header fixed, main has padding-top
[ ] Nav uses Flexbox with gap
[ ] Projects section uses CSS Grid
[ ] Hover transitions with transition property
[ ] At least 1 media query (min-width:768px)
[ ] Font stacks with fallbacks on all font-family

---

# MODULE 3 — JAVASCRIPT (7 lessons)
Standard: ECMAScript 2024 (ECMA-262) + ES2025 select features
Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript · https://tc39.es/ecma262
Note: ES2026 features (Temporal, using/await using) are out of scope.
Slug: javascript | Color: #f7df1e

---

## JS-L1: Variables, Tipos y Operadores
Slug: variables-tipos-operadores | Concepts: 10
Concepts: let · const · var (why avoid) · string · number · boolean · null · undefined · typeof · Template literals

### Exercise 1 — COMPLETE_PARTIAL: "Corrige las declaraciones"
Starter: 6 variable declarations with wrong keyword or type, string concatenation instead of template literals.
Rubric: All var replaced with const/let · template literals used · correct types

### Exercise 2 — DEBUG_CODE: "Corrige los problemas de variables"
Bugs: (1) var used ×3, (2) == instead of ===, (3) null/undefined confusion, (4) number stored as string causing NaN.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Calculadora de bienvenida"
const nombre, const anio, let edad = anio - birthYear. Template literal message. Display in DOM via textContent.
Rubric: const/let (no var) · edad as number · template literal · textContent to display

---

## JS-L2: Control de Flujo
Slug: control-de-flujo | Concepts: 7
Concepts: if · else if · else · switch · Ternary · Truthy/falsy · || && !

### Exercise 1 — COMPLETE_PARTIAL: "Completa la función getGrade"
Starter: getGrade(score) with if(score>=90) but missing else-if/else and ternary.
Rubric: All branches correct (90→A, 80→B, 70→C, else→F) · ternary returns pass/fail

### Exercise 2 — DEBUG_CODE: "Corrige el control de flujo"
Bugs: (1) if(user = "admin") assignment not comparison, (2) switch with missing break (fall-through), (3) == null check catching undefined, (4) ternary with side effects.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Clasificador de edades"
clasificarEdad(edad): <18→Menor, 18-29→Joven adulto, 30-59→Adulto, ≥60→Senior. Ternary for vote check. Display both in DOM.
Rubric: All 4 ranges correct · ternary for vote · both displayed via textContent

---

## JS-L3: Funciones
Slug: funciones | Concepts: 8
Concepts: Function declaration · Function expression · Arrow function · Parameters · Default params · return · Block scope · Hoisting
(Note: Closures in theory as preview only — not in exercises)

### Exercise 1 — COMPLETE_PARTIAL: "3 formas de escribir la misma función"
Starter: Declaration stub, expression stub, arrow stub — all with empty bodies.
Rubric: All 3 syntaxes correct · all produce same output · arrow uses implicit return

### Exercise 2 — DEBUG_CODE: "Corrige los errores de funciones"
Bugs: (1) arrow with braces but no return, (2) calling function expression before declaration, (3) var leaking scope (should be let), (4) default param after non-default.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Fábrica de saludos"
crearSaludo(idioma="es") returns another function (closure factory). 3 greeters (es/en/fr). Display results in DOM.
Rubric: Outer returns inner function · default param used · 3 languages work · DOM display

---

## JS-L4: Arrays
Slug: arrays | Concepts: 9
Concepts: [] · .push() .pop() · .map() · .filter() · .find() · .forEach() · .length · .includes() · Array spread [...arr]

### Exercise 1 — COMPLETE_PARTIAL: "Completa las operaciones de arrays"
Starter: Array of 5 {nombre, nota} objects; map/filter/find placeholders.
Rubric: map extracts names · filter returns nota≥60 · find returns first nota≥90

### Exercise 2 — DEBUG_CODE: "Corrige los errores con arrays"
Bugs: (1) .push() result assigned to variable (returns length not array), (2) .map() used when .forEach() needed (result ignored), (3) wrong array method mutating original when new array needed, (4) spread on non-array.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Gestor de tareas (data layer)"
tareas = []. agregarTarea(texto) adds {id:Date.now(), texto, completada:false}. completarTarea(id) uses map (immutable). filtrarPendientes() uses filter. Display task count in DOM.
Rubric: All 3 functions work · map returns new array (no mutation) · DOM count displayed

---

## JS-L5: Objetos y Destructuring
Slug: objetos-destructuring | Concepts: 10
Concepts: {} · Dot/bracket access · Object.keys() .values() .entries() · Destructuring {x,y} · Spread {...obj} · Rest params · ?? (nullish coalescing) · ?. (optional chaining) · Object methods · JSON.stringify/parse

### Exercise 1 — COMPLETE_PARTIAL: "Completa las operaciones con objetos"
Starter: Object operations with gaps for destructuring, spread, and Object.keys.
Rubric: Destructuring used correctly · spread creates new object · Object.keys returns array

### Exercise 2 — DEBUG_CODE: "Corrige los errores con objetos"
Bugs: (1) property with wrong case (typo), (2) JSON.stringify missing on localStorage.setItem, (3) optional chaining ?. missing causing TypeError, (4) object spread used on array (should be array spread).
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Perfil de usuario"
Create user object. Destructure name and email. Use ?. for optional address.city. Spread to create updated copy. Serialize to JSON and display in DOM.
Rubric: Object created · destructuring used · ?. present · spread creates new obj · JSON.stringify in display

---

## JS-L6: DOM y Eventos
Slug: dom-eventos | Concepts: 12
Concepts: querySelector · querySelectorAll · textContent · classList.add/remove/toggle · style · createElement · appendChild · remove() · addEventListener · e.target · e.preventDefault() · Event delegation

### Exercise 1 — COMPLETE_PARTIAL: "Conecta los eventos"
Starter: HTML with 3 interactive elements; JS with querySelector stubs and empty callbacks.
Rubric: All 3 elements selected · all 3 callbacks update DOM correctly

### Exercise 2 — DEBUG_CODE: "Corrige los errores de DOM"
Bugs: (1) innerHTML with user input (XSS — should be textContent), (2) querySelectorAll result used with single addEventListener, (3) event listeners in loop causing duplicates, (4) e.preventDefault() on non-form click.
Rubric: All 4 fixed (XSS fix required)

### Exercise 3 — BUILD_FROM_SCRATCH: "Lista de tareas (UI)"
UI for task manager from L4: input+button adds tasks (createElement, not innerHTML), click task toggles "completada" class, delete button removes from DOM. Event delegation on list container. Counter updates on change.
Rubric: createElement used (no innerHTML for user data) · event delegation · classList.toggle · counter updates

---

## JS-L7: Asincronismo
Slug: asincronismo | Concepts: 8
Concepts: setTimeout · Promise · async/await · try/catch · fetch() · .json() · .then()/.catch() · Event loop (concept)
(Note: localStorage is in the Capstone — not in this lesson)

### Exercise 1 — COMPLETE_PARTIAL: "Completa la función async"
Starter: fetchUsuario(id) calling jsonplaceholder but missing await, try/catch, DOM display.
Rubric: await present · try/catch wraps fetch · DOM shows name+email

### Exercise 2 — DEBUG_CODE: "Corrige los errores async"
Bugs: (1) async function with no await (returns Promise not value), (2) .json() not awaited, (3) empty catch (errors swallowed), (4) fetch without error handling on 404.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Mini buscador de usuarios"
Input+button. On click, fetch jsonplaceholder/users?id=N. Show loading state. Display name+email+company. Show error if fetch fails.
Rubric: async/await + try/catch · loading state shown/hidden · DOM shows 3 fields · error state handled

---

## JS Capstone: Mi App de Tareas
Slug: capstone-javascript
Brief: Full interactive task manager combining all 7 JS lessons.

Progressive thread note:
- L4 created the data layer (agregarTarea, completarTarea, filtrarPendientes)
- L6 created the DOM UI (event delegation, createElement)
- This capstone connects both and adds persistence + filtering

Technical requirements:
- Add tasks via input+button
- Toggle complete; delete tasks
- 3 filter buttons: All / Pending / Completed
- Counter: "X tareas · Y pendientes · Z completadas"
- localStorage persistence (save on change, load on init)
- On init: if localStorage empty, fetch 3 seed tasks from jsonplaceholder/todos?_limit=3
- No innerHTML with user data (use createElement/textContent)

Gemini rubric (pass = ≥7/8):
[ ] Add task: creates {id, texto, completada} object, renders via createElement
[ ] Complete toggle: immutable update (map) + re-render
[ ] Delete: filter + re-render
[ ] 3 filter buttons show correct subsets
[ ] Counter updates on every change
[ ] localStorage: saves on change, loads on init
[ ] No innerHTML with user-provided content (XSS prevention)
[ ] Async fetch fallback when localStorage empty

---

## Proyecto Progresivo: App de Tareas

JS-L4 → JS-L6 → JS Capstone form a connected learning thread:
- L4 (Arrays): Data layer — tareas array, 3 functions
- L6 (DOM): UI layer — event delegation, render, toggle, delete
- Capstone: Integration — filters, counter, localStorage, fetch fallback

IDE behavior: When Mario opens L6 having completed L4, the IDE should offer "Cargar código de L4 como base" to continue building on his data layer.

---

# CHALLENGE HUB

Sistema de ejercicios adicionales por módulo con 3 niveles de dificultad. Disponible únicamente después de aprobar el capstone del módulo correspondiente.

## Estructura por Módulo

### Nivel Junior (10 ejercicios)
Conceptos del módulo aplicados en contextos simples y acotados. Un concepto por ejercicio.
- Desbloqueo: al aprobar el capstone del módulo
- Progresión al siguiente nivel: completar ≥7/10 ejercicios

### Nivel Mid (10 ejercicios)
Combinación de múltiples conceptos del módulo. Casos reales de desarrollo.
- Desbloqueo: al completar ≥7/10 ejercicios Junior
- Progresión al siguiente nivel: completar ≥7/10 ejercicios

### Nivel Senior (10 ejercicios)
Problemas complejos, optimización, edge cases, integración con módulos previos.
- Desbloqueo: al completar ≥7/10 ejercicios Mid

## Evaluación
Cada ejercicio del Challenge Hub usa el mismo sistema de evaluación AI (Gemini 3.1 Pro + rubric JSON) que los ejercicios de lecciones.

## Cobertura
10 módulos × 30 ejercicios = 300 ejercicios adicionales totales.

---

# CAPSTONE ESCALABLE — El Proyecto Progresivo

Todos los capstones construyen sobre el mismo proyecto. Mario no empieza desde cero cada módulo — continúa y mejora lo que ya construyó.

| Módulo | Capstone | Qué agrega |
|---|---|---|
| HTML | Mi Página Personal | Página personal en HTML puro: estructura semántica completa |
| CSS | Estiliza Tu Página | Misma página + estilos CSS completos, variables, grid, responsive |
| JavaScript | Mi App de Tareas | Misma página + interactividad JS + localStorage + fetch |
| Terminal | Mi Entorno de Trabajo | Setup completo del entorno de desarrollo desde cero |
| Git | Proyecto Versionado | Proyecto JS con historial Git limpio, commits atómicos, branches |
| JS Avanzado | Refactor Arquitectural | Mismo proyecto refactorizado: módulos, patrones, funciones puras |
| TypeScript | Migración a TypeScript | Proyecto JS migrado a TypeScript estricto, tipos en todo |
| React | App React | Proyecto reescrito como app React con hooks, componentes, routing |
| Next.js | App Next.js | App React migrada a Next.js con App Router, SSR, server actions |
| Node.js | API REST | API REST backend (Express) para servir datos a la app |
| Databases | Persistencia Real | Datos reales con Prisma + Supabase PostgreSQL |
| Auth | Login Completo | Sistema de autenticación, sesiones, rutas protegidas, roles |

---

# MODULE 4 — TERMINAL (8 lecciones)
Standard: POSIX + Bash 5 + Zsh
Reference: https://www.gnu.org/software/bash/manual · https://tldr.sh
Slug: terminal-basics | Color: #2d2d2d
Epic: Epic-7

> **Prerequisito de Git**: Git se ejecuta desde la terminal. Sin dominar navegación, rutas y procesos, los comandos de Git son recetas vacías.

---

## TERM-L1: ¿Qué es la Terminal?
Slug: que-es-la-terminal | Concepts: 6
Concepts: shell vs terminal vs consola · bash vs zsh · prompt · stdin/stdout/stderr · por qué usar la terminal · terminal en macOS/Linux/Windows (WSL)

Learning objectives:
- Entender la diferencia entre shell, terminal y consola
- Abrir y configurar una terminal en cualquier SO

### Exercise 1 — COMPLETE_PARTIAL: "Identifica los componentes del prompt"
Starter: Prompt con usuario, hostname y directorio — completar qué representa cada parte.
Rubric: usuario correcto · hostname correcto · directorio correcto · símbolo $ identificado

### Exercise 2 — DEBUG_CODE: "Corrige los comandos rotos"
Bugs: (1) mayúsculas en comando (Linux case-sensitive), (2) espacio en ruta sin comillas, (3) flag con guión simple donde corresponde doble, (4) comando de Windows (dir) en Linux.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Tu primer script de bienvenida"
Escribir comando que imprima nombre completo, fecha actual y directorio actual en 3 líneas separadas.
Rubric: echo o printf correcto · date funciona · pwd correcto · 3 líneas de salida

---

## TERM-L2: Navegación del Sistema de Archivos
Slug: navegacion-sistema-archivos | Concepts: 7
Concepts: pwd · ls · ls -la · cd · cd .. · cd ~ · rutas absolutas vs relativas · tab completion · historial (↑↓)

Learning objectives:
- Navegar el sistema de archivos con confianza
- Entender la diferencia entre rutas absolutas y relativas

### Exercise 1 — COMPLETE_PARTIAL: "Completa los comandos de navegación"
Starter: Secuencia de navegación con gaps para pwd, ls, cd.
Rubric: pwd devuelve ruta · ls lista archivos · cd cambia directorio correctamente

### Exercise 2 — DEBUG_CODE: "Corrige la navegación"
Bugs: (1) cd /home/user/proyecto cuando está en ~/proyecto (ruta innecesariamente absoluta), (2) ls sin -a omite dotfiles, (3) cd.. sin espacio (error de sintaxis), (4) cd a directorio inexistente sin verificar.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Explorar un directorio"
Secuencia: ir al home, listar archivos ocultos, entrar a un directorio, mostrar ruta actual, volver atrás.
Rubric: ~ como home · -la para ocultos · cd correcto · pwd · cd .. funciona

---

## TERM-L3: Archivos y Directorios
Slug: archivos-y-directorios | Concepts: 8
Concepts: mkdir · mkdir -p · touch · cp · mv · rm · rm -rf (peligros) · tree (estructura visual)

Learning objectives:
- Crear, copiar, mover y eliminar archivos y directorios
- Entender los riesgos de rm -rf

### Exercise 1 — COMPLETE_PARTIAL: "Crea la estructura de un proyecto"
Starter: Estructura de carpetas esperada; comandos con gaps para mkdir y touch.
Rubric: Estructura correcta · mkdir -p para rutas anidadas · touch crea archivos vacíos

### Exercise 2 — DEBUG_CODE: "Corrige las operaciones de archivos"
Bugs: (1) rm archivo.txt cuando debería ser rm -r directorio, (2) cp sin -r en directorio, (3) mv sobreescribe sin advertencia (flag -i), (4) mkdir anidado sin -p falla.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Estructura de proyecto web"
Crear: proyecto-web/ con index.html, css/styles.css, js/app.js, assets/img/ usando solo comandos de terminal.
Rubric: Estructura exacta · mkdir -p para anidados · touch para archivos · tree muestra resultado

---

## TERM-L4: Lectura y Búsqueda
Slug: lectura-y-busqueda | Concepts: 7
Concepts: cat · less · head · tail · grep · grep -r · find · | (pipe) · > y >> (redirección)

Learning objectives:
- Leer y buscar contenido en archivos desde la terminal
- Usar pipes para combinar comandos

### Exercise 1 — COMPLETE_PARTIAL: "Busca en los archivos"
Starter: Directorio con varios archivos; gaps para grep y find.
Rubric: grep encuentra texto · find localiza archivo · pipe encadena correctamente

### Exercise 2 — DEBUG_CODE: "Corrige los comandos de búsqueda"
Bugs: (1) grep sin -i para búsqueda case-insensitive, (2) find sin -name entre comillas, (3) > sobreescribe cuando debería ser >>, (4) cat archivo | grep cuando grep archivo es suficiente (UUOC).
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Log analyzer básico"
Leer un archivo de logs, filtrar líneas con "ERROR", guardar resultado en errors.txt, mostrar cantidad de errores encontrados.
Rubric: grep filtra ERRORs · > guarda en archivo · wc -l cuenta líneas · output correcto

---

## TERM-L5: Permisos y Procesos
Slug: permisos-y-procesos | Concepts: 7
Concepts: chmod · chown · ls -la (permisos) · rwx notation · ps · ps aux · kill · & (background) · Ctrl+C / Ctrl+Z

Learning objectives:
- Leer e interpretar permisos de archivos
- Gestionar procesos básicos

### Exercise 1 — COMPLETE_PARTIAL: "Configura permisos"
Starter: Script con permisos incorrectos; gaps para chmod.
Rubric: chmod +x para ejecutable · permisos correctos en resultado · ls -la muestra cambio

### Exercise 2 — DEBUG_CODE: "Corrige los permisos"
Bugs: (1) chmod 777 (demasiado permisivo), (2) script sin +x intentado ejecutar, (3) chown con usuario inexistente, (4) kill sin PID correcto.
Rubric: All 4 fixed con principio de mínimo privilegio

### Exercise 3 — BUILD_FROM_SCRATCH: "Script ejecutable"
Crear script.sh con echo, darle permisos de ejecución, ejecutarlo, verificar que corre en background con &.
Rubric: script creado · chmod +x · ./script.sh ejecuta · & lo pone en background

---

## TERM-L6: Variables de Entorno
Slug: variables-de-entorno | Concepts: 6
Concepts: export · $VAR · .env files · env · PATH · por qué no hardcodear secrets · printenv

Learning objectives:
- Crear y usar variables de entorno
- Entender el PATH y cómo funciona la resolución de comandos

### Exercise 1 — COMPLETE_PARTIAL: "Define variables de entorno"
Starter: Script con variables hardcodeadas; gaps para export y $VAR.
Rubric: export correcto · $VAR usado en lugar de valor · printenv muestra variable

### Exercise 2 — DEBUG_CODE: "Corrige las variables"
Bugs: (1) variable sin export (no disponible en subproceso), (2) $PATH sobreescrito (no extendido), (3) espacio alrededor de = en asignación, (4) secret hardcodeado en script.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Configuración de proyecto"
Definir PORT, DB_URL y APP_NAME como variables de entorno, usarlas en un script que las imprima con formato, agregar al .env.example (sin valores reales).
Rubric: 3 variables definidas · usadas con $VAR · .env.example sin secrets · formato correcto

---

## TERM-L7: Package Managers y Node en Terminal
Slug: package-managers-node-terminal | Concepts: 6
Concepts: node · npm · npx · node --version · npm install · npm run · which · nvm (concepto)

Learning objectives:
- Ejecutar Node.js y npm desde la terminal con confianza
- Entender qué hace cada comando antes de ejecutarlo

### Exercise 1 — COMPLETE_PARTIAL: "Configura un proyecto Node"
Starter: Directorio vacío; secuencia de comandos con gaps para inicializar y ejecutar.
Rubric: npm init correcto · npm install instala dependencia · npm run ejecuta script

### Exercise 2 — DEBUG_CODE: "Corrige el setup de Node"
Bugs: (1) npm install -g cuando debería ser local, (2) npx donde node alcanza, (3) script en package.json con ruta incorrecta, (4) node_modules commiteado (falta .gitignore).
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Setup completo de proyecto"
Inicializar npm, instalar una dependencia (p.ej. chalk), crear script "start" en package.json, agregar node_modules al .gitignore, ejecutar con npm start.
Rubric: package.json correcto · dependencia instalada · script funciona · .gitignore presente

---

## TERM-L8: Terminal en el Flujo de Trabajo Real
Slug: terminal-flujo-trabajo | Concepts: 6
Concepts: alias · .bashrc/.zshrc · tmux/zellij (concepto) · ssh (concepto) · comandos encadenados (&&, ||) · historia del comando (Ctrl+R)

Learning objectives:
- Personalizar la terminal para un flujo eficiente
- Usar operadores lógicos para encadenar comandos

### Exercise 1 — COMPLETE_PARTIAL: "Encadena los comandos"
Starter: Secuencia de operaciones con gaps para &&, ||, ; .
Rubric: && solo ejecuta si anterior OK · || ejecuta si anterior falla · ; siempre ejecuta

### Exercise 2 — DEBUG_CODE: "Corrige el flujo de trabajo"
Bugs: (1) ; donde debería ser && (continúa aunque falle), (2) alias con espacio (inválido), (3) source ~/.bashrc no ejecutado después de editar, (4) comando largo sin \ para multilínea.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Aliases productivos"
Definir 3 aliases útiles en ~/.bashrc o ~/.zshrc (p.ej. ll="ls -la", gs="git status", dev="npm run dev"), aplicarlos con source, verificar que funcionan.
Rubric: 3 aliases creados · sintaxis correcta · source aplicado · aliases funcionan

---

## Terminal Capstone: Mi Entorno de Trabajo
Slug: capstone-terminal
Brief: Configurar un entorno de desarrollo completo desde cero usando solo la terminal.
Technical requirements:
- Crear estructura de proyecto web (html, css, js, assets)
- Script de inicialización que automatice el setup
- Variables de entorno configuradas en .env.example
- 3 aliases productivos en .bashrc/.zshrc
- Node.js + npm configurados y verificados
- .gitignore creado (aunque Git se ve en el módulo siguiente)

Gemini rubric (pass = ≥7/8):
[ ] Estructura de directorios creada con comandos de terminal
[ ] Script ejecutable con chmod +x funciona
[ ] Variables de entorno definidas y usadas (no hardcodeadas)
[ ] .env.example presente sin secrets reales
[ ] 3 aliases definidos y aplicados con source
[ ] Node.js ejecuta correctamente (node --version)
[ ] npm run [script] funciona desde el directorio correcto
[ ] .gitignore incluye node_modules y .env

---

# MODULE 5 — GIT (10 lecciones)
Standard: Git 2.x
Reference: https://git-scm.com/docs · https://docs.github.com
Slug: git-basics | Color: #f05032
Epic: Epic-7

> **Prerequisito cumplido**: Terminal (módulo 4). Mario llega sabiendo navegar el sistema de archivos, usar pipes y redirección, y ejecutar comandos con confianza.

---

## GIT-L1: Control de Versiones
Slug: control-de-versiones | Concepts: 6
Qué problema resuelve Git, historia del control de versiones, VCS distribuido vs centralizado, por qué Git ganó, conceptos: repositorio, commit, historial.

## GIT-L2: Instalación y Configuración
Slug: instalacion-configuracion | Concepts: 5
Instalación en Linux/Mac/Windows, git config --global (name, email, editor), git config --list, SSH keys vs HTTPS, .gitconfig.

## GIT-L3: Primer Repositorio
Slug: primer-repositorio | Concepts: 6
git init · git status · git add (staged vs unstaged) · git commit -m · git log · .gitignore básico

## GIT-L4: Commits y Mensajes
Slug: commits-y-mensajes | Concepts: 6
Atomic commits (1 razón = 1 commit) · Conventional Commits (feat/fix/docs/chore) · git diff · git show · git log --oneline · amend (cuándo NO usarlo)

## GIT-L5: Ramas / Branches
Slug: ramas-branches | Concepts: 6
git branch · git checkout -b · git switch · HEAD · branches como punteros · por qué ramificar (feature isolation)

## GIT-L6: Merge y Conflictos
Slug: merge-y-conflictos | Concepts: 6
git merge · fast-forward vs merge commit · conflictos: qué son, cómo leerlos, cómo resolverlos · git merge --abort

## GIT-L7: GitHub y Remotes
Slug: github-remotes | Concepts: 7
git remote add · git push · git pull · git clone · origin convention · git fetch vs git pull · forks

## GIT-L8: Pull Requests y Code Review
Slug: pull-requests-code-review | Concepts: 5
Flujo de PR en GitHub · draft PR vs ready · código review: qué buscar · aprobación y merge · delete branch after merge

## GIT-L9: Git Flow y Estrategias
Slug: git-flow-estrategias | Concepts: 5
Git Flow (main/develop/feature/hotfix) · GitHub Flow (simplificado) · trunk-based development · cuándo usar cada estrategia

## GIT-L10: Git Avanzado
Slug: git-avanzado | Concepts: 6
git rebase (interactivo) · git stash · git cherry-pick · git bisect (concepto) · git reflog · undoing things (reset vs revert)

## Git Capstone: Proyecto Versionado
Slug: capstone-git
Brief: Tomar el proyecto JS del capstone anterior y versionarlo con Git siguiendo buenas prácticas.
Requirements: repositorio inicializado · ≥10 commits atómicos con mensajes convencionales · ≥2 branches con merge documentado · .gitignore correcto · README.md · historial limpio sin WIP commits

---

# MODULE 6 — JS AVANZADO (10 lecciones)
Standard: ECMAScript 2024 (ECMA-262) + ES2025 select features
Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript · https://tc39.es/ecma262
Slug: js-advanced | Color: #f7a800
Epic: Epic-8

> **Prerequisito de TypeScript**: TypeScript es un superset de JavaScript. Closures, prototipos, ES6+ y patrones funcionales deben estar asentados ANTES de agregar un sistema de tipos encima. No se puede tipar lo que no se entiende.

---

## JS-ADV-L1: Closures y Scope en Profundidad
Slug: closures-scope | Concepts: 7
Concepts: lexical scope · closure · IIFE · module pattern · variable hoisting real · temporal dead zone · por qué closures importan en React/TS

Learning objectives:
- Explicar qué es un closure sin mirar código
- Identificar cuándo un closure retiene una referencia vs un valor

### Exercise 1 — COMPLETE_PARTIAL: "Implementa el patrón módulo"
Starter: Módulo contador con estado privado pero métodos públicos faltantes.
Rubric: estado privado encapsulado · métodos públicos expuestos · no contaminación global

### Exercise 2 — DEBUG_CODE: "Corrige los closures rotos"
Bugs: (1) var en loop (cierre sobre misma variable), (2) closure retiene objeto mutable por referencia, (3) IIFE sin paréntesis de invocación, (4) TDZ: let usado antes de declaración.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Factory de contadores independientes"
crearContador(inicio) retorna {incrementar, decrementar, valor}. Cada instancia tiene su propio estado. Probar 2 instancias independientes.
Rubric: estado encapsulado · 2 instancias independientes · métodos correctos · no estado global

---

## JS-ADV-L2: Prototipos y Herencia
Slug: prototipos-herencia | Concepts: 7
Concepts: prototype chain · Object.create() · constructor functions · class como syntactic sugar · extends · super · instanceof · hasOwnProperty

Learning objectives:
- Entender que class en JS es syntactic sugar sobre prototipos
- Implementar herencia real sin class para internalizar el modelo

### Exercise 1 — COMPLETE_PARTIAL: "Completa la jerarquía"
Starter: Animal y Perro con prototipo a medias; métodos faltantes.
Rubric: prototype chain correcto · super llamado · método override funciona · instanceof verdadero

### Exercise 2 — DEBUG_CODE: "Corrige la herencia"
Bugs: (1) this perdido en callback de clase, (2) método en instancia en lugar de prototipo (memoria), (3) extends sin super() en constructor, (4) Object.create(null) sin prototype (rompe toString).
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Sistema de shapes"
Shape base con area() abstracto. Circle y Rectangle heredan. Cada uno implementa area(). Array de shapes, mapear a áreas.
Rubric: herencia correcta · area() polimorfico · array con ambos tipos · map funciona

---

## JS-ADV-L3: Patrones Funcionales
Slug: patrones-funcionales | Concepts: 7
Concepts: pure functions · side effects · inmutabilidad · composición (compose/pipe) · currying · partial application · functor (concepto: Array.map)

Learning objectives:
- Escribir funciones puras y reconocer side effects
- Aplicar composición para resolver problemas sin loops imperativos

### Exercise 1 — COMPLETE_PARTIAL: "Convierte a funciones puras"
Starter: 3 funciones con side effects; reescribir como puras.
Rubric: No mutación · no dependencia externa · mismo input → mismo output siempre

### Exercise 2 — DEBUG_CODE: "Corrige los side effects"
Bugs: (1) función modifica array original (push), (2) función lee Date.now() (impure), (3) función guarda en variable global, (4) función lanza excepción en lugar de retornar error.
Rubric: All 4 fixed como funciones puras

### Exercise 3 — BUILD_FROM_SCRATCH: "Pipeline de transformación de datos"
Implementar pipe(f1, f2, f3)(datos). Aplicar a array de usuarios: filtrar activos → mapear a nombres → ordenar alfabéticamente.
Rubric: pipe implementado · composición correcta · sin mutación · resultado esperado

---

## JS-ADV-L4: Iteradores y Generadores
Slug: iteradores-generadores | Concepts: 6
Concepts: Symbol.iterator · for...of · iterador manual · function* · yield · generadores infinitos · uso real (paginación lazy)

Learning objectives:
- Implementar un iterador desde cero
- Usar generadores para secuencias lazy

### Exercise 1 — COMPLETE_PARTIAL: "Implementa el iterador"
Starter: Objeto rango {de, hasta} sin Symbol.iterator; agregar protocolo de iteración.
Rubric: Symbol.iterator implementado · for...of funciona · next() retorna {value, done}

### Exercise 2 — DEBUG_CODE: "Corrige el generador"
Bugs: (1) yield fuera de function*, (2) generador no retorna done:true, (3) for...of en objeto sin Symbol.iterator, (4) generador consumido dos veces sin reiniciar.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Generador de IDs únicos"
function* generadorId(prefijo) que produce prefijo-1, prefijo-2, etc. infinitamente. Usarlo para generar 5 IDs en dos series distintas.
Rubric: function* correcto · yield infinito · dos instancias independientes · formato correcto

---

## JS-ADV-L5: Async Avanzado
Slug: async-avanzado | Concepts: 7
Concepts: Promise.all · Promise.allSettled · Promise.race · Promise.any · async generators · AbortController · retry pattern

Learning objectives:
- Ejecutar múltiples operaciones async en paralelo correctamente
- Implementar cancelación y retry de requests

### Exercise 1 — COMPLETE_PARTIAL: "Fetches en paralelo"
Starter: 3 fetch secuenciales (lento); convertir a Promise.all con manejo de errores.
Rubric: Promise.all usado · Promise.allSettled para errores parciales · tiempo total reducido

### Exercise 2 — DEBUG_CODE: "Corrige el async"
Bugs: (1) await en bucle (secuencial cuando podría ser paralelo), (2) Promise.all falla en silencio sin catch, (3) AbortController.abort() sin signal en fetch, (4) async sin await (retorna Promise no valor).
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Fetch con retry y timeout"
fetchConRetry(url, intentos=3, timeout=5000): reintentar en fallo, cancelar con AbortController si supera timeout, retornar error descriptivo después de N intentos.
Rubric: retry loop correcto · AbortController con timeout · error después de N intentos · logs de intento

---

## JS-ADV-L6: Módulos ES6 en Profundidad
Slug: modulos-es6 | Concepts: 6
Concepts: named exports · default export · re-exports · dynamic import() · tree shaking (concepto) · circular dependencies (el problema)

Learning objectives:
- Estructurar código en módulos con imports/exports correctos
- Entender por qué tree shaking importa en bundlers

### Exercise 1 — COMPLETE_PARTIAL: "Organiza los módulos"
Starter: Todo en un archivo; dividir en módulos con exports/imports correctos.
Rubric: named exports correctos · imports sin errores · no default + named mezclados sin razón

### Exercise 2 — DEBUG_CODE: "Corrige los imports"
Bugs: (1) import * as todo (no tree-shakeable), (2) dependencia circular A→B→A, (3) default import de named export, (4) dynamic import() sin await.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Librería de utilidades"
Crear utils/ con math.js (suma, resta, promedio), strings.js (capitalizar, truncar), index.js que re-exporta todo. Consumir desde main.js con imports específicos.
Rubric: 3 módulos · re-exports desde index · imports específicos (no *) · funciones correctas

---

## JS-ADV-L7: WeakMap, WeakSet y Memoria
Slug: weakmap-weakset-memoria | Concepts: 6
Concepts: WeakMap · WeakSet · garbage collection (concepto) · memory leaks comunes · event listeners y limpieza · devtools memory tab (concepto)

Learning objectives:
- Saber cuándo usar WeakMap en lugar de Map
- Identificar y prevenir memory leaks comunes

### Exercise 1 — COMPLETE_PARTIAL: "Usa WeakMap correctamente"
Starter: Cache con Map regular que provoca memory leak; migrar a WeakMap.
Rubric: WeakMap usado · clave es objeto (no primitivo) · limpieza automática garantizada

### Exercise 2 — DEBUG_CODE: "Corrige los memory leaks"
Bugs: (1) event listener sin removeEventListener, (2) referencia en closure a DOM removido, (3) setInterval sin clearInterval, (4) array global creciendo sin límite.
Rubric: All 4 leaks identificados y corregidos

### Exercise 3 — BUILD_FROM_SCRATCH: "Cache con weak references"
Cache de resultados costosos usando WeakMap con objetos como claves. Demostrar que se limpia cuando el objeto ya no tiene referencias.
Rubric: WeakMap como cache · función memoize correcta · no leak demostrable · tests de comportamiento

---

## JS-ADV-L8: Proxy y Reflect
Slug: proxy-reflect | Concepts: 5
Concepts: Proxy · traps (get, set, has) · Reflect · casos de uso reales (validación, observabilidad) · Vue 3 reactivity como ejemplo real

Learning objectives:
- Implementar validación de objetos con Proxy
- Entender cómo frameworks como Vue 3 usan Proxy internamente

### Exercise 1 — COMPLETE_PARTIAL: "Agrega validación con Proxy"
Starter: Objeto usuario sin validación; agregar Proxy con trap set que valide tipos.
Rubric: Proxy con set trap · validación de tipo · error descriptivo · Reflect.set en ruta feliz

### Exercise 2 — DEBUG_CODE: "Corrige el Proxy"
Bugs: (1) trap get sin Reflect.get (rompe herencia), (2) Proxy en primitivo (inválido), (3) infinite loop en trap que llama al objeto original, (4) set trap sin return true (modo strict falla).
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "Observable reactivo simple"
crearObservable(objeto, onChange) retorna Proxy que llama onChange(prop, valorNuevo) en cada set. Implementar un estado de UI simple que re-renderiza al cambiar.
Rubric: Proxy set trap · onChange llamado · re-render simulado · no mutación directa

---

## JS-ADV-L9: Patrones de Diseño en JS
Slug: patrones-diseno-js | Concepts: 6
Concepts: Singleton · Observer/EventEmitter · Strategy · Factory · Command · cuándo NO usar patterns (over-engineering)

Learning objectives:
- Implementar los patrones más usados en aplicaciones reales
- Reconocer cuándo un patrón soluciona un problema real vs. es over-engineering

### Exercise 1 — COMPLETE_PARTIAL: "Implementa el Observer"
Starter: EventEmitter a medias con on() pero sin emit() ni off().
Rubric: on registra · emit notifica a todos · off desregistra · no fugas de memoria

### Exercise 2 — DEBUG_CODE: "Corrige el Singleton"
Bugs: (1) Singleton que crea nueva instancia si se llama con new, (2) estado compartido entre instancias por error, (3) Singleton usado donde no hace falta (over-engineering), (4) no thread-safe en async context.
Rubric: All 4 fixed + justificación de cuándo usar

### Exercise 3 — BUILD_FROM_SCRATCH: "Sistema de plugins con Strategy"
Editor de texto con estrategias intercambiables de formateo (markdown, html, plain). Registrar/cambiar estrategia en runtime. Aplicar a un texto de ejemplo.
Rubric: Strategy interface clara · 3 implementaciones · intercambio en runtime · sin if/else para selección

---

## JS-ADV-L10: Performance y Optimización
Slug: performance-optimizacion-js | Concepts: 6
Concepts: debounce · throttle · memoización · virtual scrolling (concepto) · Web Workers (concepto) · profiling con DevTools

Learning objectives:
- Implementar debounce y throttle desde cero (no copiar)
- Memoizar funciones costosas correctamente

### Exercise 1 — COMPLETE_PARTIAL: "Agrega debounce al buscador"
Starter: Input que llama API en cada tecla; agregar debounce de 300ms.
Rubric: debounce implementado · delay correcto · cancelación de timer anterior · UX mejorada

### Exercise 2 — DEBUG_CODE: "Corrige la performance"
Bugs: (1) memoize sin límite de cache (memory leak), (2) debounce con leading/trailing confundidos, (3) recalculo costoso en cada render sin cache, (4) event listener en scroll sin throttle.
Rubric: All 4 fixed

### Exercise 3 — BUILD_FROM_SCRATCH: "memoize y debounce desde cero"
Implementar memoize(fn) con cache Map. Implementar debounce(fn, delay). Aplicar ambos a un buscador que filtra lista grande (500+ items). Medir diferencia.
Rubric: memoize correcto · debounce correcto · ambos aplicados · performance medida con console.time

---

## JS Avanzado Capstone: Refactor Arquitectural
Slug: capstone-js-advanced
Brief: Tomar el proyecto JS del capstone anterior y refactorizarlo aplicando patrones avanzados. No se agrega funcionalidad — se mejora la arquitectura interna.
Technical requirements:
- Módulos ES6 (mínimo 4 módulos separados)
- Al menos 1 patrón de diseño aplicado con justificación
- Funciones puras en el data layer (sin side effects)
- Async con Promise.all donde corresponda
- Debounce en inputs de búsqueda/filtrado
- 0 var, 0 funciones > 20 líneas

Gemini rubric (pass = ≥7/8):
[ ] Código dividido en ≥4 módulos ES6 con imports/exports correctos
[ ] Data layer: funciones puras, sin mutación directa
[ ] Al menos 1 patrón de diseño aplicado con comentario explicando por qué
[ ] Promise.all para operaciones async paralelas
[ ] Debounce en al menos 1 input
[ ] 0 var en todo el código
[ ] Ninguna función supera 20 líneas
[ ] Funciona igual que antes (mismo comportamiento, mejor arquitectura)

---

# MODULE 7 — TYPESCRIPT (12 lecciones)
Standard: TypeScript 5.x
Reference: https://www.typescriptlang.org/docs · https://developer.mozilla.org/en-US/docs/Web/JavaScript
Slug: typescript-basics | Color: #3178c6
Epic: Epic-9

> **Prerequisito cumplido**: JS Avanzado (módulo 6). Mario llega con closures, prototipos, ES6+ y patrones funcionales asentados. TypeScript ahora agrega tipos encima de un modelo mental sólido.

---

## TS-L1: ¿Por Qué TypeScript?
Slug: por-que-typescript | Concepts: 5
Problema que resuelve (errores en runtime → compile time) · JS vs TS · type safety · transpilación · casos donde TS no ayuda

## TS-L2: Tipos Primitivos
Slug: tipos-primitivos | Concepts: 7
string · number · boolean · null · undefined · any (por qué evitar) · unknown · type annotations explícitas vs inferidas

## TS-L3: Arrays y Tuplas
Slug: arrays-y-tuplas | Concepts: 5
string[] · Array<string> · readonly arrays · tuplas [string, number] · destructuring tipado

## TS-L4: Interfaces
Slug: interfaces | Concepts: 6
interface · propiedades opcionales (?) · readonly · extensión con extends · interface vs object type · duck typing

## TS-L5: Types y Unions
Slug: types-y-unions | Concepts: 6
type alias · union types (A | B) · intersection (&) · literal types · discriminated unions · diferencia interface vs type

## TS-L6: Funciones Tipadas
Slug: funciones-tipadas | Concepts: 6
parámetros tipados · return type · void · never · optional params · overloads (concepto) · callbacks tipados

## TS-L7: Generics
Slug: generics | Concepts: 6
<T> · funciones genéricas · interfaces genéricas · constraints (extends) · múltiples type params · casos de uso reales

## TS-L8: Enums
Slug: enums | Concepts: 4
enum numérico · enum de strings · const enum · cuándo preferir union literal sobre enum

## TS-L9: Type Guards y Narrowing
Slug: type-guards-narrowing | Concepts: 6
typeof · instanceof · in operator · custom type guards (is) · discriminated union narrowing · never check exhaustivo

## TS-L10: Utility Types
Slug: utility-types | Concepts: 7
Partial<T> · Required<T> · Readonly<T> · Pick<T,K> · Omit<T,K> · Record<K,V> · ReturnType<F>

## TS-L11: TypeScript y DOM
Slug: typescript-y-dom | Concepts: 5
HTMLElement · type assertions (as) · querySelector con tipos · event typing · non-null assertion (!)

## TS-L12: tsconfig
Slug: tsconfig | Concepts: 6
strict · target · module · lib · include/exclude · paths · sourceMap · noImplicitAny

## TypeScript Capstone: Migración a TypeScript
Slug: capstone-typescript
Brief: Migrar el proyecto JS (capstone anterior) a TypeScript estricto. Tipar todas las funciones, datos y eventos. Sin any.
Requirements: tsconfig con strict:true · 0 errores de compilación · interfaces para todos los modelos de datos · funciones tipadas · sin any

---

# MODULE 8 — REACT (14 lecciones)
Standard: React 19
Reference: https://react.dev/reference · https://react.dev/learn
Slug: react-basics | Color: #61dafb

---

## REACT-L1: ¿Qué es React? Virtual DOM
Slug: que-es-react-virtual-dom | Concepts: 5
Problema de performance del DOM real · Virtual DOM · reconciliación · por qué React · ecosistema actual (React 19)

## REACT-L2: JSX y Componentes Funcionales
Slug: jsx-componentes-funcionales | Concepts: 6
JSX ≠ HTML · babel/transpilación · componente funcional · PascalCase · return single root · Fragment <>

## REACT-L3: Props y Composición
Slug: props-y-composicion | Concepts: 6
props como argumentos · destructuring props · PropTypes vs TypeScript · children prop · composición vs herencia

## REACT-L4: Estado con useState
Slug: estado-usestate | Concepts: 5
useState · inmutabilidad · re-render trigger · state vs props · múltiples states

## REACT-L5: Efectos con useEffect
Slug: efectos-useeffect | Concepts: 6
useEffect · dependency array · cleanup function · fetch en useEffect · cuándo NO usar useEffect

## REACT-L6: Listas y Keys
Slug: listas-y-keys | Concepts: 4
.map() en JSX · key prop · por qué key (reconciliación) · key: index antipatrón

## REACT-L7: Formularios Controlados
Slug: formularios-controlados | Concepts: 5
controlled vs uncontrolled · value + onChange · e.target.value · onSubmit + preventDefault · validación básica

## REACT-L8: Estilos en React
Slug: estilos-en-react | Concepts: 5
inline styles (objeto) · className · CSS Modules · styled-components (mención) · conditional classNames

## REACT-L9: Lifting State
Slug: lifting-state | Concepts: 4
prop drilling · lifting state up · callback props · cuándo hacer lifting vs contexto

## REACT-L10: useContext
Slug: usecontext | Concepts: 5
createContext · Provider · useContext · cuándo usar · limitaciones de Context (re-renders)

## REACT-L11: useReducer
Slug: usereducer | Concepts: 5
useReducer · reducer function · dispatch · action objects · cuándo useReducer vs useState

## REACT-L12: Custom Hooks
Slug: custom-hooks | Concepts: 5
extracción de lógica reutilizable · convención use* · custom hooks como abstracción · testing de custom hooks

## REACT-L13: React Router
Slug: react-router | Concepts: 6
React Router v6 · BrowserRouter · Routes/Route · Link/NavLink · useParams · useNavigate

## REACT-L14: Performance en React
Slug: performance-react | Concepts: 6
React.memo · useMemo · useCallback · lazy + Suspense · Profiler (concepto) · cuándo optimizar (no prematuro)

## React Capstone: App React
Slug: capstone-react
Brief: Reescribir el proyecto como app React con componentes, hooks, routing y TypeScript.
Requirements: ≥5 componentes · useState + useEffect en uso real · React Router con ≥3 rutas · useContext para estado global · TypeScript estricto · sin prop drilling más allá de 2 niveles

---

# MODULE 9 — NEXT.JS (12 lecciones)
Standard: Next.js 15 App Router
Reference: https://nextjs.org/docs · https://nextjs.org/blog
Slug: nextjs-basics | Color: #000000

---

## NEXT-L1: ¿Qué es Next.js? App Router
Slug: que-es-nextjs-app-router | Concepts: 5
Pages Router vs App Router · por qué Next.js · SSR/SSG/CSR/ISR conceptos · estructura de directorios

## NEXT-L2: Páginas y Rutas
Slug: paginas-y-rutas | Concepts: 5
app/page.tsx · file-based routing · carpetas = rutas · not-found.tsx · error.tsx

## NEXT-L3: Server vs Client Components
Slug: server-vs-client-components | Concepts: 6
'use client' · Server Components por defecto · cuándo usar cada uno · limitaciones SC · hydration

## NEXT-L4: Layouts y Templates
Slug: layouts-y-templates | Concepts: 5
layout.tsx · template.tsx · layout anidados · RootLayout obligatorio · metadata en layout

## NEXT-L5: Data Fetching
Slug: data-fetching | Concepts: 6
fetch() en Server Components · cache: 'no-store' vs revalidate · loading.tsx · Suspense · parallel fetching

## NEXT-L6: Server Actions
Slug: server-actions | Concepts: 5
'use server' · form actions · revalidatePath · useFormStatus · optimistic updates

## NEXT-L7: Rutas Dinámicas
Slug: rutas-dinamicas | Concepts: 5
[slug] · [...slug] · [[...slug]] · generateStaticParams · params prop

## NEXT-L8: Middleware
Slug: middleware | Concepts: 4
middleware.ts · matcher · NextRequest/NextResponse · casos de uso (auth, redirect, locale)

## NEXT-L9: Metadata y SEO
Slug: metadata-seo | Concepts: 5
Metadata API · generateMetadata · Open Graph · Twitter Cards · sitemap.ts

## NEXT-L10: Optimización de Imágenes
Slug: optimizacion-imagenes | Concepts: 4
next/image · width/height obligatorio · priority · fill · blur placeholder

## NEXT-L11: Variables de Entorno
Slug: variables-entorno | Concepts: 4
.env.local · NEXT_PUBLIC_ prefix · server vs client env · .env.example (no secrets en git)

## NEXT-L12: Deploy en Vercel
Slug: deploy-vercel | Concepts: 5
Vercel CLI · vercel.json · environment variables en dashboard · preview deployments · Analytics básico

## Next.js Capstone: App Next.js con SSR
Slug: capstone-nextjs
Brief: Migrar la app React a Next.js 15 App Router con SSR, server actions y deploy real.
Requirements: App Router con ≥4 rutas · Server Components para data fetching · ≥1 Server Action · Metadata API configurada · deploy en Vercel con URL real

---

# MODULE 10 — NODE.JS (12 lecciones)
Standard: Node.js 22 LTS + Express 5
Reference: https://nodejs.org/en/docs · https://expressjs.com/en/5x/api.html
Slug: nodejs-basics | Color: #339933
Epic: Epic-12

> **Prerequisito cumplido**: Next.js (módulo 9). Mario llega sabiendo SSR, server actions y deployment. Node.js ahora agrega el backend que alimenta la aplicación.

---

## NODE-L1: ¿Qué es Node.js?
Slug: que-es-nodejs | Concepts: 5
V8 fuera del browser · event loop en Node · non-blocking I/O · casos de uso (API, scripts, tools) · Node vs browser (no DOM, no window)

## NODE-L2: Módulos CommonJS y ESM
Slug: modulos-commonjs-esm | Concepts: 5
require() · module.exports · import/export (ESM) · "type": "module" en package.json · interoperabilidad

## NODE-L3: npm y package.json
Slug: npm-y-package-json | Concepts: 6
npm init · dependencies vs devDependencies · scripts · semver · package-lock.json · node_modules en .gitignore

## NODE-L4: File System
Slug: file-system | Concepts: 5
fs.readFile · fs.writeFile · fs/promises (async/await) · path.join · __dirname equivalente en ESM

## NODE-L5: HTTP Nativo
Slug: http-nativo | Concepts: 5
http.createServer · req/res · status codes · Content-Type · por qué necesitamos Express

## NODE-L6: Express Intro
Slug: express-intro | Concepts: 5
app.listen · app.get · res.json · res.send · por qué Express sobre http nativo

## NODE-L7: Rutas y Middleware en Express
Slug: rutas-y-middleware-express | Concepts: 6
express.Router · app.use · middleware order · next() · express.json() · cors

## NODE-L8: REST API — GET y POST
Slug: rest-api-get-post | Concepts: 5
GET /resource · GET /resource/:id · POST /resource · req.params · req.body · 200/201/404 status codes

## NODE-L9: REST API — PUT y DELETE
Slug: rest-api-put-delete | Concepts: 5
PUT /resource/:id · PATCH /resource/:id · DELETE /resource/:id · idempotencia · 204 No Content

## NODE-L10: Variables de Entorno en Node.js
Slug: variables-entorno-nodejs | Concepts: 4
process.env · dotenv · .env.example · nunca hardcodear secrets · validación de env vars al inicio

## NODE-L11: Error Handling en APIs
Slug: error-handling-apis | Concepts: 5
try/catch en rutas async · middleware de error Express · errores operacionales vs de programador · respuestas de error consistentes · logging básico

## NODE-L12: Testing de APIs
Slug: testing-apis | Concepts: 5
supertest · vitest/jest · describir rutas · arrange/act/assert · mocking (concepto)

## Node.js Capstone: API REST
Slug: capstone-nodejs
Brief: Construir API REST Express que sirva datos para la app Next.js del capstone anterior.
Requirements: ≥4 endpoints CRUD · validación de request body · manejo de errores consistente · variables de entorno · ≥3 tests de endpoints

---

# MODULE 11 — DATABASES (10 lecciones)
Standard: PostgreSQL 16 + Prisma 5 + Supabase
Reference: https://www.postgresql.org/docs/16 · https://www.prisma.io/docs · https://supabase.com/docs
Slug: databases-basics | Color: #336791

---

## DB-L1: ¿Qué es una Base de Datos?
Slug: que-es-una-base-de-datos | Concepts: 5
Bases de datos relacionales vs NoSQL · tablas/filas/columnas · primary key · foreign key · SQL como lenguaje

## DB-L2: SQL — SELECT FROM
Slug: sql-select-from | Concepts: 5
SELECT * · SELECT columnas · FROM · AS alias · DISTINCT · LIMIT

## DB-L3: SQL — WHERE, ORDER, LIMIT
Slug: sql-where-order-limit | Concepts: 6
WHERE · AND/OR/NOT · BETWEEN · IN · LIKE · ORDER BY ASC/DESC · LIMIT + OFFSET

## DB-L4: SQL — INSERT, UPDATE, DELETE
Slug: sql-insert-update-delete | Concepts: 5
INSERT INTO ... VALUES · UPDATE SET WHERE · DELETE FROM WHERE · transacciones (concepto) · rollback

## DB-L5: Relaciones y JOINs
Slug: relaciones-y-joins | Concepts: 6
1:1 · 1:N · N:M · INNER JOIN · LEFT JOIN · tabla de unión para N:M

## DB-L6: Índices y Performance
Slug: indices-y-performance | Concepts: 5
qué es un índice · B-tree index · cuándo crear índices · EXPLAIN ANALYZE (concepto) · índices en columnas de FK

## DB-L7: Prisma — Schema y Modelos
Slug: prisma-schema-modelos | Concepts: 5
schema.prisma · model · @id · @default · @unique · datasource + generator

## DB-L8: Prisma — CRUD
Slug: prisma-crud | Concepts: 6
PrismaClient · create · findMany · findUnique · update · delete · select (proyección)

## DB-L9: Prisma — Relaciones y Migraciones
Slug: prisma-relaciones-migraciones | Concepts: 5
@relation · include (eager loading) · prisma migrate dev · prisma db push · prisma generate

## DB-L10: Supabase como BaaS
Slug: supabase-baas | Concepts: 5
Supabase = PostgreSQL + REST + Auth + Storage · supabase-js · anon key · service role key · Row Level Security (intro)

## Databases Capstone: Persistencia Real
Slug: capstone-databases
Brief: Conectar la API Node.js a Supabase PostgreSQL vía Prisma. Reemplazar datos en memoria con persistencia real.
Requirements: schema Prisma con ≥3 modelos relacionados · migraciones aplicadas · CRUD completo vía Prisma · Supabase como hosting de PostgreSQL · RLS básico configurado

---

# MODULE 12 — AUTH (8 lecciones)
Standard: JWT RFC 7519 + OAuth 2.0 RFC 6749 + Supabase Auth
Reference: https://supabase.com/docs/guides/auth · https://jwt.io/introduction
Slug: auth-basics | Color: #e535ab

---

## AUTH-L1: Autenticación vs Autorización
Slug: autenticacion-vs-autorizacion | Concepts: 5
AuthN (¿quién sos?) vs AuthZ (¿qué podés hacer?) · sesiones stateful vs stateless · tokens · roles · claims

## AUTH-L2: Cookies y Sessions
Slug: cookies-y-sessions | Concepts: 6
Set-Cookie header · HttpOnly · Secure · SameSite · session store · pros/contras vs tokens

## AUTH-L3: JWT — JSON Web Tokens
Slug: jwt-json-web-tokens | Concepts: 6
estructura header.payload.signature · claims estándar (sub, iat, exp) · firmar y verificar · stateless · invalidación (el problema)

## AUTH-L4: OAuth y Providers
Slug: oauth-y-providers | Concepts: 5
OAuth 2.0 flow · authorization code · access token · refresh token · Google/GitHub como providers

## AUTH-L5: Auth con Supabase
Slug: auth-con-supabase | Concepts: 5
supabase.auth.signUp · signInWithPassword · signInWithOAuth · getUser · signOut · sesión persistida

## AUTH-L6: Row Level Security
Slug: row-level-security | Concepts: 5
RLS en PostgreSQL · CREATE POLICY · auth.uid() en políticas · policy para SELECT/INSERT/UPDATE/DELETE · testing de RLS

## AUTH-L7: Middleware y Protección de Rutas
Slug: middleware-proteccion-rutas | Concepts: 5
middleware en Next.js con Supabase · @supabase/ssr · refreshing session · redirect a login · proteger rutas del servidor

## AUTH-L8: Roles y Permisos
Slug: roles-y-permisos | Concepts: 5
RBAC (role-based access control) · custom claims en JWT · roles en Supabase (user_metadata) · políticas RLS basadas en roles · admin panel concept

## Auth Capstone: Sistema de Login Completo
Slug: capstone-auth
Brief: Agregar autenticación real a la app Next.js. Login/register con Supabase Auth, rutas protegidas, perfil de usuario, RLS en DB.
Requirements: register/login/logout funcionales · rutas protegidas con middleware · perfil de usuario editable · RLS configurado en todas las tablas · roles básicos implementados

---

## Dependencies
- curriculum-content.md (ExerciseType enum must exist)
- Module/Lesson/Exercise maps directly to Prisma schema

## Risks
| Risk | Mitigation |
|---|---|
| jsonplaceholder/picsum unavailable in exercises | Note in seed: handle fetch failures gracefully |
| Gemini evaluates DEBUG_CODE inconsistently | Include explicit bug list in evaluationRubric JSON |
| Theory > 400 words on dense lessons | L5 HTML and JS-L5 may need careful editing in seed |
| Nuevos módulos desactualizados (React/Next versiones) | Revisar en cada release major; versiones fijadas en authoritative sources |

## Changelog
| Version | Date | Description |
|---|---|---|
| 1.0.0 | 2026-04-06 | Initial — 17 lessons |
| 2.0.0 | 2026-04-06 | Post-audit: 21 lessons. Split HTML-L5/L6, CSS-L3/L4, CSS-L7/L8, JS-L4/L5. JS-L7 async-only. localStorage to capstone. Closures theory-only. ??/. moved to JS-L5. Progressive JS thread documented. |
| 4.0.0 | 2026-04-09 | Roadmap v3: 12 módulos (136 lecciones). Módulo Terminal (8L, slug: terminal-basics) agregado como módulo 4, prerequisito de Git. Módulo JS Avanzado (10L, slug: js-advanced) agregado como módulo 6, prerequisito de TypeScript. Módulos renumerados: TS→7, React→8, Next.js→9, Node.js→10, DB→11, Auth→12. Capstone escalable actualizado con 12 entradas. Challenge Hub: 360 ejercicios (12×30). Total: 136L, 408E, 12 capstones, 780 ítems evaluables. |
| 5.0.0 | 2026-04-09 | **Epic-8 completado ✅** — JS Avanzado (módulo 6) LIVE. 10 lecciones, 30 ejercicios. Lecciones: closures-scope, prototipos-herencia, patrones-funcionales, iteradores-generadores, async-avanzado, modulos-es6, weakmap-weakset-memoria, proxy-reflect, patrones-diseno-js, performance-optimizacion-js. Totales: 6 módulos, 68 lecciones, 204 ejercicios, 6 capstones. Próximo: Epic-9 (TypeScript). |
| 6.0.0 | 2026-04-10 | **Epic-9 completado ✅** — TypeScript (módulo 7) LIVE. 12 lecciones, 36 ejercicios. Lecciones: tipos primitivos, interfaces, types y unions, funciones tipadas, generics, enums, type guards, utility types, TS+DOM, tsconfig. Totales: 7 módulos, 80 lecciones, 240 ejercicios, 7 capstones. Próximo: Epic-10 (React). |
| 7.0.0 | 2026-04-10 | **Epic-10 completado ✅** — React Fundamentals (módulo 8) LIVE. 12 lecciones, 36 ejercicios. Lecciones: intro-react (JSX/Virtual DOM), componentes-funcionales, estado-usestate, efectos-useeffect, listas-keys, eventos-react, formularios-controlados, contexto-usecontext, custom-hooks, usereducer, memo-usecallback, react-router. Totales: 8 módulos, 92 lecciones, 276 ejercicios, 8 capstones. Próximo: Epic-11 (Next.js). |
| 9.0.0 | 2026-04-10 | **Epic-12 completado ✅** — Node.js Basics (módulo 10) LIVE. 12 lecciones, 36 ejercicios. Lecciones: que-es-nodejs, modulos-commonjs-esm, npm-y-package-json, file-system, http-nativo, express-intro, rutas-y-middleware-express, rest-api-get-post, rest-api-put-delete, variables-entorno-nodejs, error-handling-apis, testing-apis. Seed: prisma/seeds/nodejs.ts. Totales: 10 módulos, 116 lecciones, 348 ejercicios, 10 capstones. Próximo: Epic-13 (Databases). |
