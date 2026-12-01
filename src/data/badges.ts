import type { Badge, UserRank } from '../types/game';

export const USER_RANKS: UserRank[] = [
  { level: 1, title: 'Novato de Consultas', minXp: 0, badgeColor: 'bg-stone-200' },
  { level: 2, title: 'Explorador de Tablas', minXp: 250, badgeColor: 'bg-neo-yellow' },
  { level: 3, title: 'Detective de Datos', minXp: 650, badgeColor: 'bg-neo-cyan' },
  { level: 4, title: 'Cirujano DML & Esquemas', minXp: 1150, badgeColor: 'bg-orange-200' },
  { level: 5, title: 'Arquitecto Relacional', minXp: 1750, badgeColor: 'bg-neo-green' },
  { level: 6, title: 'Mago de las Ventanas', minXp: 2450, badgeColor: 'bg-neo-pink' },
  { level: 7, title: 'Ingeniero de Bases de Datos', minXp: 3300, badgeColor: 'bg-blue-200' },
  { level: 8, title: 'Gran DBA Legendario', minXp: 4200, badgeColor: 'bg-neo-purple' },
];

export const ALL_BADGES: Badge[] = [
  {
    id: 'first_select',
    name: 'El Primer SELECT',
    description: 'Ejecuta tu primera consulta SQL con éxito.',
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
    id: 'case_closed_1',
    name: 'Caso #01 Cerrado',
    description: 'Resuelve todos los misterios de la Librería Fantasma.',
    icon: '🏆',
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
    id: 'case_closed_2',
    name: 'Caso #02 Cerrado',
    description: 'Descubre las anomalías en la Fuga de Métricas de Streaming.',
    icon: '🎵',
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
    name: 'Sabueso del LEFT JOIN',
    description: 'Encuentra registros huérfanos o con valores NULL.',
    icon: '🔍',
    category: 'intermedio'
  },
  {
    id: 'case_closed_3',
    name: 'Caso #03 Cerrado',
    description: 'Reconstruye las relaciones perdidas del E-Commerce.',
    icon: '🛒',
    category: 'intermedio'
  },
  {
    id: 'data_modifier',
    name: 'Cirujano de Datos',
    description: 'Inserta y actualiza registros en producción con seguridad.',
    icon: '🛠️',
    category: 'intermedio'
  },
  {
    id: 'dml_master',
    name: 'Caso #04: Maestro DML',
    description: 'Completa el Caso #04 dominando INSERT, UPDATE y DELETE.',
    icon: '💾',
    category: 'intermedio'
  },
  {
    id: 'ddl_architect',
    name: 'Caso #05: Arquitecto DDL',
    description: 'Diseña tablas, tipos de datos, ALTER TABLE y claves foráneas.',
    icon: '🏗️',
    category: 'avanzado'
  },
  {
    id: 'cte_architect',
    name: 'Caso #06: Arquitecto CTE',
    description: 'Construye subconsultas y tablas temporales elegantes con WITH.',
    icon: '🏛️',
    category: 'avanzado'
  },
  {
    id: 'window_vision',
    name: 'Caso #07: Visión de Ventana',
    description: 'Domina PARTITION BY y funciones analíticas (ROW_NUMBER, LAG).',
    icon: '🪟',
    category: 'avanzado'
  },
  {
    id: 'index_surgeon',
    name: 'Caso #08: Maestro de Índices',
    description: 'Domina CASE WHEN y acelera consultas críticas con CREATE INDEX.',
    icon: '⚡',
    category: 'avanzado'
  },
  {
    id: 'text_date_specialist',
    name: 'Caso #09: Forense Clínico',
    description: 'Domina LIKE, COALESCE, BETWEEN e IN en el Hospital Central.',
    icon: '🏥',
    category: 'intermedio'
  },
  {
    id: 'views_union_master',
    name: 'Caso #10: Maestro de Vistas',
    description: 'Consolida manifiestos con UNION ALL y crea tablas virtuales (VIEW).',
    icon: '🚢',
    category: 'avanzado'
  },
  {
    id: 'db_blueprint_master',
    name: 'Caso #11: Creador de BD',
    description: 'Modela esquemas bancarios completos (UNIQUE, CHECK, FK y DROP TABLE).',
    icon: '🏦',
    category: 'avanzado'
  },
  {
    id: 'acid_guardian',
    name: 'Caso #12: Guardián ACID',
    description: 'Ejecuta transacciones atómicas BEGIN/COMMIT y auditoría integral.',
    icon: '🔐',
    category: 'extremo'
  },
  {
    id: 'full_curriculum_master',
    name: 'Graduado 100% SQL',
    description: 'Completa absolutamente todos los 12 casos reales del campus.',
    icon: '🎓',
    category: 'extremo'
  },
  {
    id: 'no_hints',
    name: 'Mente Brillante',
    description: 'Supera un reto sin revelar pistas ni consultar la solución.',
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
    id: 'speed_demon',
    name: 'Velocista del SELECT',
    description: 'Resuelve un desafío en Modo Contrarreloj antes de que expire el tiempo.',
    icon: '⏱️',
    category: 'velocidad'
  },
  {
    id: 'speed_master',
    name: 'Rayo en la Consulta',
    description: 'Supera 3 desafíos en Modo Contrarreloj.',
    icon: '⚡',
    category: 'velocidad'
  },
  {
    id: 'speed_clutch',
    name: 'Al Límite del Tiempo',
    description: 'Resuelve un reto contrarreloj con menos de 10 segundos restantes.',
    icon: '⏳',
    category: 'velocidad'
  },
  {
    id: 'solitary_wolf',
    name: 'Lobo Solitario',
    description: 'Completa un reto sin pistas ni ayuda de sintaxis en Modo Solitario.',
    icon: '🕵️',
    category: 'hardcore'
  },
  {
    id: 'solitary_ace',
    name: 'Mente de Acero',
    description: 'Supera 5 retos en Modo Solitario con 100% de precisión.',
    icon: '🛡️',
    category: 'hardcore'
  },
  {
    id: 'extreme_survivor',
    name: 'Sobreviviente Extremo',
    description: 'Supera un desafío extremo con restricciones críticas de latencia.',
    icon: '🌋',
    category: 'extremo'
  },
  {
    id: 'extreme_optimizer',
    name: 'Cirujano de Rendimiento',
    description: 'Ejecuta una consulta forense en Modo Extremo en menos de 10 ms.',
    icon: '🚀',
    category: 'extremo'
  },
  {
    id: 'grand_dba_legend',
    name: 'Gran DBA Legendario',
    description: 'Alcanza el Nivel 8 (4,200+ XP) dominando todo el estándar SQL.',
    icon: '👑',
    category: 'extremo'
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
