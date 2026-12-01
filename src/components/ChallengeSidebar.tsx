import React, { useState, useEffect } from 'react';
import type { LessonChallenge, LessonModule } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { Target, Compass, Lightbulb, Check, Layers, BookOpen, HelpCircle, Code, EyeOff, Lock } from 'lucide-react';

interface ChallengeSidebarProps {
  module: LessonModule;
  challenge: LessonChallenge;
  allModules: LessonModule[];
  onSelectModule: (modId: string) => void;
  onHintRevealed: () => void;
  onRequireAuth: () => void;
  forceRevealSyntax?: boolean;
  onOpenSolutionModal?: () => void;
}

export const ChallengeSidebar: React.FC<ChallengeSidebarProps> = ({
  module,
  challenge,
  allModules,
  onSelectModule,
  onHintRevealed,
  onRequireAuth,
  forceRevealSyntax = false,
  onOpenSolutionModal
}) => {
  const { completedChallenges, isGuest, activeMode } = useGameStore();
  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const [showFullTheory, setShowFullTheory] = useState<boolean>(true);
  const [showSyntax, setShowSyntax] = useState<boolean>(false);
  const isCompleted = !!completedChallenges[challenge.id];
  const isSolitaryMode = activeMode === 'solitario';

  // Resetear estados al cambiar de reto
  useEffect(() => {
    setShowSyntax(false);
  }, [challenge.id]);

  // Si se solicita forzar revelar la sintaxis desde el asistente
  useEffect(() => {
    if (forceRevealSyntax) {
      setShowSyntax(true);
    }
  }, [forceRevealSyntax]);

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

        {/* 1. SECCIÓN PEDAGÓGICA: APRENDE LA TÉCNICA (DESDE CERO) */}
        {challenge.theory && (
          <div className="border-2 border-black bg-blue-50/50 shadow-neo-sm overflow-hidden">
            <div className="bg-neo-cyan border-b-2 border-black p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-tight text-black">
                <BookOpen className="w-4 h-4 text-black shrink-0" />
                <span>Aprende la Técnica: {challenge.theory.concept}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowFullTheory(!showFullTheory)}
                className="text-[10px] font-mono font-bold bg-white border border-black px-1.5 py-0.5 hover:bg-stone-100"
              >
                {showFullTheory ? 'Ocultar' : 'Ver'}
              </button>
            </div>

            {showFullTheory && (
              <div className="p-3 space-y-2.5 text-xs">
                {/* Explicación paso a paso para novatos */}
                <p className="text-stone-800 leading-relaxed font-medium">
                  {challenge.theory.explanation}
                </p>

                {/* Diagrama de sintaxis (Protegida/Oculta por defecto para obligar al usuario a pensar) */}
                <div className="border border-black bg-stone-100 p-2 shadow-neo-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-stone-700 flex items-center gap-1">
                      <Code className="w-3 h-3 text-black" />
                      Estructura de la sentencia:
                    </span>
                    {isSolitaryMode ? (
                      <span className="text-[10px] font-black uppercase text-purple-900 bg-purple-200 border border-purple-400 px-1.5 py-0.5 flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" />
                        Bloqueada en Solitario
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowSyntax(!showSyntax)}
                        className="text-[10px] font-black uppercase text-black bg-white hover:bg-stone-50 border border-black px-1.5 py-0.5 shadow-neo-sm transition-transform active:translate-y-0.5"
                      >
                        {showSyntax ? 'Ocultar' : '👁️ Ver Estructura'}
                      </button>
                    )}
                  </div>

                  {isSolitaryMode ? (
                    <p className="text-[10px] text-purple-900 font-semibold mt-1 italic">
                      🛡️ En Modo Solitario no se muestra la estructura sintáctica para maximizar tu deducción.
                    </p>
                  ) : showSyntax ? (
                    <div className="mt-2 bg-stone-900 border border-black p-2 font-mono text-[11px] text-neo-yellow animate-in fade-in duration-150">
                      <code>{challenge.theory.syntax}</code>
                    </div>
                  ) : (
                    <p className="text-[10px] text-stone-500 italic mt-1 leading-tight">
                      Oculta por defecto para que pienses la lógica. Haz clic en "Ver Estructura" si necesitas consultar el orden de los comandos.
                    </p>
                  )}
                </div>

                {/* Traducción al lenguaje humano cotidiano */}
                <div className="bg-white border border-black p-2 flex items-start gap-1.5 text-[11px] font-semibold text-stone-800">
                  <span className="font-black text-black shrink-0">💬 En cristiano:</span>
                  <span className="italic text-stone-700">«{challenge.theory.inPlainSpanish}»</span>
                </div>

                {/* Tip del Detective */}
                {challenge.theory.detectiveTip && (
                  <div className="bg-amber-100/70 border border-amber-900/30 p-2 text-[11px] text-amber-950 font-medium flex items-start gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-amber-800 shrink-0 mt-0.5" />
                    <span>
                      <strong>Regla de oro:</strong> {challenge.theory.detectiveTip}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 2. NARRATIVA DEL CASO */}
        <div className="bg-stone-50 border-2 border-black p-3 shadow-neo-sm">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-black mb-1">
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            <span>Contexto del Caso (Investigación)</span>
          </div>
          <p className="text-xs text-stone-700 leading-relaxed font-medium">
            {challenge.storyContext}
          </p>
        </div>

        {/* 3. OBJETIVO / TU MISIÓN */}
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

        {/* 4. SISTEMA DE PISTAS PROGRESIVAS (ZEIGARNIK) */}
        <div className="space-y-2 pt-1">
          {isSolitaryMode ? (
            <div className="border-2 border-black bg-purple-100 p-3 shadow-neo-sm">
              <div className="flex items-center gap-1.5 text-xs font-black uppercase text-purple-950 mb-1">
                <EyeOff className="w-4 h-4 text-purple-800" />
                <span>Modo Detective Solitario</span>
              </div>
              <p className="text-xs text-purple-900 font-semibold leading-relaxed">
                Las pistas están totalmente deshabilitadas en este modo. Resuelve el caso deduciendo la solución por tu cuenta para reclamar tu bonificación del <strong>+50% XP</strong>.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  Pistas de Investigación ({challenge.hints.length})
                </span>
                <span className="text-[10px] font-bold text-stone-500">
                  {revealedHints.length === 0 ? 'Sin pistas (+25 XP bono)' : 'Pistas consultadas'}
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

              {onOpenSolutionModal && !isCompleted && (
                <div className="pt-2 border-t border-black/10">
                  <button
                    type="button"
                    onClick={onOpenSolutionModal}
                    className="w-full text-left p-2 bg-red-50 hover:bg-red-100 text-red-950 border border-red-300 text-xs font-bold flex items-center justify-between transition-colors shadow-neo-sm"
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="text-red-600 font-bold">⚠️</span>
                      <span>¿Atascado? Revelar Solución Oficial</span>
                    </span>
                    <span className="text-[10px] font-black uppercase text-red-700 bg-red-200 px-1.5 py-0.5 border border-red-400">
                      -70% XP
                    </span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
