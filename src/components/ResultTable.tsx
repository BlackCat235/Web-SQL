import React from 'react';
import type { QueryResult, ValidationResult } from '../types/sql';
import { useGameStore } from '../store/useGameStore';
import { CheckCircle2, AlertTriangle, Clock, Table as TableIcon, ArrowRight, Lightbulb, Zap } from 'lucide-react';

interface ResultTableProps {
  result: QueryResult | null;
  error: string | null;
  validation: ValidationResult | null;
  onNextChallenge?: () => void;
  hasNextChallenge?: boolean;
}

export const ResultTable: React.FC<ResultTableProps> = ({
  result,
  error,
  validation,
  onNextChallenge,
  hasNextChallenge
}) => {
  const { activeMode } = useGameStore();
  return (
    <div className="neo-box flex flex-col h-full bg-white border-4 border-black overflow-hidden">
      {/* Barra superior de métricas de la consulta */}
      <div className="bg-stone-100 border-b-2 border-black px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TableIcon className="w-4 h-4 text-black" />
          <span className="font-extrabold text-xs uppercase tracking-wider text-black">
            Resultado de Consulta
          </span>
        </div>

        {result && (
          <div className="flex items-center gap-2 text-xs font-mono font-bold">
            {activeMode === 'extremo' && (
              <span className={`flex items-center gap-1 border-2 px-2 py-0.5 ${
                result.executionTimeMs <= 15
                  ? 'bg-red-100 border-red-600 text-red-950 font-black'
                  : 'bg-amber-100 border-amber-600 text-amber-950'
              }`}>
                <Zap className="w-3 h-3 text-red-600" />
                <span>Extremo: {result.executionTimeMs} ms {result.executionTimeMs <= 15 ? '✓ Óptimo' : '⚠️ Lento'}</span>
              </span>
            )}
            <span className="flex items-center gap-1 bg-white border border-black px-2 py-0.5">
              <Clock className="w-3 h-3 text-stone-500" />
              {result.executionTimeMs} ms
            </span>
            <span className="bg-neo-yellow border border-black px-2 py-0.5 text-black">
              {result.rowCount} {result.rowCount === 1 ? 'fila' : 'filas'}
            </span>
          </div>
        )}
      </div>

      {/* Banner de Validación / Éxito / Error */}
      {validation && (
        <div
          className={`border-b-2 border-black p-3 transition-all ${
            validation.success
              ? 'bg-neo-green text-black'
              : 'bg-red-50 text-red-950'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-2">
              {validation.success ? (
                <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-black text-sm">
                  {validation.message}
                </p>
                {validation.hint && (
                  <p className="text-xs font-medium mt-1 flex items-center gap-1 text-stone-700">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{validation.hint}</span>
                  </p>
                )}
              </div>
            </div>

            {validation.success && onNextChallenge && (
              <button
                onClick={onNextChallenge}
                className="self-end sm:self-auto neo-btn bg-black text-white hover:bg-stone-800 text-xs py-1.5 px-3 flex items-center gap-1.5 shrink-0 shadow-neo-sm active:translate-y-0.5"
              >
                <span>{hasNextChallenge ? 'Siguiente Pista' : '🎉 Ver Siguiente Caso'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-neo-yellow" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mensaje de Error SQL en tiempo de ejecución */}
      {error && (
        <div className="bg-red-100 border-b-2 border-black p-3 text-red-900">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-xs uppercase tracking-wide text-red-700">Error en Base de Datos</p>
              <p className="font-mono text-xs mt-0.5">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Cuerpo de la Tabla */}
      <div className="flex-1 overflow-auto overscroll-contain bg-stone-50">
        {!result && !error ? (
          <div className="h-full min-h-[160px] flex flex-col items-center justify-center p-6 text-center text-stone-500">
            <TableIcon className="w-10 h-10 mb-2 text-stone-300 stroke-1" />
            <p className="font-bold text-sm text-stone-700">La consola está lista</p>
            <p className="text-xs text-stone-500 max-w-sm mt-1">
              Escribe tu consulta SQL arriba y presiona <strong className="text-black">Ejecutar</strong> para ver los datos devueltos.
            </p>
          </div>
        ) : result && result.columns.length === 0 ? (
          <div className="p-4 text-center text-xs font-bold text-stone-600">
            Consulta ejecutada con éxito. (0 columnas devueltas, comando DDL/DML ejecutado)
          </div>
        ) : result ? (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-stone-200 border-b-2 border-black sticky top-0 z-10">
                <th className="p-2 font-mono font-bold text-stone-500 w-10 text-center border-r border-stone-300 whitespace-nowrap">#</th>
                {result.columns.map((col, idx) => (
                  <th key={idx} className="p-2.5 font-mono font-black text-black border-r border-stone-300 last:border-r-0 whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.values.length === 0 ? (
                <tr>
                  <td colSpan={result.columns.length + 1} className="p-4 text-center text-stone-500 font-medium">
                    (0 filas devueltas)
                  </td>
                </tr>
              ) : (
                result.values.map((row, rowIdx) => (
                  <tr
                    key={rowIdx}
                    className={`border-b border-stone-200 hover:bg-yellow-50 transition-colors ${
                      rowIdx % 2 === 0 ? 'bg-white' : 'bg-stone-100/50'
                    }`}
                  >
                    <td className="p-2 font-mono text-[11px] text-stone-400 text-center border-r border-stone-200 bg-stone-100/80 whitespace-nowrap">
                      {rowIdx + 1}
                    </td>
                    {row.map((val, colIdx) => (
                      <td key={colIdx} className="p-2.5 font-mono text-stone-900 border-r border-stone-200 last:border-r-0 whitespace-nowrap">
                        {val === null ? (
                          <span className="italic text-stone-400 bg-stone-200 px-1 py-0.5 text-[10px] font-bold">
                            NULL
                          </span>
                        ) : typeof val === 'number' ? (
                          <span className="text-blue-700 font-semibold">{val}</span>
                        ) : (
                          String(val)
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        ) : null}
      </div>
    </div>
  );
};
