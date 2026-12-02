import React from 'react';
import type { LessonModule } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

interface ZeigarnikBannerProps {
  currentModule: LessonModule;
  onSelectChallenge: (challengeId: string) => void;
  onOpenNextCase?: () => void;
  onToggleSidebar?: () => void;
  isSidebarCollapsed?: boolean;
}

export const ZeigarnikBanner: React.FC<ZeigarnikBannerProps> = ({
  currentModule,
  onSelectChallenge,
  onOpenNextCase,
  onToggleSidebar,
  isSidebarCollapsed = false
}) => {
  const { completedChallenges, currentChallengeId, caseModes, activeMode } = useGameStore();

  const totalChallenges = currentModule.challenges.length;
  const completedCount = currentModule.challenges.filter(c => !!completedChallenges[c.id]).length;
  const isCaseClosed = completedCount === totalChallenges;
  const pendingCount = totalChallenges - completedCount;
  const savedMode = caseModes[currentModule.id] || activeMode;

  return (
    <div className="bg-neo-yellow border-b-4 border-black px-4 py-2.5 shadow-neo-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        {/* Caso en curso y Efecto Zeigarnik */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-black text-neo-yellow font-black text-xs px-2 py-0.5 border border-black uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-neo-yellow" />
            {isCaseClosed ? 'CASO RESUELTO' : 'CASO ABIERTO'}
          </span>
          <span className="font-extrabold text-sm sm:text-base text-black tracking-tight">
            {currentModule.caseName}
          </span>
          {!isCaseClosed ? (
            <span className="hidden lg:inline-flex items-center gap-1 text-xs font-bold bg-white text-black border border-black px-2 py-0.5">
              <AlertCircle className="w-3 h-3 text-red-600" />
              ¡Faltan {pendingCount} {pendingCount === 1 ? 'pista' : 'pistas'} para cerrar el caso!
            </span>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-black uppercase bg-black text-neo-yellow border border-black px-2 py-0.5">
                🏆 Modo {savedMode.toUpperCase()}
              </span>
              {onOpenNextCase && (
                <button
                  onClick={onOpenNextCase}
                  className="inline-flex items-center gap-1 text-xs font-black bg-neo-green hover:bg-[#34e275] text-black border-2 border-black px-2.5 py-0.5 shadow-neo-sm active:translate-y-0.5 animate-pulse"
                >
                  <span>Siguiente Caso</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
                </button>
              )}
            </div>
          )}

          {onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className="hidden lg:inline-flex items-center gap-1 text-[11px] font-black bg-white hover:bg-stone-100 text-black border border-black px-2 py-0.5 shadow-neo-sm ml-1"
              title={isSidebarCollapsed ? "Mostrar columna del caso" : "Ocultar columna para ampliar editor"}
            >
              <span>{isSidebarCollapsed ? '▶ Ver Caso' : '◀ Ocultar Caso'}</span>
            </button>
          )}
        </div>

        {/* Pasos / Checkpoints del Caso */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 min-w-0">
          {currentModule.challenges.map((c, idx) => {
            const isDone = !!completedChallenges[c.id];
            const isCurrent = c.id === currentChallengeId;

            return (
              <button
                key={c.id}
                onClick={() => onSelectChallenge(c.id)}
                className={`shrink-0 flex items-center gap-1 px-2.5 py-1 text-xs font-black border-2 border-black transition-all active:translate-y-0.5 ${
                  isCurrent
                    ? 'bg-black text-white shadow-neo-sm'
                    : isDone
                    ? 'bg-neo-green text-black hover:bg-[#34e275]'
                    : 'bg-white text-stone-700 hover:bg-stone-100'
                }`}
                title={c.title}
              >
                <span>{isDone ? '✓' : idx + 1}</span>
                <span className="hidden sm:inline">{c.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
