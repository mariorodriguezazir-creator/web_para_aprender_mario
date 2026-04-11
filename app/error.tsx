'use client';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h2 className="text-2xl font-bold text-slate-100">Algo salió mal</h2>
      <p className="max-w-lg text-slate-300">
        Hubo un problema cargando esta página. Probá nuevamente en unos segundos.
      </p>

      <button
        type="button"
        onClick={reset}
        className="rounded-md border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-700"
      >
        Reintentar
      </button>

      <p className="text-xs text-slate-500">{error.message}</p>
    </div>
  );
}
