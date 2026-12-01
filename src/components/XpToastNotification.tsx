import React, { useEffect } from 'react';
import { Sparkles, AlertTriangle, Info } from 'lucide-react';

export interface XpToastData {
  id: string;
  type: 'earned' | 'hint_penalty' | 'solution_penalty' | 'already_done';
  message: string;
  amountText?: string;
}

interface XpToastNotificationProps {
  toasts: XpToastData[];
  onDismiss: (id: string) => void;
}

export const XpToastNotification: React.FC<XpToastNotificationProps> = ({
  toasts,
  onDismiss
}) => {
  return (
    <div className="fixed top-16 right-4 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={() => onDismiss(toast.id)} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: XpToastData; onDismiss: () => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 3500);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  const getStyle = () => {
    switch (toast.type) {
      case 'earned':
        return 'bg-neo-green text-black border-black shadow-neo';
      case 'hint_penalty':
        return 'bg-amber-400 text-black border-black shadow-neo';
      case 'solution_penalty':
        return 'bg-red-500 text-white border-black shadow-neo';
      case 'already_done':
        return 'bg-stone-200 text-stone-800 border-black shadow-neo-sm';
      default:
        return 'bg-white text-black border-black shadow-neo';
    }
  };

  const getIcon = () => {
    switch (toast.type) {
      case 'earned':
        return <Sparkles className="w-5 h-5 text-black animate-spin duration-1000" />;
      case 'hint_penalty':
      case 'solution_penalty':
        return <AlertTriangle className="w-5 h-5 stroke-[2.5]" />;
      case 'already_done':
        return <Info className="w-5 h-5 text-stone-700" />;
    }
  };

  return (
    <div
      className={`pointer-events-auto border-3 p-3 flex items-center justify-between gap-3 animate-in slide-in-from-top-4 fade-in duration-200 ${getStyle()}`}
    >
      <div className="flex items-center gap-2.5">
        <div className="p-1 bg-white/40 border border-black/40 rounded-none shrink-0">
          {getIcon()}
        </div>
        <div>
          {toast.amountText && (
            <span className="font-mono font-black text-sm block leading-tight">
              {toast.amountText}
            </span>
          )}
          <span className="text-xs font-bold leading-tight block">
            {toast.message}
          </span>
        </div>
      </div>
      <button
        onClick={onDismiss}
        className="text-xs font-black px-1.5 py-0.5 hover:bg-black/10 border border-black/20"
      >
        ✕
      </button>
    </div>
  );
};
