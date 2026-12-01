import type { GameMode } from '../types/game';

/**
 * Resuelve la ruta adecuada de la API PHP en Laragon
 * Compatible tanto con:
 * - Vite dev server (http://localhost:5173/ -> /api/...)
 * - VirtualHost de Laragon (http://web-sql.test/ -> /api/...)
 * - Subcarpeta estándar de Apache (http://localhost/Web-SQL/ -> /Web-SQL/api/...)
 */
export function getApiEndpoint(endpoint: string): string {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
  const path = window.location.pathname;
  if (path.startsWith('/Web-SQL')) {
    return `/Web-SQL/api/${cleanEndpoint}`;
  }
  return `/api/${cleanEndpoint}`;
}

export interface PersistedUserProgress {
  unlockedBadges: string[];
  completedChallenges: Record<string, { completedAt: string; usedHints: boolean; usedSolution?: boolean; attempts: number }>;
  userQueries: Record<string, string>;
  caseModes: Record<string, GameMode>;
  modeCompletions: Record<string, GameMode[]>;
}

/**
 * Sincroniza el progreso actual (XP, medallas, retos) con el servidor y con el respaldo local.
 */
export async function syncUserProgressToServer(params: {
  username: string;
  xp: number;
  streakDays: number;
  badgesCount: number;
  progress: PersistedUserProgress;
}): Promise<boolean> {
  // Actualizar respaldo local si existiera esa cuenta
  try {
    const raw = localStorage.getItem('sqlab_local_accounts');
    if (raw) {
      const accounts = JSON.parse(raw);
      const key = params.username.toLowerCase();
      if (accounts[key]) {
        accounts[key] = {
          ...accounts[key],
          xp: params.xp,
          streakDays: params.streakDays,
          badgesCount: params.badgesCount,
          progress: params.progress,
          updatedAt: new Date().toISOString()
        };
        localStorage.setItem('sqlab_local_accounts', JSON.stringify(accounts));
      }
    }
  } catch {}

  try {
    const res = await fetch(getApiEndpoint('sync.php'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: params.username,
        mode: 'progress',
        xp: params.xp,
        streakDays: params.streakDays,
        badgesCount: params.badgesCount,
        progress: params.progress
      })
    });
    const data = await res.json().catch(() => null);
    return !!(res.ok && data?.status === 'success');
  } catch {
    return false;
  }
}

/**
 * Reinicia permanentemente a 0 XP, 0 medallas y sin historial tanto en el servidor como en localStorage.
 */
export async function resetUserProgressOnServer(username: string): Promise<boolean> {
  // Limpiar cuenta en respaldo local
  try {
    const raw = localStorage.getItem('sqlab_local_accounts');
    if (raw) {
      const accounts = JSON.parse(raw);
      const key = username.toLowerCase();
      if (accounts[key]) {
        accounts[key] = {
          ...accounts[key],
          xp: 0,
          streakDays: 1,
          badgesCount: 0,
          progress: null,
          updatedAt: new Date().toISOString()
        };
        localStorage.setItem('sqlab_local_accounts', JSON.stringify(accounts));
      }
    }
  } catch {}

  try {
    const res = await fetch(getApiEndpoint('sync.php'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username,
        mode: 'reset'
      })
    });
    const data = await res.json().catch(() => null);
    return !!(res.ok && data?.status === 'success');
  } catch {
    return false;
  }
}
