import React from 'react';
import { ALL_BADGES } from '../data/badges';
import { useGameStore } from '../store/useGameStore';
import { X, Trophy, Lock, Check } from 'lucide-react';

interface BadgeCollectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BadgeCollectionModal: React.FC<BadgeCollectionModalProps> = ({ isOpen, onClose }) => {
  const { unlockedBadges } = useGameStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-100">
      <div className="neo-box bg-white border-4 border-black w-full max-w-3xl max-h-[85vh] flex flex-col shadow-neo-lg">
        {/* Cabecera */}
        <div className="bg-neo-cyan border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-black" />
            <div>
              <h3 className="font-black text-base uppercase tracking-tight text-black">
                Colección de Medallas e Insignias
              </h3>
              <p className="text-xs font-bold text-stone-800">
                Has desbloqueado {unlockedBadges.length} de {ALL_BADGES.length} medallas legendarias
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="neo-btn bg-white hover:bg-stone-100 p-1.5 text-black"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Grid de Medallas */}
        <div className="p-4 overflow-y-auto overscroll-contain grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {ALL_BADGES.map((badge) => {
            const isUnlocked = unlockedBadges.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`border-2 border-black p-3 transition-all flex flex-col justify-between ${
                  isUnlocked
                    ? 'bg-neo-yellow/30 shadow-neo-sm'
                    : 'bg-stone-100 opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xl" role="img" aria-label={badge.name}>
                      {badge.icon}
                    </span>
                    {isUnlocked ? (
                      <span className="flex items-center gap-0.5 text-[10px] font-black bg-neo-green text-black border border-black px-1.5 py-0.5">
                        <Check className="w-3 h-3 stroke-[3]" /> Conseguida
                      </span>
                    ) : (
                      <span className="flex items-center gap-0.5 text-[10px] font-black bg-stone-300 text-stone-700 border border-black px-1.5 py-0.5">
                        <Lock className="w-3 h-3" /> Bloqueada
                      </span>
                    )}
                  </div>

                  <h4 className="font-black text-sm text-black leading-tight">
                    {badge.name}
                  </h4>
                  <p className="text-xs text-stone-600 mt-1 font-medium">
                    {badge.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-black/10">
                  <span className="text-[10px] font-bold uppercase text-stone-500">
                    Categoría: {badge.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pie */}
        <div className="bg-stone-100 border-t-2 border-black p-3 text-right">
          <button
            onClick={onClose}
            className="neo-btn bg-black text-white hover:bg-stone-800 text-xs px-4 py-1.5 font-black uppercase"
          >
            Cerrar Colección
          </button>
        </div>
      </div>
    </div>
  );
};
