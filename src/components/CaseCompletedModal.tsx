import React, { useEffect } from 'react';
import type { LessonModule } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { getUserRank, ALL_BADGES } from '../data/badges';
import { CheckCircle2, ArrowRight, Sparkles, X, Lock, UserPlus, GraduationCap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CaseCompletedModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentModule: LessonModule;
  nextModule: LessonModule | null;
  onProceedToNextModule: (nextModuleId: string) => void;
  onRequireAuth: () => void;
  onOpenFinalExam?: () => void;
}

export const CaseCompletedModal: React.FC<CaseCompletedModalProps> = ({
  isOpen,
  onClose,
  currentModule,
  nextModule,
  onProceedToNextModule,
  onRequireAuth,
  onOpenFinalExam
}) => {
  const { xp, unlockedBadges, isGuest } = useGameStore();
  const currentRank = getUserRank(xp);

  // Disparar ráfaga festiva de confeti al abrir
  useEffect(() => {
    if (isOpen) {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const totalCaseXp = currentModule.challenges.reduce((sum, c) => sum + c.xpReward, 0);
  const nextIsLocked = isGuest && nextModule && nextModule.number > 1;

  const handleNextClick = () => {
    onClose();
    if (nextIsLocked) {
      onRequireAuth();
    } else if (nextModule) {
      onProceedToNextModule(nextModule.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white border-4 border-black shadow-neo-lg w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        {/* Cabecera Celebratoria Neo-Brutalista */}
        <div className="bg-neo-yellow border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-black text-neo-yellow border-2 border-black shadow-neo-sm text-xl">
              🏆
            </div>
            <div>
              <span className="text-[10px] font-black uppercase bg-black text-white px-1.5 py-0.2 tracking-wider">
                Expediente Resuelto
              </span>
              <h3 className="font-black text-base sm:text-lg tracking-tight uppercase text-black leading-tight mt-0.5">
                ¡Caso #{currentModule.number} Concluido!
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 border-2 border-black bg-white hover:bg-stone-100 shadow-neo-sm transition-transform active:translate-y-0.5"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4 text-black stroke-[3]" />
          </button>
        </div>

        {/* Cuerpo del Modal */}
        <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain space-y-4">
          <div className="border-2 border-black bg-green-50 p-3.5 flex items-start gap-3 shadow-neo-sm">
            <CheckCircle2 className="w-6 h-6 text-green-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black text-black">
                {currentModule.caseName}
              </h4>
              <p className="text-xs text-stone-700 mt-1 leading-relaxed font-medium">
                Has resuelto con éxito las <strong>{currentModule.challenges.length} pistas</strong> de este expediente. Las consultas SQL han demostrado las inconsistencias del caso.
              </p>
            </div>
          </div>

          {/* Tarjeta de Recompensas y Progreso */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-stone-50 border-2 border-black p-2.5 shadow-neo-sm">
              <span className="text-[10px] font-black uppercase text-stone-500 block">XP del Caso</span>
              <span className="text-base font-mono font-black text-black block mt-0.5">+{totalCaseXp} XP</span>
            </div>
            <div className="bg-stone-50 border-2 border-black p-2.5 shadow-neo-sm">
              <span className="text-[10px] font-black uppercase text-stone-500 block">Rango Actual</span>
              <span className="text-xs font-black text-black block truncate mt-0.5" title={currentRank.title}>
                {currentRank.title}
              </span>
            </div>
            <div className="bg-stone-50 border-2 border-black p-2.5 shadow-neo-sm">
              <span className="text-[10px] font-black uppercase text-stone-500 block">Medallas</span>
              <span className="text-base font-mono font-black text-blue-600 block mt-0.5">
                {unlockedBadges.length}/{ALL_BADGES.length}
              </span>
            </div>
          </div>

          {/* Próximo Paso */}
          {nextModule ? (
            <div className="border-2 border-black bg-stone-50 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" /> Siguiente Investigación:
                </span>
                {nextIsLocked && (
                  <span className="text-[9px] font-black uppercase bg-amber-200 border border-black px-1.5 py-0.2 flex items-center gap-0.5 text-stone-800">
                    <Lock className="w-2.5 h-2.5" /> Requiere Cuenta
                  </span>
                )}
              </div>

              <div className="bg-white border border-black p-2.5">
                <h5 className="font-black text-xs text-black">
                  {nextModule.caseName}
                </h5>
                <p className="text-[11px] text-stone-600 mt-0.5 leading-snug">
                  {nextModule.description}
                </p>
              </div>

              {nextIsLocked && (
                <p className="text-[11px] text-amber-900 bg-amber-50 border border-amber-300 p-2 font-medium">
                  Estás en Modo Demo. Crea tu cuenta gratuita para desbloquear el Caso #{nextModule.number} y continuar ganando XP en el ranking.
                </p>
              )}
            </div>
          ) : (
            <div className="border-2 border-black bg-purple-50 p-4 text-center space-y-2 shadow-neo-sm">
              <span className="text-2xl block">🎓</span>
              <p className="text-xs font-black uppercase text-purple-950">
                ¡Has completado todos los expedientes de la academia!
              </p>
              <p className="text-[11px] text-purple-900 font-medium leading-relaxed">
                {isGuest
                  ? 'Crea tu cuenta de detective para desbloquear el Examen Final interactivo y certificar tu Diploma Oficial.'
                  : 'Has demostrado tu maestría resolviendo cada uno de los casos. Tu Examen Final y Certificación Oficial ya están listos.'}
              </p>
            </div>
          )}
        </div>

        {/* Acciones del Modal */}
        <div className="bg-stone-100 border-t-2 border-black p-3.5 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <button
            onClick={onClose}
            className="w-full sm:w-auto text-xs font-bold text-stone-600 hover:text-black py-1 px-2 text-center"
          >
            Permanecer aquí para repasar
          </button>

          {nextModule ? (
            <button
              onClick={handleNextClick}
              className={`w-full sm:w-auto text-xs font-black uppercase px-4 py-2.5 border-2 border-black shadow-neo-sm flex items-center justify-center gap-2 transition-transform active:translate-y-0.5 ${
                nextIsLocked
                  ? 'bg-neo-yellow hover:bg-[#ffea2e] text-black'
                  : 'bg-neo-green hover:bg-[#32e073] text-black'
              }`}
            >
              {nextIsLocked ? (
                <>
                  <UserPlus className="w-4 h-4 stroke-[2.5]" />
                  <span>Crear Cuenta y Abrir Caso #{nextModule.number}</span>
                </>
              ) : (
                <>
                  <span>Continuar al Caso #{nextModule.number}</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </>
              )}
            </button>
          ) : (
            <button
              onClick={() => {
                onClose();
                if (isGuest) {
                  onRequireAuth();
                } else if (onOpenFinalExam) {
                  onOpenFinalExam();
                }
              }}
              className="w-full sm:w-auto text-xs font-black uppercase px-4 py-2.5 border-2 border-black shadow-neo bg-purple-200 hover:bg-purple-300 text-purple-950 flex items-center justify-center gap-2 transition-transform active:translate-y-0.5 animate-pulse"
            >
              <GraduationCap className="w-4 h-4 stroke-[2.5]" />
              <span>{isGuest ? 'Crear Cuenta para Certificarme' : 'Rendir Examen & Diploma'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
