'use client'

import dynamic from 'next/dynamic'

const MonacoEditor = dynamic(
  () => import('@monaco-editor/react').then((mod) => mod.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center bg-[#1e1e1e]">
        <span className="text-sm text-slate-400">Cargando editor...</span>
      </div>
    ),
  }
)

export interface MonacoEditorWrapperProps {
  value: string
  language: string
  onChange: (value: string) => void
  height?: string
}

export function MonacoEditorWrapper({
  value,
  language,
  onChange,
  height = '300px',
}: MonacoEditorWrapperProps) {
  function handleChange(val: string | undefined) {
    onChange(val ?? '')
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-700" style={{ height }}>
      <MonacoEditor
        height={height}
        language={language}
        value={value}
        theme="vs-dark"
        onChange={handleChange}
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          lineNumbers: 'on',
          tabSize: 2,
          wordWrap: 'on',
          automaticLayout: true,
        }}
      />
    </div>
  )
}
