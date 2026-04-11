'use client'

export interface HtmlPreviewProps {
  code: string
  moduleSlug: string
}

function buildSrcDoc(code: string, moduleSlug: string): string {
  if (moduleSlug === 'css') {
    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <style>${code}</style>
</head>
<body>
  <h1>Titulo de ejemplo</h1>
  <p>Parrafo de ejemplo para ver el CSS aplicado.</p>
  <a href="#">Enlace de ejemplo</a>
  <ul>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
  </ul>
</body>
</html>`
  }

  return code
}

export function HtmlPreview({ code, moduleSlug }: HtmlPreviewProps) {
  const srcDoc = buildSrcDoc(code, moduleSlug)

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        Vista previa
      </p>
      <iframe
        sandbox="allow-scripts"
        srcDoc={srcDoc}
        title="Vista previa del código"
        className="h-64 w-full rounded-lg border border-slate-700 bg-white"
      />
    </div>
  )
}
