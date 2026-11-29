import type { Badge, UserRank } from '../types/game';

export const USER_RANKS: UserRank[] = [
  { level: 1, title: 'Novato de Consultas', minXp: 0, badgeColor: 'bg-stone-200' },
  { level: 2, title: 'Explorador de Tablas', minXp: 150, badgeColor: 'bg-neo-yellow' },
  { level: 3, title: 'Detective de Datos', minXp: 400, badgeColor: 'bg-neo-cyan' },
  { level: 4, title: 'Arquitecto Relacional', minXp: 800, badgeColor: 'bg-neo-green' },
  { level: 5, title: 'Mago de las Ventanas', minXp: 1500, badgeColor: 'bg-neo-pink' },
  { level: 6, title: 'Gran DBA Legendario', minXp: 2500, badgeColor: 'bg-neo-purple' },
];

export const ALL_BADGES: Badge[] = [
  {
    id: 'first_select',
    name: 'El Primer SELECT',
    description: 'Ejecuta tu primera consulta con éxito.',
    icon: '⚡',
    category: 'basico'
  },
  {
    id: 'filter_master',
    name: 'Filtro Impecable',
    description: 'Domina la cláusula WHERE y operadores de comparación.',
    icon: '🎯',
    category: 'basico'
  },
  {
    id: 'sorter',
    name: 'Orden Obsesivo',
    description: 'Aplica ORDER BY ascendente y descendente a la perfección.',
    icon: '📊',
    category: 'basico'
  },
  {
    id: 'group_guru',
    name: 'Gran Agrupador',
    description: 'Combina GROUP BY con HAVING y funciones agregadas.',
    icon: '🧩',
    category: 'intermedio'
  },
  {
    id: 'join_bridge',
    name: 'Constructor de Puentes',
    description: 'Une múltiples tablas exitosamente mediante INNER JOIN.',
    icon: '🌉',
    category: 'intermedio'
  },
  {
    id: 'left_join_detective',
    name: 'El Sabueso del LEFT JOIN',
    description: 'Encuentra registros huérfanos o con valores NULL.',
    icon: '🔍',
    category: 'intermedio'
  },
  {
    id: 'data_modifier',
    name: 'Cirujano de Datos',
    description: 'Inserta, actualiza y elimina registros con seguridad.',
    icon: '🛠️',
    category: 'intermedio'
  },
  {
    id: 'cte_architect',
    name: 'Arquitecto CTE',
    description: 'Construye consultas complejas y elegantes usando WITH.',
    icon: '🏛️',
    category: 'avanzado'
  },
  {
    id: 'window_vision',
    name: 'Visión de Ventana',
    description: 'Domina PARTITION BY y funciones analíticas (ROW_NUMBER, RANK).',
    icon: '🪟',
    category: 'avanzado'
  },
  {
    id: 'no_hints',
    name: 'Mente Brillante',
    description: 'Supera un caso completo sin revelar ninguna pista.',
    icon: '🧠',
    category: 'racha'
  },
  {
    id: 'streak_3',
    name: 'En Llamas (3 Días)',
    description: 'Mantén una racha de práctica de 3 días consecutivos.',
    icon: '🔥',
    category: 'racha'
  },
  {
    id: 'case_closed_1',
    name: 'Caso 01 Cerrado',
    description: 'Resuelve todos los misterios de la Librería Fantasma.',
    icon: '🏆',
    category: 'basico'
  }
];

export function getUserRank(xp: number): UserRank {
  for (let i = USER_RANKS.length - 1; i >= 0; i--) {
    if (xp >= USER_RANKS[i].minXp) {
      return USER_RANKS[i];
    }
  }
  return USER_RANKS[0];
}

export function getNextRank(xp: number): { nextRank: UserRank | null; xpNeeded: number; progressPercent: number } {
  const current = getUserRank(xp);
  const next = USER_RANKS.find(r => r.level === current.level + 1);
  if (!next) {
    return { nextRank: null, xpNeeded: 0, progressPercent: 100 };
  }
  const currentLevelBase = current.minXp;
  const range = next.minXp - currentLevelBase;
  const progressInLevel = xp - currentLevelBase;
  const percent = Math.min(100, Math.round((progressInLevel / range) * 100));

  return {
    nextRank: next,
    xpNeeded: next.minXp - xp,
    progressPercent: percent
  };
}
