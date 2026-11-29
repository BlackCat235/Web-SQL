import React, { useState } from 'react';
import type { LessonChallenge, LessonModule } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { Target, Compass, Lightbulb, Check, Layers } from 'lucide-react';

interface ChallengeSidebarProps {
  module: LessonModule;
  challenge: LessonChallenge;
  allModules: LessonModule[];
  onSelectModule: (modId: string) => void;
  onHintRevealed: () => void;
  onRequireAuth: () => void;
}

export const ChallengeSidebar: React.FC<ChallengeSidebarProps> = ({
  module,
  challenge,
  allModules,
  onSelectModule,
  onHintRevealed,
  onRequireAuth
}) => {
  const { completedChallenges, isGuest } = useGameStore();
  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const isCompleted = !!completedChallenges[challenge.id];

  const handleRevealHint = (index: number) => {
    if (!revealedHints.includes(index)) {
      setRevealedHints([...revealedHints, index]);
      onHintRevealed();
    }
  };

  const handleModuleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const targetModId = e.target.value;
    const targetMod = allModules.find(m => m.id === targetModId);

    // Si el caso requiere cuenta y el usuario es invitado, sugerir registro
    if (isGuest && targetMod && targetMod.number > 1) {
      onRequireAuth();
      return;
    }

    onSelectModule(targetModId);
  };

  return (
    <div className="neo-box bg-white border-4 border-black flex flex-col h-full overflow-hidden">
      {/* Selector de Módulo / Caso */}
      <div className="p-3 bg-stone-100 border-b-2 border-black">
        <label className="text-[10px] font-black uppercase text-stone-500 flex items-center justify-between mb-1">
          <span className="flex items-center gap-1">
            <Layers className="w-3 h-3 text-black" />
            Expediente de Investigación:
          </span>
          {isGuest && (
            <span className="text-[10px] bg-neo-yellow text-black px-1.5 py-0.2 border border-black font-black uppercase">
              Demo pública: Caso #1
            </span>
          )}
        </label>
        <select
          value={module.id}
          onChange={handleModuleChange}
          className="w-full bg-white border-2 border-black font-bold text-xs p-2 shadow-neo-sm focus:outline-none focus:bg-yellow-50"
        >
          {allModules.map((m) => {
            const isLocked = isGuest && m.number > 1;
            return (
              <option key={m.id} value={m.id}>
                {isLocked ? '🔒 ' : ''}{m.caseName} {isLocked ? '(Requiere Registro)' : `(${m.challenges.length} pistas)`}
              </option>
            );
          })}
        </select>
      </div>

      {/* Contenido Teórico y Misión */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Cabecera del Reto Actual */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-stone-500 bg-stone-100 border border-black px-2 py-0.5">
              Pista #{challenge.id.split('-').pop()} • +{challenge.xpReward} XP
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 text-[11px] font-black bg-neo-green text-black border border-black px-2 py-0.5 shadow-neo-sm">
                <Check className="w-3 h-3 stroke-[3]" />
                Completado
              </span>
            )}
          </div>
          <h2 className="text-xl font-black text-black mt-1.5 tracking-tight">
            {challenge.title}
          </h2>
          <p className="text-xs font-bold text-stone-600">
            {challenge.subtitle}
          </p>
        </div>

        {/* Narrativa del Caso */}
        <div className="bg-stone-50 border-2 border-black p-3 shadow-neo-sm">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-black mb-1">
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            <span>Contexto del Caso</span>
          </div>
          <p className="text-xs text-stone-700 leading-relaxed font-medium">
            {challenge.storyContext}
          </p>
        </div>

        {/* Objetivo Principal */}
        <div className="bg-neo-yellow/30 border-2 border-black p-3.5 shadow-neo-sm">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-black mb-1.5">
            <Target className="w-4 h-4 text-black" />
            <span>Tu Misión (Consigna SQL)</span>
          </div>
          <p className="text-xs sm:text-sm font-extrabold text-black leading-snug">
            {challenge.objective}
          </p>
          {challenge.requiredKeywords && challenge.requiredKeywords.length > 0 && (
            <div className="mt-2.5 pt-2 border-t border-black/20 flex flex-wrap items-center gap-1">
              <span className="text-[10px] font-black uppercase text-stone-600">Requiere usar:</span>
              {challenge.requiredKeywords.map((kw) => (
                <span key={kw} className="bg-black text-neo-yellow font-mono text-[10px] font-black px-1.5 py-0.5">
                  {kw}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Sistema de Pistas Progresivas */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              Pistas de Investigación ({challenge.hints.length})
            </span>
            <span className="text-[10px] font-bold text-stone-500">
              {revealedHints.length === 0 ? 'Sin usar pistas (+25 XP bono)' : 'Pistas consultadas'}
            </span>
          </div>

          {challenge.hints.map((hint, idx) => {
            const isRevealed = revealedHints.includes(idx);
            return (
              <div key={idx} className="border-2 border-black bg-white overflow-hidden shadow-neo-sm">
                {isRevealed ? (
                  <div className="p-2.5 bg-yellow-50 text-xs text-stone-800 font-medium">
                    <span className="font-bold text-black mr-1">Pista {idx + 1}:</span>
                    {hint}
                  </div>
                ) : (
                  <button
                    onClick={() => handleRevealHint(idx)}
                    className="w-full text-left p-2 bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-700 flex items-center justify-between transition-colors"
                  >
                    <span>🔒 Revelar Pista #{idx + 1}</span>
                    <span className="text-[10px] font-black text-stone-500">Click para ver</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
