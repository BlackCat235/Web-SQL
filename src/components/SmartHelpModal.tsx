import React from 'react';
import type { LessonChallenge } from '../types/game';
import { HelpCircle, X, ArrowRight, Code } from 'lucide-react';

interface SmartHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  challenge: LessonChallenge;
  onAcceptHelp: () => void;
  onOpenSolution?: () => void;
}

export const SmartHelpModal: React.FC<SmartHelpModalProps> = ({
  isOpen,
  onClose,
  challenge,
  onAcceptHelp,
  onOpenSolution
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white border-4 border-black shadow-neo-lg w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        {/* Cabecera Neo-Brutalista */}
        <div className="bg-neo-cyan border-b-4 border-black p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-black text-neo-cyan border-2 border-black shadow-neo-sm text-lg">
              🕵️
            </div>
            <div>
              <h3 className="font-black text-sm sm:text-base tracking-tight uppercase text-black">
                ¿Necesitas apoyo, Detective?
              </h3>
              <p className="text-[11px] font-bold text-stone-800">
                Pista: {challenge.title}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 border-2 border-black bg-white hover:bg-stone-100 shadow-neo-sm transition-transform active:translate-y-0.5"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4 text-black stroke-[3]" />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-4 overflow-y-auto overscroll-contain space-y-3">
          <div className="border-2 border-black bg-yellow-50 p-3 text-xs text-stone-800 font-medium leading-relaxed">
            Hemos notado que has realizado <strong>varios intentos seguidos</strong> en esta pista sin llegar al resultado exacto.
            <div className="mt-2 font-bold text-black flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>¿Quieres que te revelemos la estructura de la sentencia para este caso?</span>
            </div>
          </div>

          <p className="text-[11px] text-stone-600 leading-normal">
            No te preocupes si no sale a la primera: aprender bases de datos requiere acostumbrarse a la sintaxis. Revelar la estructura te mostrará cómo ordenar las cláusulas para que puedas completarla tú mismo.
          </p>
        </div>

        {/* Acciones */}
        <div className="bg-stone-100 border-t-2 border-black p-3 flex flex-col gap-2">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <button
              onClick={onClose}
              className="w-full sm:w-auto text-xs font-bold text-stone-700 hover:text-black py-1.5 px-3 border border-stone-400 bg-white shadow-neo-sm"
            >
              No, seguir intentando solo
            </button>

            <button
              onClick={() => {
                onAcceptHelp();
                onClose();
              }}
              className="w-full sm:w-auto neo-btn-green text-xs font-black uppercase px-4 py-2 flex items-center justify-center gap-1.5 shadow-neo-sm"
            >
              <Code className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Sí, mostrar estructura</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>

          {onOpenSolution && (
            <div className="pt-2 border-t border-stone-300 text-center">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSolution();
                }}
                className="text-xs font-bold text-red-600 hover:text-red-800 underline transition-colors"
              >
                ⚠️ Rendirme y ver la respuesta exacta (-70% XP de penalización)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
