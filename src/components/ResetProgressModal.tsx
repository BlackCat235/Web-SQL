import React, { useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { resetUserProgressOnServer } from '../services/api';
import { AlertTriangle, Trash2, X, RotateCcw } from 'lucide-react';

interface ResetProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const ResetProgressModal: React.FC<ResetProgressModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const { username, isGuest, xp, unlockedBadges, completedChallenges, resetProgress } = useGameStore();
  const [confirmText, setConfirmText] = useState<string>('');
  const [isResetting, setIsResetting] = useState<boolean>(false);

  if (!isOpen) return null;

  const isConfirmed = confirmText.trim().toUpperCase() === 'REINICIAR';

  const handleReset = async () => {
    if (!isConfirmed || isResetting) return;
    setIsResetting(true);
    try {
      if (!isGuest && username && username !== 'Invitado') {
        await resetUserProgressOnServer(username);
      }
      resetProgress();
      setConfirmText('');
      onSuccess();
      onClose();
    } finally {
      setIsResetting(false);
    }
  };

  const handleCancel = () => {
    setConfirmText('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="neo-box bg-white border-4 border-black shadow-neo-lg w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
        {/* Cabecera */}
        <div className="bg-red-600 border-b-4 border-black p-3.5 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-black text-red-500 border-2 border-black shadow-neo-sm font-black text-sm">
              <Trash2 className="w-4 h-4 text-red-500" />
            </div>
            <div>
              <h3 className="font-black text-sm sm:text-base tracking-tight uppercase text-white">
                Zona de Peligro: Reinicio de Cuenta
              </h3>
              <p className="text-[11px] font-bold text-red-100">
                Detective: {username}
              </p>
            </div>
          </div>
          <button
            onClick={handleCancel}
            className="p-1 border-2 border-black bg-white hover:bg-stone-100 shadow-neo-sm text-black transition-transform active:translate-y-0.5"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain space-y-4">
          <div className="border-2 border-black bg-red-50 p-3.5 text-xs text-red-950 font-medium leading-relaxed shadow-neo-sm flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-red-900 block font-black mb-1">
                ¿Deseas empezar completamente desde cero?
              </strong>
              Esta acción borrará de forma permanente tu avance actual:
              <ul className="list-disc pl-4 mt-2 space-y-1 font-bold text-red-900 text-[11px]">
                <li>Tus <strong>{xp} XP</strong> volverán a <strong>0 XP</strong>.</li>
                <li>Tus <strong>{unlockedBadges.length} medallas</strong> volverán a bloquearse.</li>
                <li>Se reabrirán las <strong>{Object.keys(completedChallenges).length} pistas</strong> resueltas.</li>
                <li>Volverás al Rango <em>Nivel 1: Novato de Consultas</em>.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase text-stone-700 block">
              Para confirmar, escribe la palabra <span className="bg-red-100 text-red-800 px-1 font-mono">REINICIAR</span> abajo:
            </label>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="Escribe REINICIAR aquí"
              className="w-full border-2 border-black p-2 font-mono text-sm font-bold bg-white focus:outline-none focus:bg-yellow-50"
            />
          </div>
        </div>

        {/* Acciones */}
        <div className="bg-stone-100 border-t-2 border-black p-3 flex flex-col sm:flex-row items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleCancel}
            className="w-full sm:w-auto neo-btn bg-white hover:bg-stone-200 text-xs py-2 px-4 font-bold border-2 border-black"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={!isConfirmed || isResetting}
            className={`w-full sm:w-auto neo-btn text-xs font-black uppercase py-2 px-4 border-2 border-black shadow-neo-sm flex items-center justify-center gap-1.5 ${
              isConfirmed && !isResetting
                ? 'bg-red-600 hover:bg-red-700 text-white cursor-pointer'
                : 'bg-stone-300 text-stone-500 cursor-not-allowed opacity-60'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isResetting ? 'Reiniciando...' : 'Confirmar y Reiniciar Todo'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
