import React, { useState } from 'react';
import type { LessonChallenge } from '../types/game';
import { AlertTriangle, Check, Copy, X, ArrowRight } from 'lucide-react';

interface SolutionRevealModalProps {
  isOpen: boolean;
  onClose: () => void;
  challenge: LessonChallenge;
  onApplySolution: (canonicalQuery: string) => void;
}

export const SolutionRevealModal: React.FC<SolutionRevealModalProps> = ({
  isOpen,
  onClose,
  challenge,
  onApplySolution
}) => {
  const [hasConfirmedPenalty, setHasConfirmedPenalty] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleReveal = () => {
    setHasConfirmedPenalty(true);
    onApplySolution(challenge.canonicalQuery);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(challenge.canonicalQuery);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleClose = () => {
    setHasConfirmedPenalty(false);
    setIsCopied(false);
    onClose();
  };

  const penalizedXp = Math.max(10, Math.round(challenge.xpReward * 0.3));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white border-4 border-black shadow-neo-lg w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        {/* Cabecera */}
        <div className="bg-red-500 border-b-4 border-black p-3.5 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-black text-neo-yellow border-2 border-black shadow-neo-sm font-black text-sm">
              ⚠️
            </div>
            <div>
              <h3 className="font-black text-sm sm:text-base tracking-tight uppercase text-white">
                Revelar Solución Oficial Exacta
              </h3>
              <p className="text-[11px] font-bold text-red-100">
                {challenge.title}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1 border-2 border-black bg-white hover:bg-stone-100 shadow-neo-sm text-black transition-transform active:translate-y-0.5"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain space-y-4">
          {!hasConfirmedPenalty ? (
            /* PANTALLA 1: ADVERTENCIA DE PENALIZACIÓN */
            <div className="space-y-3">
              <div className="border-2 border-black bg-red-50 p-3.5 shadow-neo-sm flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                <div className="text-xs text-red-950 font-medium leading-relaxed">
                  <strong className="text-red-900 block text-sm mb-1 font-black">
                    ¡Advertencia de Penalización de Experiencia!
                  </strong>
                  Aprender SQL requiere deducir y corregir errores. Si decides revelar la consulta exacta oficial:
                  <ul className="list-disc pl-4 mt-2 space-y-1 font-bold text-red-900">
                    <li>Recibirás únicamente el <strong>30% de XP</strong> ({penalizedXp} XP en lugar de {challenge.xpReward} XP).</li>
                    <li>Perderás el bono por resolver sin pistas (+25 XP).</li>
                    <li>La pista quedará marcada con asistencia completa.</li>
                  </ul>
                </div>
              </div>

              <p className="text-xs text-stone-600 font-medium">
                ¿Estás seguro de que deseas rendirte en esta pista y ver la consulta exacta?
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full sm:w-auto neo-btn bg-white hover:bg-stone-100 text-xs py-2 px-4 font-bold border-2 border-black"
                >
                  Seguir Intentando Solo
                </button>
                <button
                  type="button"
                  onClick={handleReveal}
                  className="w-full sm:w-auto neo-btn bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase py-2 px-4 border-2 border-black shadow-neo-sm"
                >
                  Sí, Acepto la Penalización
                </button>
              </div>
            </div>
          ) : (
            /* PANTALLA 2: SOLUCIÓN REVELADA */
            <div className="space-y-3 animate-in fade-in duration-150">
              <div className="bg-amber-100 border-2 border-amber-500 p-2 text-[11px] font-black text-amber-950 flex items-center justify-between">
                <span>⚠️ Penalización aplicada: Solo obtendrás {penalizedXp} XP por este reto.</span>
                <span className="bg-black text-neo-yellow px-1.5 py-0.2 uppercase text-[10px] font-mono">
                  -70% XP
                </span>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase text-stone-600 block mb-1">
                  Consulta SQL Exacta Canónica:
                </label>
                <div className="bg-stone-950 text-neo-yellow border-2 border-black p-3 font-mono text-xs overflow-x-auto shadow-neo-sm">
                  <code>{challenge.canonicalQuery}</code>
                </div>
              </div>

              {challenge.theory && (
                <div className="bg-stone-50 border border-black p-3 text-xs text-stone-700">
                  <strong className="text-black font-black block mb-0.5">Por qué funciona esta sentencia:</strong>
                  <p className="text-[11px] font-medium leading-relaxed">
                    {challenge.theory.inPlainSpanish}
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-black/20">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-black bg-stone-100 hover:bg-stone-200 border-2 border-black"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? '¡Copiado!' : 'Copiar Consulta'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full sm:w-auto neo-btn-yellow text-xs font-black uppercase px-4 py-2 flex items-center justify-center gap-1.5 shadow-neo-sm"
                >
                  <span>Entendido, volver al Editor</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
