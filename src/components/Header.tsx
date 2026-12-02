import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { getUserRank, getNextRank, ALL_BADGES } from '../data/badges';
import { LESSON_MODULES } from '../data/modules';
import { Flame, Trophy, Database, ShieldCheck, Home, Compass, Sparkles, UserPlus, LogOut, BookOpen, RotateCcw, GraduationCap } from 'lucide-react';
import { APP_VERSION } from '../constants/version';

interface HeaderProps {
  currentView: 'inicio' | 'campus' | 'politicas' | 'terminos';
  onNavigate: (view: 'inicio' | 'campus' | 'politicas' | 'terminos') => void;
  onOpenBadges: () => void;
  onOpenSchema: () => void;
  onOpenAuth: () => void;
  onOpenIntro?: () => void;
  onOpenResetProgress?: () => void;
  onOpenFinalExam?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenBadges,
  onOpenSchema,
  onOpenAuth,
  onOpenIntro,
  onOpenResetProgress,
  onOpenFinalExam
}) => {
  const { xp, streakDays, username, isGuest, unlockedBadges, logoutToGuest, completedChallenges } = useGameStore();

  const allChallengesCompleted = LESSON_MODULES.every(m =>
    m.challenges.every(c => !!completedChallenges[c.id])
  );
  const isEligibleForDiploma = !isGuest && allChallengesCompleted;

  const currentRank = getUserRank(xp);
  const { nextRank, xpNeeded, progressPercent } = getNextRank(xp);

  return (
    <header className="border-b-4 border-black bg-white px-2.5 sm:px-4 py-2 sm:py-2.5 md:sticky md:top-0 z-30 shadow-neo">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 sm:gap-2.5">
        {/* 1. Logo + Versión + Navegación Global */}
        <div className="w-full lg:w-auto flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => onNavigate('inicio')}
              className="bg-neo-yellow border-2 border-black px-2 sm:px-2.5 py-1 font-black text-sm sm:text-lg tracking-tight shadow-neo-sm transform -rotate-1 flex items-center gap-1 sm:gap-1.5 transition-transform active:translate-y-0.5"
            >
              <img src="/favicon.svg" alt="SQLab Logo" className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>SQLab</span>
              <span className="text-[10px] bg-black text-white px-1 py-0.2 rounded-none font-bold uppercase">ES</span>
            </button>
            <span className="inline-block text-[10px] font-mono font-black bg-stone-100 border border-black px-1.5 py-0.5 shadow-neo-sm whitespace-nowrap">
              {APP_VERSION}
            </span>
          </div>

          {/* Selector de Vistas: Inicio vs Campus (ocupa el espacio restante de forma equilibrada en móvil) */}
          <nav className="flex-1 lg:flex-none flex items-center gap-1 bg-stone-100 p-0.5 border border-black text-[11px] sm:text-xs font-bold min-w-0">
            <button
              onClick={() => onNavigate('inicio')}
              className={`flex-1 lg:flex-none justify-center px-2 sm:px-2.5 py-1 flex items-center gap-1 transition-colors whitespace-nowrap ${
                currentView === 'inicio' ? 'bg-black text-white' : 'text-stone-700 hover:text-black'
              }`}
              title="Inicio"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>Inicio</span>
            </button>
            <button
              onClick={() => onNavigate('campus')}
              className={`flex-1 lg:flex-none justify-center px-2 sm:px-2.5 py-1 flex items-center gap-1 transition-colors whitespace-nowrap ${
                currentView === 'campus' ? 'bg-neo-yellow text-black font-black' : 'text-stone-700 hover:text-black'
              }`}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>Campus</span>
              {currentView !== 'campus' && (
                <span className="w-1.5 h-1.5 rounded-full bg-neo-green inline-block animate-pulse shrink-0" />
              )}
            </button>
          </nav>
        </div>

        {/* 2. Gamificación Central: Modo Invitado vs Usuario Registrado */}
        {isGuest ? (
          /* MODO INVITADO / DEMO */
          <div className="w-full lg:w-auto flex items-center gap-2">
            <div className="flex-1 lg:flex-none flex items-center justify-between lg:justify-start gap-1.5 bg-yellow-100 border-2 border-black px-2.5 py-1 shadow-neo-sm text-xs font-bold text-stone-800 min-w-0">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
                <span className="font-black uppercase tracking-wider text-[11px] text-black">
                  Modo Demo
                </span>
              </span>
              {xp > 0 && (
                <span className="bg-black text-neo-yellow font-mono px-1.5 py-0.2 text-[10px] font-black">
                  +{xp} XP <span className="hidden sm:inline">acumulados</span>
                </span>
              )}
            </div>

            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1 text-[11px] font-black uppercase bg-neo-green hover:bg-[#32e073] text-black border-2 border-black px-2.5 py-1 shadow-neo-sm transition-transform active:translate-y-0.5 shrink-0"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Guardar en Cuenta</span>
              <span className="sm:hidden">Guardar</span>
            </button>
          </div>
        ) : (
          /* USUARIO REGISTRADO: TARJETA COMPACTA SIN HUECOS */
          <div className="w-full lg:w-auto flex items-stretch lg:items-center gap-1.5 sm:gap-2.5">
            {/* Rango, Nivel y Barra de Progreso (ocupa el ancho disponible en móvil) */}
            <div className="flex-1 lg:flex-none flex flex-col justify-center lg:items-end bg-stone-50 lg:bg-transparent border-2 lg:border-0 border-black px-2 py-1 lg:p-0 min-w-0">
              <div className="flex items-center justify-between lg:justify-end gap-1.5">
                <span
                  className={`text-[10px] sm:text-[11px] font-black px-1.5 sm:px-2 py-0.5 border border-black lg:border-2 ${currentRank.badgeColor} shadow-neo-sm whitespace-nowrap truncate`}
                  title={`Nivel ${currentRank.level}: ${currentRank.title}`}
                >
                  Lvl {currentRank.level}<span className="hidden sm:inline">: {currentRank.title}</span>
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono font-bold bg-black text-neo-yellow px-1.5 py-0.5 border border-black lg:border-2 whitespace-nowrap shrink-0">
                  {xp} XP
                </span>
              </div>
              {nextRank && (
                <div className="w-full lg:w-32 mt-1 flex items-center gap-1.5">
                  <div className="flex-1 h-1.5 bg-stone-200 border border-black overflow-hidden">
                    <div
                      className="h-full bg-neo-green transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono font-bold text-stone-600 shrink-0">
                    -{xpNeeded} XP
                  </span>
                </div>
              )}
            </div>

            {/* Racha y Medallas */}
            <div className="flex items-stretch lg:items-center gap-1.5 shrink-0">
              <div className="flex items-center justify-center gap-1 bg-orange-100 border-2 border-black px-2 py-1 lg:py-0.5 shadow-neo-sm">
                <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-500 shrink-0" />
                <span className="text-xs font-black">{streakDays}d</span>
              </div>

              <button
                onClick={onOpenBadges}
                className="flex items-center justify-center gap-1 bg-neo-cyan hover:bg-[#33f3ff] border-2 border-black px-2 py-1 lg:py-0.5 text-xs font-black shadow-neo-sm transition-transform active:translate-y-0.5"
                title="Ver Colección de Medallas"
              >
                <Trophy className="w-3.5 h-3.5 text-black shrink-0" />
                <span>{unlockedBadges.length}/{ALL_BADGES.length}</span>
              </button>
            </div>
          </div>
        )}

        {/* 3. Barra de Acciones: distribución equilibrada sin huecos vacíos */}
        <div className="w-full lg:w-auto flex items-center gap-1.5 sm:gap-2">
          {onOpenIntro && (
            <button
              onClick={onOpenIntro}
              className="flex-1 lg:flex-none flex items-center justify-center gap-1 bg-yellow-100 hover:bg-yellow-200 border-2 border-black px-2 sm:px-2.5 py-1.5 lg:py-1 text-[11px] sm:text-xs font-black shadow-neo-sm transition-transform active:translate-y-0.5 whitespace-nowrap"
              title="Manual de Introducción: ¿Qué es SQL, Por qué y Dónde se aplica?"
            >
              <BookOpen className="w-3.5 h-3.5 text-black shrink-0" />
              <span className="hidden md:inline">¿Qué es SQL?</span>
              <span className="md:hidden">Guía SQL</span>
            </button>
          )}

          {currentView === 'campus' && (
            <button
              onClick={onOpenSchema}
              className="flex-1 lg:flex-none flex items-center justify-center gap-1 bg-white hover:bg-stone-50 border-2 border-black px-2 sm:px-2.5 py-1.5 lg:py-1 text-[11px] sm:text-xs font-bold shadow-neo-sm transition-transform active:translate-y-0.5 whitespace-nowrap"
              title="Ver tablas y columnas de la BD activa"
            >
              <Database className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="hidden md:inline">Esquema BD</span>
              <span className="md:hidden">Tablas</span>
            </button>
          )}

          {isEligibleForDiploma && onOpenFinalExam && (
            <button
              onClick={onOpenFinalExam}
              className="flex-1 lg:flex-none flex items-center justify-center gap-1 bg-purple-100 hover:bg-purple-200 text-purple-950 border-2 border-black px-2 sm:px-2.5 py-1.5 lg:py-1 text-[11px] sm:text-xs font-black shadow-neo-sm transition-transform active:translate-y-0.5 animate-pulse whitespace-nowrap"
              title="¡Has completado todos los casos! Rendir Examen Final y obtener Diploma Oficial"
            >
              <GraduationCap className="w-3.5 h-3.5 text-purple-900 shrink-0" />
              <span>Diploma</span>
            </button>
          )}

          {/* Botón Perfil / Iniciar Sesión / Opciones de Cuenta */}
          <button
            onClick={onOpenAuth}
            className={`flex-1 lg:flex-none flex items-center justify-center gap-1.5 border-2 border-black px-2 sm:px-3 py-1.5 lg:py-1 text-[11px] sm:text-xs font-black shadow-neo-sm transition-transform active:translate-y-0.5 min-w-0 ${
              isGuest ? 'bg-neo-yellow hover:bg-[#ffea2e]' : 'bg-neo-green hover:bg-[#2fe06f]'
            }`}
            title={isGuest ? 'Iniciar sesión o crear cuenta' : 'Abrir mi perfil de detective y ranking'}
          >
            {isGuest ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-black shrink-0" />
                <span className="hidden sm:inline whitespace-nowrap">Iniciar Sesión / Registro</span>
                <span className="sm:hidden whitespace-nowrap">Cuenta</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-3.5 h-3.5 text-black shrink-0" />
                <span className="truncate max-w-[95px] sm:max-w-[110px]">{username}</span>
              </>
            )}
          </button>

          {/* Opciones directas para usuario registrado: Reiniciar y Salir */}
          {!isGuest && (
            <>
              {onOpenResetProgress && (
                <button
                  onClick={onOpenResetProgress}
                  className="shrink-0 flex items-center justify-center gap-1 bg-stone-100 hover:bg-red-50 text-stone-700 hover:text-red-900 border-2 border-black px-2 sm:px-2.5 py-1.5 lg:py-1 text-xs font-black shadow-neo-sm transition-transform active:translate-y-0.5"
                  title="Reiniciar progreso de cuenta a 0 XP"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-stone-600 shrink-0" />
                  <span className="hidden lg:inline">Reiniciar</span>
                </button>
              )}

              <button
                onClick={logoutToGuest}
                className="shrink-0 flex items-center justify-center gap-1 bg-red-100 hover:bg-red-200 text-red-950 border-2 border-black px-2 sm:px-2.5 py-1.5 lg:py-1 text-xs font-black shadow-neo-sm transition-transform active:translate-y-0.5"
                title="Cerrar sesión de detective"
              >
                <LogOut className="w-3.5 h-3.5 text-red-700 shrink-0" />
                <span className="hidden sm:inline">Salir</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
