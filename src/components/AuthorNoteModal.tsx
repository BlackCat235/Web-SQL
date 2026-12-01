import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { X, Heart, Terminal, Code2, Sparkles } from 'lucide-react';

interface AuthorNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthorNoteModal: React.FC<AuthorNoteModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    confetti({
      particleCount: 55,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#FFE600', '#00F0FF', '#22C55E', '#EF4444']
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="neo-box bg-white border-4 border-black w-full max-w-lg max-h-[90vh] flex flex-col shadow-neo-lg overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="bg-stone-900 text-white border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-neo-yellow text-black border-2 border-black flex items-center justify-center text-lg shadow-neo-sm">
              🐈‍⬛
            </div>
            <div>
              <span className="text-[10px] font-black uppercase bg-neo-cyan text-black px-1.5 py-0.5 tracking-wider">
                Secreto Desbloqueado
              </span>
              <h3 className="font-black text-base uppercase tracking-tight text-neo-yellow mt-0.5 leading-none">
                Nota del Creador
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 border-2 border-black bg-white text-black hover:bg-stone-200 shadow-neo-sm transition-transform active:translate-y-0.5"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Cuerpo */}
        <div className="p-5 overflow-y-auto overscroll-contain space-y-4">
          {/* Tarjeta de Autor */}
          <div className="bg-neo-yellow/25 border-2 border-black p-3.5 flex items-center gap-3 shadow-neo-sm">
            <div className="w-12 h-12 bg-black text-neo-yellow border-2 border-black flex items-center justify-center shrink-0">
              <Terminal className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="font-black text-sm sm:text-base text-black leading-tight">
                Carlos Andrés Contreras Pinto
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-[11px] font-mono font-black bg-black text-neo-green px-2 py-0.5">
                  Blackcat-Dev
                </span>
                <span className="text-[11px] font-bold text-stone-600 flex items-center gap-1">
                  <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                  Creador de SQLab ES
                </span>
              </div>
            </div>
          </div>

          {/* Historia y Motivación */}
          <div className="space-y-3 text-xs sm:text-sm text-stone-800 leading-relaxed font-medium">
            <p>
              ¡Encontraste el rincón secreto de <strong>SQLab ES</strong>! Si llegaste hasta aquí haciendo clic en el corazón, quiero contarte brevemente por qué construí esta plataforma.
            </p>
            <p>
              Creé este proyecto con un propósito muy claro: <strong>fomentar la enseñanza de SQL 100% en español</strong>, lejos de los manuales fríos y abstractos, apostando por <strong>casos reales</strong> y un tono cercano, claro y realmente entendible para cualquiera que quiera dar sus primeros pasos o perfeccionarse en bases de datos.
            </p>
            <p className="border-l-4 border-black pl-3 py-1 bg-stone-50 text-stone-900 font-bold">
              Me apasiona crear herramientas útiles para la comunidad y pensar siempre en la experiencia del usuario final. Si esta web te ayudó a entender tu primer <code>SELECT</code> o a perderle el miedo a un <code>JOIN</code>, entonces todo el esfuerzo valió la pena.
            </p>
          </div>

          {/* Firma SQL */}
          <div className="bg-stone-900 text-stone-200 border-2 border-black p-3 font-mono text-[11px] shadow-neo-sm overflow-x-auto">
            <div className="flex items-center gap-1.5 text-neo-yellow font-bold text-[10px] uppercase mb-1.5">
              <Sparkles className="w-3 h-3" />
              <span>consulta_secreta.sql</span>
            </div>
            <pre className="whitespace-pre-wrap text-stone-200">
              <span className="text-purple-400 font-bold">SELECT</span>{' '}
              <span className="text-green-300">'¡Gracias por aprender aquí!'</span>{' '}
              <span className="text-purple-400 font-bold">AS</span> mensaje,{' '}
              <span className="text-green-300">'Blackcat-Dev'</span>{' '}
              <span className="text-purple-400 font-bold">AS</span> autor{'\n'}
              <span className="text-purple-400 font-bold">FROM</span> comunidad{' '}
              <span className="text-purple-400 font-bold">WHERE</span> idioma ={' '}
              <span className="text-green-300">'Español'</span>;
            </pre>
          </div>
        </div>

        {/* Pie */}
        <div className="bg-stone-100 border-t-2 border-black px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <a
            href="https://github.com/BlackCat235"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-black text-stone-800 hover:text-black flex items-center gap-1.5 underline underline-offset-2"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>@BlackCat235 en GitHub</span>
          </a>
          <button
            onClick={onClose}
            className="neo-btn-yellow text-xs px-4 py-1.5 font-black uppercase"
          >
            Seguir Aprendiendo
          </button>
        </div>
      </div>
    </div>
  );
};
