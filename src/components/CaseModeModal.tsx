import React, { useState } from 'react';
import type { GameMode, LessonModule } from '../types/game';
import { useGameStore } from '../store/useGameStore';
import { X, Timer, EyeOff, Zap, Check, Lock, ArrowRight } from 'lucide-react';

interface CaseModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  module: LessonModule;
  onSelectMode: (mode: GameMode) => void;
  onRequireAuth: () => void;
}

export const CaseModeModal: React.FC<CaseModeModalProps> = ({
  isOpen,
  onClose,
  module,
  onSelectMode,
  onRequireAuth
}) => {
  const { caseModes, isGuest } = useGameStore();
  const currentSavedMode = caseModes[module.id] || 'clasico';
  const [selectedMode, setSelectedMode] = useState<GameMode>(currentSavedMode);

  if (!isOpen) return null;

  const handleChoose = (mode: GameMode) => {
    if (mode !== 'clasico' && isGuest) {
      onRequireAuth();
      return;
    }
    setSelectedMode(mode);
  };

  const handleConfirm = () => {
    onSelectMode(selectedMode);
    onClose();
  };

  const MODES: {
    id: GameMode;
    title: string;
    badge: string;
    badgeColor: string;
    icon: React.ReactNode;
    desc: string;
    xpMultiplier: string;
  }[] = [
    {
      id: 'clasico',
      title: 'Modo Clásico',
      badge: 'Estándar',
      badgeColor: 'bg-neo-yellow text-black',
      icon: <span className="text-xl">🎮</span>,
      desc: 'Aprende a tu propio ritmo con pistas progresivas, estructura sintáctica y explicaciones paso a paso.',
      xpMultiplier: '1x XP Base'
    },
    {
      id: 'contrarreloj',
      title: 'Modo Contrarreloj',
      badge: 'Speedrun',
      badgeColor: 'bg-neo-cyan text-black',
      icon: <Timer className="w-5 h-5 text-black" />,
      desc: 'Resuelve el misterio contra el reloj (60s/90s). Si logras cerrar la pista a tiempo, duplicarás tu recompensa.',
      xpMultiplier: '2x XP (Doble)'
    },
    {
      id: 'solitario',
      title: 'Detective Solitario',
      badge: 'Hardcore',
      badgeColor: 'bg-purple-300 text-purple-950',
      icon: <EyeOff className="w-5 h-5 text-purple-900" />,
      desc: 'Pistas y estructuras bloqueadas. Solo tú y tu razonamiento relacional frente al código SQL.',
      xpMultiplier: '+50% XP Extra'
    },
    {
      id: 'extremo',
      title: 'Casos Extremos DBA',
      badge: 'Élite',
      badgeColor: 'bg-red-400 text-white',
      icon: <Zap className="w-5 h-5 text-red-600 fill-red-600" />,
      desc: 'Misiones de alta concurrencia. Tu consulta debe resolver el problema en menos de 15 milisegundos.',
      xpMultiplier: '2.5x XP Máximo'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="neo-box bg-white border-4 border-black shadow-neo-lg w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Cabecera */}
        <div className="bg-neo-yellow border-b-4 border-black p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider bg-black text-white px-2 py-0.5 inline-block mb-1">
              Configuración de Expediente
            </span>
            <h3 className="font-black text-base sm:text-lg text-black uppercase tracking-tight">
              {module.caseName}
            </h3>
            <p className="text-xs font-bold text-stone-800">
              Selecciona el modo de juego para resolver este caso. Quedará guardado en tu expediente.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 border-2 border-black bg-white hover:bg-stone-100 shadow-neo-sm text-black"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        {/* Lista de Modos */}
        <div className="p-4 overflow-y-auto overscroll-contain space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MODES.map((m) => {
              const isSelected = selectedMode === m.id;
              const isLocked = m.id !== 'clasico' && isGuest;

              return (
                <div
                  key={m.id}
                  onClick={() => handleChoose(m.id)}
                  className={`border-3 border-black p-3.5 flex flex-col justify-between cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-yellow-50 shadow-neo ring-2 ring-black'
                      : 'bg-white hover:bg-stone-50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {m.icon}
                        <h4 className="font-black text-sm text-black">{m.title}</h4>
                      </div>
                      <span className={`text-[10px] font-black uppercase px-1.5 py-0.5 border border-black ${m.badgeColor}`}>
                        {m.badge}
                      </span>
                    </div>

                    <p className="text-xs text-stone-600 font-medium leading-relaxed">
                      {m.desc}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-black/10 flex items-center justify-between">
                    <span className="text-[11px] font-mono font-black text-black bg-stone-100 border border-black px-1.5 py-0.5">
                      {m.xpMultiplier}
                    </span>

                    {isLocked ? (
                      <span className="text-[10px] font-bold text-stone-500 flex items-center gap-1">
                        <Lock className="w-3 h-3 text-stone-400" />
                        Requiere Cuenta
                      </span>
                    ) : isSelected ? (
                      <span className="text-xs font-black text-green-700 flex items-center gap-1">
                        <Check className="w-4 h-4 stroke-[3]" />
                        Seleccionado
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-stone-400">
                        Elegir
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pie */}
        <div className="bg-stone-100 border-t-2 border-black p-3.5 flex items-center justify-between">
          <span className="text-xs font-bold text-stone-500 hidden sm:inline">
            Podrás cambiar de modo en cualquier momento desde la barra superior.
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="neo-btn bg-white hover:bg-stone-200 text-xs px-3 py-2 font-bold"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirm}
              className="neo-btn-yellow text-xs font-black uppercase px-4 py-2 flex items-center gap-1.5 shadow-neo-sm"
            >
              <span>Confirmar Modo</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
