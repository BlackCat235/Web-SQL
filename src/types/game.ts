export type GameMode = 'clasico' | 'contrarreloj' | 'solitario' | 'extremo';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // Emoji o nombre de icono Lucide
  category: 'basico' | 'intermedio' | 'avanzado' | 'racha' | 'velocidad' | 'hardcore' | 'extremo';
  unlockedAt?: string;
  isSecret?: boolean;
}

export interface UserRank {
  title: string;
  minXp: number;
  level: number;
  badgeColor: string;
}

export interface ChallengeTheory {
  concept: string; // Título del concepto (ej: "¿Qué es SELECT y cómo funciona?")
  explanation: string; // Explicación pedagógica paso a paso desde cero
  syntax: string; // Sintaxis general del comando
  inPlainSpanish: string; // Cómo se traduce y lee en lenguaje humano cotidiano
  detectiveTip?: string; // Regla de oro o tip práctico
}

export interface LessonChallenge {
  id: string;
  title: string;
  subtitle: string;
  theory?: ChallengeTheory; // Lección teórica didáctica desde cero
  storyContext: string; // Narrativa inmersiva del caso
  objective: string; // Qué debe lograr la consulta
  canonicalQuery: string; // Solución esperada
  initialQuery?: string; // Código inicial en el editor
  hints: string[]; // Pistas progresivas
  requiredKeywords?: string[];
  strictOrder?: boolean;
  timeLimitSeconds?: number; // Para Modo Contrarreloj (ej. 60 o 90s)
  maxExecutionTimeMs?: number; // Para Casos Extremos (ej. < 15ms)
  xpReward: number;
}

export interface LessonModule {
  id: string;
  number: number;
  title: string;
  caseName: string; // Ej: "Caso #1: El Enigma de la Librería Fantasma"
  description: string;
  isDemo?: boolean; // Caso 1 es demo pública; casos 2-8 requieren registro
  schemaSql: string; // Script DDL y DML para este caso
  challenges: LessonChallenge[];
}

export interface GameState {
  // Usuario y Perfil
  username: string;
  isGuest: boolean;
  apiToken?: string;
  avatarSeed: string;

  // Gamificación y Progreso
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  completedChallenges: Record<string, { completedAt: string; usedHints: boolean; usedSolution?: boolean; attempts: number }>;
  userQueries: Record<string, string>; // Código guardado por reto
  unlockedBadges: string[];

  // Estado del Curso Activo
  currentModuleId: string;
  currentChallengeId: string;

  // Modos de Juego y Desafíos Especiales
  activeMode: GameMode;
  caseModes: Record<string, GameMode>; // Modo fijado por caso (moduleId -> GameMode)
  modeCompletions: Record<string, GameMode[]>; // Retos completados en cada modo

  // Acciones
  setActiveMode: (mode: GameMode) => void;
  setCaseMode: (moduleId: string, mode: GameMode) => void;
  recordModeVictory: (challengeId: string, mode: GameMode) => void;
  setUsername: (name: string) => void;
  setUserSession: (
    username: string,
    token: string,
    userData?: {
      xp?: number;
      streakDays?: number;
      badgesCount?: number;
      unlockedBadges?: string[];
      completedChallenges?: Record<string, { completedAt: string; usedHints: boolean; usedSolution?: boolean; attempts: number }>;
      userQueries?: Record<string, string>;
      caseModes?: Record<string, GameMode>;
      modeCompletions?: Record<string, GameMode[]>;
    }
  ) => void;
  logoutToGuest: () => void;
  setCurrentChallenge: (moduleId: string, challengeId: string) => void;
  saveUserQuery: (challengeId: string, query: string) => void;
  completeChallenge: (challengeId: string, xp: number, usedHints: boolean, usedSolution?: boolean) => { earnedXp: number; newBadges: Badge[] };
  unlockBadge: (badgeId: string) => void;
  checkStreak: () => void;
  resetProgress: () => void;
}
