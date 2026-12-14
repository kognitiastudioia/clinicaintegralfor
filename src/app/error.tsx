'use client';

import { useEffect } from 'react';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error de renderizado:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] p-6 text-center text-[#1B3B48]">
      <div className="max-w-md rounded-2xl border border-[#79A994]/30 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold text-[#4B7A67]">Clínica Integral Fortaleza</h1>
        <p className="mt-2 text-sm text-[#1B3B48]/80">
          No se pudo cargar la vista correctamente ({error?.message || 'Error inesperado'}).
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-5 rounded-lg bg-[#95C2AE] px-5 py-2.5 text-sm font-semibold text-[#1B3B48] hover:bg-[#82B29C]"
        >
          Recargar página
        </button>
      </div>
    </div>
  );
}
