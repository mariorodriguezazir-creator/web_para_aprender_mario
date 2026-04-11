'use client'

export interface ConsoleEntry {
  type: 'log' | 'error' | 'warn'
  data: string[]
}

export interface JsConsoleProps {
  entries: ConsoleEntry[]
}

const TYPE_STYLES: Record<ConsoleEntry['type'], string> = {
  log: 'text-slate-200',
  error: 'text-red-400',
  warn: 'text-yellow-400',
}

const TYPE_PREFIX: Record<ConsoleEntry['type'], string> = {
  log: '»',
  error: '✖',
  warn: '⚠',
}

export function JsConsole({ entries }: JsConsoleProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        Consola
      </p>
      <div className="h-48 overflow-y-auto rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-sm">
        {entries.length === 0 ? (
          <span className="text-slate-500">
            Ejecuta el código para ver el output...
          </span>
        ) : (
          entries.map((entry, i) => (
            <div key={i} className={`flex gap-2 ${TYPE_STYLES[entry.type]}`}>
              <span className="shrink-0 select-none opacity-60">
                {TYPE_PREFIX[entry.type]}
              </span>
              <span>{entry.data.join(' ')}</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
