import React from 'react';
import { Heart, Shield, FileText, Compass, Sparkles, Code2 } from 'lucide-react';
import { APP_VERSION } from '../constants/version';

interface FooterProps {
  onNavigate: (view: 'inicio' | 'campus' | 'politicas' | 'terminos') => void;
  onOpenAuth: () => void;
  onHeartTrigger?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAuth, onHeartTrigger }) => {
  return (
    <footer className="border-t-4 border-black bg-stone-900 text-stone-200 mt-auto">
      {/* Sección principal del Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Columna 1: Identidad y Misión */}
        <div className="md:col-span-1 space-y-3">
          <div className="inline-flex items-center gap-2 bg-neo-yellow text-black border-2 border-black px-3 py-1 font-black text-lg tracking-tight shadow-neo-sm">
            <img src="/favicon.svg" alt="SQLab Logo" className="w-5 h-5 shrink-0" />
            <span>SQLab</span>
            <span className="text-xs bg-black text-white px-1.5 py-0.5 font-bold uppercase">ES</span>
            <span className="text-[10px] font-mono bg-white text-black px-1 border border-black font-bold">{APP_VERSION}</span>
          </div>
          <p className="text-xs text-stone-400 font-medium leading-relaxed">
            Plataforma interactiva de código abierto diseñada para aprender SQL y bases de datos desde cero hasta nivel profesional, 100% en español y con casos del mundo real.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <span className="text-[10px] font-black uppercase bg-stone-800 border border-stone-600 px-2 py-0.5 text-stone-300 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-neo-yellow" /> Código Visible en GitHub
            </span>
            <span className="text-[10px] font-black uppercase bg-stone-800 border border-stone-600 px-2 py-0.5 text-stone-300">
              SQLite WASM
            </span>
          </div>
        </div>

        {/* Columna 2: Explorar Plataforma */}
        <div className="space-y-2.5">
          <h4 className="font-black text-xs uppercase tracking-wider text-neo-yellow flex items-center gap-1">
            <Compass className="w-3.5 h-3.5" />
            Explorar
          </h4>
          <ul className="space-y-1.5 text-xs text-stone-300 font-medium">
            <li>
              <button
                onClick={() => onNavigate('inicio')}
                className="hover:text-neo-yellow transition-colors"
              >
                Página Principal & Visión
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('campus')}
                className="hover:text-neo-yellow transition-colors font-bold text-white flex items-center gap-1"
              >
                <span>Entrar al Campus (Casos)</span>
                <span className="text-[10px] bg-neo-green text-black px-1 font-black">PLAY</span>
              </button>
            </li>
            <li>
              <button
                onClick={onOpenAuth}
                className="hover:text-neo-yellow transition-colors"
              >
                Crear Cuenta / Iniciar Sesión
              </button>
            </li>
          </ul>
        </div>

        {/* Columna 3: Código Abierto & GitHub */}
        <div className="space-y-2.5">
          <h4 className="font-black text-xs uppercase tracking-wider text-neo-cyan flex items-center gap-1">
            <Code2 className="w-3.5 h-3.5" />
            Comunidad Open Source
          </h4>
          <ul className="space-y-1.5 text-xs text-stone-300 font-medium">
            <li>
              <a
                href="https://github.com/BlackCat235/web-sql"
                target="_blank"
                rel="noreferrer"
                className="hover:text-neo-cyan transition-colors flex items-center gap-1"
              >
                <span>Repositorio en GitHub</span>
                <span className="text-[10px] text-stone-500">↗</span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/BlackCat235/web-sql/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noreferrer"
                className="hover:text-neo-cyan transition-colors"
              >
                Contribuir con Nuevos Casos
              </a>
            </li>
            <li>
              <a
                href="https://github.com/BlackCat235/web-sql/issues"
                target="_blank"
                rel="noreferrer"
                className="hover:text-neo-cyan transition-colors"
              >
                Reportar un Error o Sugerencia
              </a>
            </li>
          </ul>
        </div>

        {/* Columna 4: Legal & Transparencia */}
        <div className="space-y-2.5">
          <h4 className="font-black text-xs uppercase tracking-wider text-stone-300 flex items-center gap-1">
            <Shield className="w-3.5 h-3.5" />
            Institucional & Legal
          </h4>
          <ul className="space-y-1.5 text-xs text-stone-300 font-medium">
            <li>
              <button
                onClick={() => onNavigate('politicas')}
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                <FileText className="w-3 h-3 text-stone-400" />
                <span>Políticas de Privacidad</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('terminos')}
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                <FileText className="w-3 h-3 text-stone-400" />
                <span>Términos de Código Abierto</span>
              </button>
            </li>
            <li>
              <span className="text-[11px] text-stone-500 block pt-1">
                Privacidad total: Las consultas de práctica se ejecutan de forma local en tu navegador.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Franja Inferior */}
      <div className="border-t border-stone-800 bg-black py-3.5 px-3 sm:px-4 text-[11px] sm:text-xs text-stone-400 font-medium">
        <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-2 whitespace-nowrap">
          <p className="flex items-center gap-1 min-w-0">
            <span>Hecho con</span>
            <span
              onClick={onHeartTrigger}
              className="inline-flex items-center select-none cursor-default shrink-0"
            >
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            </span>
            <span>
              para la comunidad<span className="hidden md:inline"> hispanohablante. 100% Gratuito y Libre.</span>
            </span>
          </p>
          <p className="text-stone-500 text-[11px] shrink-0">
            © {new Date().getFullYear()} SQLab ES<span className="hidden md:inline">. Proyecto de Código Abierto.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
