import React, { useState, useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import { getUserRank } from '../data/badges';
import { X, User, Trophy, Flame, Shield, Check, Lock, LogIn, UserPlus, Database, CheckCircle2 } from 'lucide-react';
import { getApiEndpoint, syncUserProgressToServer, type PersistedUserProgress } from '../services/api';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LeaderboardUser {
  username: string;
  xp: number;
  streak_days: number;
  badges_count: number;
  isCurrentUser?: boolean;
}

interface LocalAccount {
  username: string;
  password?: string;
  xp: number;
  streakDays: number;
  badgesCount: number;
  progress?: PersistedUserProgress | null;
  updatedAt: string;
}

function getLocalAccounts(): Record<string, LocalAccount> {
  try {
    const raw = localStorage.getItem('sqlab_local_accounts');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLocalAccount(account: LocalAccount) {
  try {
    const accounts = getLocalAccounts();
    accounts[account.username.toLowerCase()] = account;
    localStorage.setItem('sqlab_local_accounts', JSON.stringify(accounts));
  } catch (err) {
    console.error('Error guardando cuenta local:', err);
  }
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const {
    username,
    isGuest,
    setUsername,
    setUserSession,
    logoutToGuest,
    xp,
    streakDays,
    unlockedBadges,
    completedChallenges,
    userQueries,
    caseModes,
    modeCompletions
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'perfil' | 'ranking'>('perfil');
  const [authMode, setAuthMode] = useState<'registro' | 'login'>('registro');

  // Campos de formulario
  const [formUsername, setFormUsername] = useState(username === 'Invitado' ? '' : username);
  const [formPassword, setFormPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Datos del Leaderboard y estado de carga / sincronización
  const [rawLeaderboard, setRawLeaderboard] = useState<LeaderboardUser[]>([]);
  const [isLoadingRanking, setIsLoadingRanking] = useState(false);
  const [isSyncWithServer, setIsSyncWithServer] = useState(false);

  const currentRank = getUserRank(xp);

  // Cargar ranking real desde el servidor
  useEffect(() => {
    if (activeTab === 'ranking' && isOpen) {
      let isMounted = true;
      setIsLoadingRanking(true);
      fetch(getApiEndpoint('ranking.php'))
        .then(res => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then(data => {
          if (!isMounted) return;
          if (data?.status === 'success' && Array.isArray(data.ranking)) {
            setRawLeaderboard(data.ranking);
            setIsSyncWithServer(true);
          } else {
            setRawLeaderboard([]);
            setIsSyncWithServer(false);
          }
        })
        .catch(() => {
          if (!isMounted) return;
          setRawLeaderboard([]);
          setIsSyncWithServer(false);
        })
        .finally(() => {
          if (isMounted) setIsLoadingRanking(false);
        });

      return () => {
        isMounted = false;
      };
    }
  }, [activeTab, isOpen]);

  // Construir la lista del ranking integrando al usuario actual
  const displayLeaderboard: LeaderboardUser[] = React.useMemo(() => {
    const list: LeaderboardUser[] = [...rawLeaderboard];

    // Combinar cuentas locales guardadas
    const localAccounts = getLocalAccounts();
    Object.values(localAccounts).forEach(acc => {
      const exists = list.some(item => item.username.toLowerCase() === acc.username.toLowerCase());
      if (!exists) {
        list.push({
          username: acc.username,
          xp: acc.xp,
          streak_days: acc.streakDays,
          badges_count: acc.badgesCount
        });
      }
    });

    const currentUserName = isGuest ? (username && username !== 'Invitado' ? username : 'Tú (Invitado)') : username;
    const existingIndex = list.findIndex(u => u.username.toLowerCase() === currentUserName.toLowerCase());

    if (existingIndex >= 0) {
      list[existingIndex] = {
        ...list[existingIndex],
        xp,
        streak_days: streakDays,
        badges_count: unlockedBadges.length,
        isCurrentUser: true
      };
    } else {
      list.push({
        username: currentUserName,
        xp,
        streak_days: streakDays,
        badges_count: unlockedBadges.length,
        isCurrentUser: true
      });
    }

    list.sort((a, b) => b.xp - a.xp);

    return list.map(item => ({
      ...item,
      isCurrentUser: item.isCurrentUser || item.username.toLowerCase() === currentUserName.toLowerCase()
    }));
  }, [rawLeaderboard, username, isGuest, xp, streakDays, unlockedBadges.length]);

  if (!isOpen) return null;

  const buildCurrentProgress = (): PersistedUserProgress => ({
    unlockedBadges,
    completedChallenges,
    userQueries,
    caseModes,
    modeCompletions
  });

  const handleSyncNow = async () => {
    if (isGuest || !username || username === 'Invitado') return;
    setIsSubmitting(true);
    setStatusMessage(null);
    const ok = await syncUserProgressToServer({
      username,
      xp,
      streakDays,
      badgesCount: unlockedBadges.length,
      progress: buildCurrentProgress()
    });
    setStatusMessage({
      type: ok ? 'success' : 'info',
      text: ok ? '¡Progreso sincronizado con el servidor!' : 'Progreso respaldado localmente en tu navegador.'
    });
    setIsSubmitting(false);
  };

  const handleSubmitAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUsername = formUsername.trim();
    if (!cleanUsername) {
      setStatusMessage({ type: 'error', text: 'Por favor ingresa un nombre de usuario.' });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    let backendSuccess = false;
    const currentProgress = buildCurrentProgress();

    // Intentar sincronizar con el servidor
    try {
      const payload = {
        username: cleanUsername,
        password: formPassword,
        mode: authMode,
        xp,
        streakDays,
        badgesCount: unlockedBadges.length,
        progress: currentProgress
      };

      const res = await fetch(getApiEndpoint('sync.php'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.status === 'success') {
        backendSuccess = true;
        const u = data.usuario;
        const serverProgress: PersistedUserProgress | null = u.progress || null;
        const restoredProgress = authMode === 'login'
          ? {
              unlockedBadges: serverProgress?.unlockedBadges ?? [],
              completedChallenges: serverProgress?.completedChallenges ?? {},
              userQueries: serverProgress?.userQueries ?? {},
              caseModes: serverProgress?.caseModes ?? {},
              modeCompletions: serverProgress?.modeCompletions ?? {}
            }
          : currentProgress;

        setUserSession(u.username, 'session-' + Date.now(), {
          xp: u.xp,
          streakDays: u.streakDays,
          badgesCount: u.badgesCount,
          ...restoredProgress
        });
        setUsername(u.username);
        setStatusMessage({
          type: 'success',
          text: `¡Cuenta ${authMode === 'registro' ? 'creada' : 'iniciada'} y sincronizada correctamente!`
        });
      } else if (data?.message) {
        setStatusMessage({ type: 'error', text: data.message });
        setIsSubmitting(false);
        return;
      }
    } catch {
      backendSuccess = false;
    }

    // Fallback a almacenamiento local si el servidor no respondió
    if (!backendSuccess) {
      const localAccounts = getLocalAccounts();
      const existingAccount = localAccounts[cleanUsername.toLowerCase()];

      if (authMode === 'registro') {
        const newAccount: LocalAccount = {
          username: cleanUsername,
          password: formPassword,
          xp,
          streakDays,
          badgesCount: unlockedBadges.length,
          progress: currentProgress,
          updatedAt: new Date().toISOString()
        };
        saveLocalAccount(newAccount);
        setUserSession(cleanUsername, 'session-local-' + Date.now(), {
          xp,
          streakDays,
          badgesCount: unlockedBadges.length,
          ...currentProgress
        });
        setUsername(cleanUsername);
        setStatusMessage({
          type: 'success',
          text: `¡Cuenta «${cleanUsername}» creada y guardada en tu navegador!`
        });
      } else {
        if (existingAccount) {
          if (existingAccount.password && formPassword && existingAccount.password !== formPassword) {
            setStatusMessage({
              type: 'error',
              text: 'Contraseña incorrecta para este usuario.'
            });
            setIsSubmitting(false);
            return;
          }
          const savedProg = existingAccount.progress;
          setUserSession(existingAccount.username, 'session-local-' + Date.now(), {
            xp: existingAccount.xp,
            streakDays: existingAccount.streakDays,
            badgesCount: existingAccount.badgesCount,
            unlockedBadges: savedProg?.unlockedBadges ?? [],
            completedChallenges: savedProg?.completedChallenges ?? {},
            userQueries: savedProg?.userQueries ?? {},
            caseModes: savedProg?.caseModes ?? {},
            modeCompletions: savedProg?.modeCompletions ?? {}
          });
          setUsername(existingAccount.username);
          setStatusMessage({
            type: 'success',
            text: `¡Bienvenido de nuevo, ${existingAccount.username}!`
          });
        } else {
          saveLocalAccount({
            username: cleanUsername,
            password: formPassword,
            xp,
            streakDays,
            badgesCount: unlockedBadges.length,
            progress: currentProgress,
            updatedAt: new Date().toISOString()
          });
          setUserSession(cleanUsername, 'session-local-' + Date.now(), {
            xp,
            streakDays,
            badgesCount: unlockedBadges.length,
            ...currentProgress
          });
          setUsername(cleanUsername);
          setStatusMessage({
            type: 'success',
            text: `¡Sesión iniciada! Cuenta local lista para ${cleanUsername}.`
          });
        }
      }
    }

    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-100">
      <div className="neo-box bg-white border-4 border-black w-full max-w-xl max-h-[90vh] flex flex-col shadow-neo-lg overflow-hidden">
        {/* Cabecera del Modal */}
        <div className="bg-neo-yellow border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-black" />
            <h3 className="font-black text-base uppercase tracking-tight text-black">
              Centro del Investigador SQL
            </h3>
          </div>
          <button
            onClick={onClose}
            className="neo-btn bg-white hover:bg-stone-100 p-1.5 text-black"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Pestañas de Navegación: Perfil vs Ranking */}
        <div className="flex border-b-2 border-black bg-stone-100">
          <button
            onClick={() => setActiveTab('perfil')}
            className={`flex-1 py-2.5 text-xs font-black uppercase flex items-center justify-center gap-1.5 border-r border-black transition-colors ${
              activeTab === 'perfil' ? 'bg-white text-black border-b-2 border-b-white -mb-[2px]' : 'text-stone-600 hover:bg-stone-200'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Mi Perfil & Cuenta</span>
          </button>
          <button
            onClick={() => setActiveTab('ranking')}
            className={`flex-1 py-2.5 text-xs font-black uppercase flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'ranking' ? 'bg-white text-black border-b-2 border-b-white -mb-[2px]' : 'text-stone-600 hover:bg-stone-200'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-600" />
            <span>Ranking de Alumnos</span>
          </button>
        </div>

        {/* Contenido según pestaña */}
        <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain space-y-4">
          {activeTab === 'perfil' ? (
            <>
              {/* Tarjeta de Identificación */}
              <div className="bg-stone-50 border-3 border-black p-4 shadow-neo-sm">
                <div className="flex items-center gap-3 pb-3 border-b-2 border-black/15">
                  <div className="w-12 h-12 bg-neo-yellow border-2 border-black flex items-center justify-center text-2xl shadow-neo-sm shrink-0">
                    🕵️
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-black text-base text-black truncate">{username}</h4>
                      {isGuest ? (
                        <span className="text-[10px] font-black uppercase bg-stone-200 border border-black px-1.5 py-0.2">
                          Invitado
                        </span>
                      ) : (
                        <span className="text-[10px] font-black uppercase bg-neo-green text-black border border-black px-1.5 py-0.2 flex items-center gap-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" /> Activo
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-stone-600 mt-0.5">
                      Rango: <span className="text-black font-black">{currentRank.title}</span> (Nivel {currentRank.level})
                    </p>
                  </div>
                </div>

                {/* Métricas de aprendizaje */}
                <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                  <div className="bg-white border border-black p-2">
                    <p className="text-[10px] font-black uppercase text-stone-500">Experiencia</p>
                    <p className="text-sm font-mono font-black text-black">{xp} XP</p>
                  </div>
                  <div className="bg-white border border-black p-2">
                    <p className="text-[10px] font-black uppercase text-stone-500">Racha</p>
                    <p className="text-sm font-mono font-black text-orange-600 flex items-center justify-center gap-0.5">
                      <Flame className="w-3.5 h-3.5 fill-orange-500" />
                      {streakDays}d
                    </p>
                  </div>
                  <div className="bg-white border border-black p-2">
                    <p className="text-[10px] font-black uppercase text-stone-500">Medallas</p>
                    <p className="text-sm font-mono font-black text-blue-600 flex items-center justify-center gap-0.5">
                      <Trophy className="w-3.5 h-3.5" />
                      {unlockedBadges.length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Si es Invitado: Formulario para registrarse o iniciar sesión */}
              {isGuest ? (
                <div className="border-2 border-black bg-stone-50 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Database className="w-4 h-4 text-blue-600" />
                      <span className="text-xs font-black uppercase text-black">
                        Registro de Usuario
                      </span>
                    </div>
                    {/* Toggle modo registro / login */}
                    <div className="flex border border-black text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setAuthMode('registro')}
                        className={`px-2 py-0.5 ${authMode === 'registro' ? 'bg-black text-white' : 'bg-white text-black'}`}
                      >
                        Crear Cuenta
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthMode('login')}
                        className={`px-2 py-0.5 ${authMode === 'login' ? 'bg-black text-white' : 'bg-white text-black'}`}
                      >
                        Entrar
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 font-medium">
                    {authMode === 'registro'
                      ? 'Crea tu cuenta para guardar tu progreso, medallas y posición en el ranking oficial.'
                      : 'Ingresa con tu usuario y contraseña registrados.'}
                  </p>

                  <form onSubmit={handleSubmitAuth} className="space-y-2.5">
                    <div>
                      <label className="text-[10px] font-black uppercase text-stone-700 block mb-0.5">
                        Nombre de Usuario / Alias:
                      </label>
                      <input
                        type="text"
                        value={formUsername}
                        onChange={(e) => setFormUsername(e.target.value)}
                        placeholder="Ej. Blackcat"
                        className="w-full border-2 border-black p-2 font-bold text-xs bg-white focus:outline-none focus:bg-yellow-50"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase text-stone-700 block mb-0.5">
                        Contraseña:
                      </label>
                      <div className="relative">
                        <input
                          type="password"
                          value={formPassword}
                          onChange={(e) => setFormPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full border-2 border-black p-2 font-bold text-xs bg-white focus:outline-none focus:bg-yellow-50"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full neo-btn-green py-2.5 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 mt-2"
                    >
                      {authMode === 'registro' ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
                      <span>{isSubmitting ? 'Guardando...' : authMode === 'registro' ? 'Crear Cuenta y Guardar' : 'Iniciar Sesión'}</span>
                    </button>
                  </form>
                </div>
              ) : (
                /* Si ya está registrado */
                <div className="border-2 border-black bg-green-50 p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-black text-green-950 uppercase">
                    <Check className="w-4 h-4 text-green-700" />
                    <span>Tu cuenta está activa</span>
                  </div>
                  <p className="text-xs text-stone-700 font-medium">
                    Tus resoluciones, puntos XP y medallas están guardadas.
                  </p>
                  <div className="pt-2 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={handleSyncNow}
                      disabled={isSubmitting}
                      className="neo-btn bg-white hover:bg-stone-100 text-xs py-1 px-3 text-black font-bold"
                    >
                      {isSubmitting ? 'Guardando...' : 'Sincronizar ahora'}
                    </button>
                    <button
                      onClick={logoutToGuest}
                      className="text-xs text-red-600 hover:underline font-bold"
                    >
                      Cerrar sesión
                    </button>
                  </div>
                </div>
              )}

              {statusMessage && (
                <div
                  className={`border-2 border-black p-2.5 text-xs font-bold flex items-center gap-2 ${
                    statusMessage.type === 'success'
                      ? 'bg-green-100 text-green-950'
                      : statusMessage.type === 'error'
                      ? 'bg-red-100 text-red-950'
                      : 'bg-blue-100 text-blue-950'
                  }`}
                >
                  {statusMessage.type === 'success' ? (
                    <Check className="w-4 h-4 shrink-0 text-green-700" />
                  ) : (
                    <Lock className="w-4 h-4 shrink-0 text-red-600" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}
            </>
          ) : (
            /* Pestaña: Ranking */
            <div className="space-y-3">
              <div className="border-2 border-black p-2.5 bg-yellow-50 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-black">
                    {isLoadingRanking
                      ? 'Actualizando tabla de clasificación...'
                      : isSyncWithServer
                      ? 'Ranking global actualizado en tiempo real.'
                      : 'Ranking de la academia • Tu posición se actualiza según tu XP ganado.'}
                  </p>
                  <p className="text-[10px] text-stone-600 mt-0.5">
                    Tu usuario aparece destacado con la etiqueta <strong>⭐ TÚ</strong>.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pb-1 border-b border-black/15">
                <span className="text-xs font-black uppercase text-stone-500">Posición & Alumno</span>
                <span className="text-xs font-black uppercase text-stone-500">Puntaje XP</span>
              </div>

              {isLoadingRanking ? (
                <div className="py-8 text-center space-y-2 border-2 border-dashed border-stone-300 bg-stone-50">
                  <div className="w-6 h-6 border-3 border-black border-t-neo-yellow rounded-full animate-spin mx-auto" />
                  <p className="text-xs font-bold text-stone-600">Cargando clasificación oficial...</p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {displayLeaderboard.map((user, idx) => {
                  const isTop1 = idx === 0;
                  const isTop2 = idx === 1;
                  const isTop3 = idx === 2;
                  const isCurrent = !!user.isCurrentUser;

                  return (
                    <div
                      key={`${user.username}-${idx}`}
                      className={`flex items-center justify-between p-2.5 border-2 border-black transition-all ${
                        isCurrent
                          ? 'bg-neo-yellow ring-2 ring-black font-black shadow-neo-sm'
                          : isTop1
                          ? 'bg-amber-100 font-black'
                          : isTop2
                          ? 'bg-stone-200 font-bold'
                          : isTop3
                          ? 'bg-orange-50 font-bold'
                          : 'bg-white hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-6 h-6 border border-black flex items-center justify-center text-xs font-black ${
                            isCurrent
                              ? 'bg-black text-neo-yellow'
                              : isTop1
                              ? 'bg-amber-500 text-black'
                              : isTop2
                              ? 'bg-stone-400 text-white'
                              : isTop3
                              ? 'bg-amber-700 text-white'
                              : 'bg-stone-100 text-stone-800'
                          }`}
                        >
                          {idx + 1}
                        </span>

                        <div>
                          <div className="flex items-center gap-1.5">
                            <p className="text-xs font-black text-black">
                              {user.username}
                            </p>
                            {isCurrent && (
                              <span className="bg-black text-white text-[9px] font-black uppercase px-1.5 py-0.2 tracking-wider">
                                ⭐ TÚ
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-[10px] text-stone-600 font-semibold">
                            <span className="flex items-center gap-0.5">
                              <Flame className="w-2.5 h-2.5 text-orange-600 fill-orange-500" />
                              {user.streak_days}d
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-0.5">
                              <Trophy className="w-2.5 h-2.5 text-blue-600" />
                              {user.badges_count} medallas
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className="font-mono text-xs font-black bg-black text-white px-2 py-0.5">
                        {user.xp} XP
                      </span>
                    </div>
                  );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Pie del Modal */}
        <div className="bg-stone-100 border-t-2 border-black p-3 text-right">
          <button
            onClick={onClose}
            className="neo-btn bg-black text-white hover:bg-stone-800 text-xs px-4 py-1.5 font-black uppercase"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
