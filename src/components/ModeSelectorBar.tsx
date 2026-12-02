import React, { useEffect, useState, useRef } from 'react';
import type { GameMode } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { Timer, EyeOff, Zap, Shield, Lock, RotateCcw, SlidersHorizontal } from 'lucide-react';

interface ModeSelectorBarProps {
  challengeId: string;
  moduleId: string;
  timeLimitSeconds?: number;
  onTimeout?: () => void;
  onRequireAuth: () => void;
  onResetTimer?: () => void;
  onOpenCaseModeModal?: () => void;
  isCompleted?: boolean;
}

export const ModeSelectorBar: React.FC<ModeSelectorBarProps> = ({
  challengeId,
  moduleId,
  timeLimitSeconds = 60,
  onTimeout,
  onRequireAuth,
  onResetTimer,
  onOpenCaseModeModal,
  isCompleted = false
}) => {
  const { activeMode, setCaseMode, isGuest } = useGameStore();
  const [timeLeft, setTimeLeft] = useState<number>(timeLimitSeconds);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [hasTimedOut, setHasTimedOut] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  // Reiniciar temporizador cuando cambia el reto o el límite
  useEffect(() => {
    setTimeLeft(timeLimitSeconds);
    setHasTimedOut(false);
    if (activeMode === 'contrarreloj' && !isCompleted) {
      setIsTimerRunning(true);
    } else {
      setIsTimerRunning(false);
    }
  }, [challengeId, timeLimitSeconds, activeMode, isCompleted]);

  // Manejo del intervalo del temporizador
  useEffect(() => {
    if (activeMode !== 'contrarreloj' || isCompleted || hasTimedOut || !isTimerRunning) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setIsTimerRunning(false);
          setHasTimedOut(true);
          if (onTimeout) onTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeMode, isCompleted, hasTimedOut, isTimerRunning, onTimeout]);

  const handleSelectMode = (mode: GameMode) => {
    if (mode !== 'clasico' && isGuest) {
      onRequireAuth();
      return;
    }
    setCaseMode(moduleId, mode);
    setHasTimedOut(false);
    setTimeLeft(timeLimitSeconds);
    if (mode === 'contrarreloj' && !isCompleted) {
      setIsTimerRunning(true);
    }
  };

  const handleRestartTimer = () => {
    setTimeLeft(timeLimitSeconds);
    setHasTimedOut(false);
    setIsTimerRunning(true);
    if (onResetTimer) onResetTimer();
  };

  const progressPercent = Math.max(0, Math.min(100, (timeLeft / timeLimitSeconds) * 100));

  // Color de tensión según el tiempo restante
  const getTimerColor = () => {
    if (timeLeft <= 10) return 'text-red-600 bg-red-100 border-red-500 animate-pulse';
    if (timeLeft <= 25) return 'text-amber-700 bg-amber-100 border-amber-500';
    return 'text-green-800 bg-green-100 border-green-600';
  };

  const getProgressBarColor = () => {
    if (timeLeft <= 10) return 'bg-red-500';
    if (timeLeft <= 25) return 'bg-amber-400';
    return 'bg-neo-green';
  };

  return (
    <div className="bg-white border-2 border-black shadow-neo-sm p-2.5 sm:p-3 mb-1 w-full min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2.5 min-w-0">
        {/* Selector de Modos */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto flex-nowrap sm:flex-wrap w-full sm:w-auto pb-1 sm:pb-0">
          <span className="text-[10px] sm:text-xs font-black uppercase text-stone-500 mr-1 hidden sm:inline shrink-0">
            Modo:
          </span>

          {/* 1. Clásico */}
          <button
            onClick={() => handleSelectMode('clasico')}
            className={`shrink-0 px-2.5 py-1 text-xs font-black uppercase transition-transform active:translate-y-0.5 border-2 border-black whitespace-nowrap ${
              activeMode === 'clasico'
                ? 'bg-neo-yellow text-black shadow-neo-sm'
                : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            🎮 Clásico
          </button>

          {/* 2. Contrarreloj */}
          <button
            onClick={() => handleSelectMode('contrarreloj')}
            className={`shrink-0 px-2.5 py-1 text-xs font-black uppercase flex items-center gap-1.5 transition-transform active:translate-y-0.5 border-2 border-black whitespace-nowrap ${
              activeMode === 'contrarreloj'
                ? 'bg-neo-cyan text-black shadow-neo-sm'
                : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Timer className="w-3.5 h-3.5 text-black" />
            <span>Contrarreloj</span>
            {isGuest ? (
              <Lock className="w-3 h-3 text-stone-400" />
            ) : (
              <span className="text-[9px] bg-black text-white px-1 py-0.2 rounded font-mono">2x XP</span>
            )}
          </button>

          {/* 3. Detective Solitario */}
          <button
            onClick={() => handleSelectMode('solitario')}
            className={`shrink-0 px-2.5 py-1 text-xs font-black uppercase flex items-center gap-1.5 transition-transform active:translate-y-0.5 border-2 border-black whitespace-nowrap ${
              activeMode === 'solitario'
                ? 'bg-purple-200 text-purple-950 shadow-neo-sm'
                : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>Solitario</span>
            {isGuest ? (
              <Lock className="w-3 h-3 text-stone-400" />
            ) : (
              <span className="text-[9px] bg-purple-900 text-white px-1 py-0.2 rounded font-mono">+50% XP</span>
            )}
          </button>

          {/* 4. Casos Extremos */}
          <button
            onClick={() => handleSelectMode('extremo')}
            className={`shrink-0 px-2.5 py-1 text-xs font-black uppercase flex items-center gap-1.5 transition-transform active:translate-y-0.5 border-2 border-black whitespace-nowrap ${
              activeMode === 'extremo'
                ? 'bg-red-200 text-red-950 shadow-neo-sm'
                : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-red-600 fill-red-600" />
            <span>Extremo</span>
            {isGuest ? (
              <Lock className="w-3 h-3 text-stone-400" />
            ) : (
              <span className="text-[9px] bg-red-800 text-white px-1 py-0.2 rounded font-mono">2.5x XP</span>
            )}
          </button>

          {onOpenCaseModeModal && (
            <button
              onClick={onOpenCaseModeModal}
              className="shrink-0 px-2 py-1 text-xs font-black uppercase bg-stone-100 hover:bg-stone-200 border-2 border-black flex items-center gap-1 transition-transform active:translate-y-0.5 whitespace-nowrap"
              title="Ver todas las opciones de modo para este expediente"
            >
              <SlidersHorizontal className="w-3 h-3 text-stone-700" />
              <span className="hidden sm:inline">Elegir Modo</span>
            </button>
          )}
        </div>

        {/* Panel Activo del Modo */}
        <div className="flex items-center gap-2">
          {activeMode === 'contrarreloj' && (
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-1.5 px-2.5 py-0.5 border-2 rounded font-mono font-bold text-sm ${getTimerColor()}`}>
                <Timer className="w-4 h-4" />
                <span>{String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}</span>
              </div>
              {hasTimedOut && (
                <button
                  onClick={handleRestartTimer}
                  className="flex items-center gap-1 px-2 py-0.5 text-xs font-black bg-stone-900 text-white border-2 border-black hover:bg-black transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reiniciar</span>
                </button>
              )}
            </div>
          )}

          {activeMode === 'solitario' && (
            <div className="flex items-center gap-1 text-[11px] font-bold text-purple-900 bg-purple-50 px-2.5 py-1 border border-purple-300">
              <Shield className="w-3.5 h-3.5" />
              <span>Sin pistas ni sintaxis • Foco 100% analítico</span>
            </div>
          )}

          {activeMode === 'extremo' && (
            <div className="flex items-center gap-1 text-[11px] font-bold text-red-900 bg-red-50 px-2.5 py-1 border border-red-300">
              <Zap className="w-3.5 h-3.5 text-red-600" />
              <span>Latencia requerida: &lt; 15ms</span>
            </div>
          )}
        </div>
      </div>

      {/* Barra de progreso de tiempo para Contrarreloj */}
      {activeMode === 'contrarreloj' && !isCompleted && (
        <div className="mt-2 w-full bg-stone-200 h-1.5 border border-black overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ${getProgressBarColor()}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      {/* Alerta si el tiempo se agotó */}
      {activeMode === 'contrarreloj' && hasTimedOut && (
        <div className="mt-2 p-2 bg-red-100 border-2 border-red-500 text-red-900 text-xs font-bold flex items-center justify-between">
          <span>⏱️ ¡Tiempo agotado! La presión fue alta. Haz clic en 'Reiniciar' para volver a intentarlo sin penalización.</span>
          <button
            onClick={handleRestartTimer}
            className="ml-2 px-2 py-0.5 bg-red-600 text-white text-[11px] font-black uppercase hover:bg-red-700"
          >
            Reintentar
          </button>
        </div>
      )}
    </div>
  );
};
