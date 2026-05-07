'use client'

import { useEffect, useMemo, useState } from 'react'

export interface HtmlPreviewProps {
  code: string
  moduleSlug: string
  previewFixtureHtml?: string
  targetSelectors?: string[]
}

const CSS_FALLBACK_BANNER =
  'Vista previa genérica — este ejercicio no tiene contenido HTML específico'

const GENERIC_CSS_FIXTURE = `<div class="contenedor">
  <h1 class="titulo">Título de ejemplo</h1>
  <p id="destacado">Párrafo destacado con id.</p>
  <p>Párrafo de ejemplo para ver el CSS aplicado.</p>
  <nav>
    <a href="#">Inicio</a>
    <a href="#">Sobre mí</a>
    <a href="#">Contacto</a>
  </nav>
  <ul>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
  </ul>
  <div class="caja">Caja de ejemplo</div>
  <button class="boton">Botón de ejemplo</button>
</div>`

function buildSrcDoc(
  code: string,
  moduleSlug: string,
  previewFixtureHtml?: string
): string {
  if (moduleSlug.startsWith('css')) {
    const fixtureHtml = previewFixtureHtml?.trim()
    const hasFixture = Boolean(fixtureHtml)

    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: sans-serif; padding: 1rem; }
    .devlearn-preview-warning {
      margin: 0 0 1rem;
      border: 1px solid #f59e0b;
      border-radius: 0.75rem;
      background: #fffbeb;
      color: #92400e;
      padding: 0.75rem 1rem;
      font-size: 0.875rem;
      font-weight: 700;
    }
    ${code}
  </style>
</head>
<body>
  ${hasFixture ? fixtureHtml : `<div class="devlearn-preview-warning">${CSS_FALLBACK_BANNER}</div>\n  ${GENERIC_CSS_FIXTURE}`}
</body>
</html>`
  }

  return code
}

function findMissingSelectors(srcDoc: string, targetSelectors: string[]): string[] {
  const normalizedSelectors = targetSelectors
    .map((selector) => selector.trim())
    .filter((selector) => selector.length > 0)

  if (normalizedSelectors.length === 0 || typeof DOMParser === 'undefined') {
    return []
  }

  const parser = new DOMParser()
  const document = parser.parseFromString(srcDoc, 'text/html')

  return normalizedSelectors.filter((selector) => {
    try {
      return document.querySelector(selector) === null
    } catch {
      return true
    }
  })
}

export function HtmlPreview({
  code,
  moduleSlug,
  previewFixtureHtml,
  targetSelectors = [],
}: HtmlPreviewProps) {
  const srcDoc = useMemo(
    () => buildSrcDoc(code, moduleSlug, previewFixtureHtml),
    [code, moduleSlug, previewFixtureHtml]
  )
  const [debouncedSrcDoc, setDebouncedSrcDoc] = useState(srcDoc)
  const [missingSelectors, setMissingSelectors] = useState<string[]>([])

  const isCssModule = moduleSlug.startsWith('css')
  const hasFixture = Boolean(previewFixtureHtml?.trim())
  const hasTargetSelectors = targetSelectors.some((selector) => selector.trim().length > 0)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedSrcDoc(srcDoc)
    }, 250)

    return () => {
      window.clearTimeout(timeout)
    }
  }, [srcDoc])

  function handlePreviewLoad() {
    setMissingSelectors(findMissingSelectors(debouncedSrcDoc, targetSelectors))
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        Vista previa
      </p>

      {isCssModule && (!hasFixture || !hasTargetSelectors) ? (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs leading-5 text-amber-100">
          {!hasFixture ? CSS_FALLBACK_BANNER : null}
          {!hasFixture && !hasTargetSelectors ? <br /> : null}
          {!hasTargetSelectors
            ? 'Este ejercicio CSS no declara selectores objetivo para validar la vista previa.'
            : null}
        </div>
      ) : null}

      {missingSelectors.length > 0 ? (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs leading-5 text-amber-100">
          No encontramos estos selectores en la fixture del ejercicio:{' '}
          <code>{missingSelectors.join(', ')}</code>
        </div>
      ) : null}

      <iframe
        sandbox="allow-scripts"
        srcDoc={debouncedSrcDoc}
        onLoad={handlePreviewLoad}
        title="Vista previa del código"
        className="h-64 w-full rounded-lg border border-slate-700 bg-white"
      />
    </div>
  )
}
