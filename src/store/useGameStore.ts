import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameState, Badge } from '../types/game';
import { ALL_BADGES } from '../data/badges';
import { LESSON_MODULES } from '../data/modules';

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      username: 'Invitado',
      isGuest: true,
      apiToken: undefined,
      avatarSeed: 'ninja-' + Math.floor(Math.random() * 1000),

      xp: 0,
      streakDays: 1,
      lastActiveDate: new Date().toISOString().split('T')[0],
      completedChallenges: {},
      userQueries: {},
      unlockedBadges: [],

      currentModuleId: 'modulo-01',
      currentChallengeId: 'reto-01-01',

      activeMode: 'clasico',
      caseModes: {},
      modeCompletions: {},

      setActiveMode: (mode) => set({ activeMode: mode }),

      setCaseMode: (moduleId, mode) => set((state) => ({
        caseModes: {
          ...state.caseModes,
          [moduleId]: mode
        },
        activeMode: mode
      })),

      recordModeVictory: (challengeId, mode) => set((state) => {
        const currentList = state.modeCompletions[challengeId] || [];
        if (!currentList.includes(mode)) {
          return {
            modeCompletions: {
              ...state.modeCompletions,
              [challengeId]: [...currentList, mode]
            }
          };
        }
        return state;
      }),

      setUsername: (name) => set({ username: name }),

      setUserSession: (username, token, userData) => set((state) => ({
        username,
        apiToken: token,
        isGuest: false,
        xp: userData?.xp !== undefined ? userData.xp : state.xp,
        streakDays: userData?.streakDays !== undefined ? userData.streakDays : state.streakDays,
        unlockedBadges: userData?.unlockedBadges !== undefined ? userData.unlockedBadges : state.unlockedBadges,
        completedChallenges: userData?.completedChallenges !== undefined ? userData.completedChallenges : state.completedChallenges,
        userQueries: userData?.userQueries !== undefined ? userData.userQueries : state.userQueries,
        caseModes: userData?.caseModes !== undefined ? userData.caseModes : state.caseModes,
        modeCompletions: userData?.modeCompletions !== undefined ? userData.modeCompletions : state.modeCompletions
      })),

      logoutToGuest: () => set({
        username: 'Invitado',
        apiToken: undefined,
        isGuest: true,
        xp: 0,
        streakDays: 1,
        lastActiveDate: new Date().toISOString().split('T')[0],
        completedChallenges: {},
        userQueries: {},
        unlockedBadges: [],
        currentModuleId: 'modulo-01',
        currentChallengeId: 'reto-01-01',
        activeMode: 'clasico',
        caseModes: {},
        modeCompletions: {}
      }),

      setCurrentChallenge: (moduleId, challengeId) => set({
        currentModuleId: moduleId,
        currentChallengeId: challengeId
      }),

      saveUserQuery: (challengeId, query) => set((state) => ({
        userQueries: { ...state.userQueries, [challengeId]: query }
      })),

      completeChallenge: (challengeId, baseRewardXp, usedHints, usedSolution = false) => {
        const state = get();
        const alreadyDone = !!state.completedChallenges[challengeId];

        // CRÍTICO: Si el reto ya fue completado previamente, CERO XP adicional
        if (alreadyDone) {
          return {
            earnedXp: 0,
            newBadges: []
          };
        }

        // Si usó la solución oficial revelada: penalización severa (solo 30% de XP base)
        let totalAwarded = 0;
        if (usedSolution) {
          totalAwarded = Math.max(10, Math.round(baseRewardXp * 0.3));
        } else {
          // Multiplicadores según el modo de juego
          let multiplier = 1;
          if (state.activeMode === 'contrarreloj') {
            multiplier = 2.0; // 2x XP por resolver bajo presión de tiempo
          } else if (state.activeMode === 'solitario') {
            multiplier = 1.5; // +50% XP por resolver a ciegas sin pistas
          } else if (state.activeMode === 'extremo') {
            multiplier = 2.5; // 2.5x XP por dominar casos de extrema latencia
          }

          // Bono si no usó pistas en modo clásico (+25 XP)
          const bonusXp = (!usedHints && state.activeMode === 'clasico') ? 25 : 0;
          totalAwarded = Math.round(baseRewardXp * multiplier) + bonusXp;
        }

        const newCompleted = {
          ...state.completedChallenges,
          [challengeId]: {
            completedAt: new Date().toISOString(),
            usedHints: state.activeMode === 'solitario' ? false : usedHints,
            usedSolution,
            attempts: (state.completedChallenges[challengeId]?.attempts || 0) + 1
          }
        };

        // Registrar victoria en el modo activo
        const currentModeWins = state.modeCompletions[challengeId] || [];
        const updatedModeCompletions = {
          ...state.modeCompletions,
          [challengeId]: currentModeWins.includes(state.activeMode)
            ? currentModeWins
            : [...currentModeWins, state.activeMode]
        };

        const newBadges: Badge[] = [];
        const currentBadges = new Set(state.unlockedBadges);

        const awardBadge = (badgeId: string) => {
          if (!currentBadges.has(badgeId)) {
            currentBadges.add(badgeId);
            const b = ALL_BADGES.find(x => x.id === badgeId);
            if (b) newBadges.push(b);
          }
        };

        // 1. Evaluar medallas automáticas básicas y por habilidad técnica
        awardBadge('first_select');

        if (challengeId === 'reto-01-03' || challengeId === 'reto-01-04') {
          awardBadge('filter_master');
        }
        if (challengeId === 'reto-01-05') {
          awardBadge('sorter');
        }
        if (challengeId === 'reto-02-04') {
          awardBadge('group_guru');
        }
        if (challengeId === 'reto-03-01') {
          awardBadge('join_bridge');
        }
        if (challengeId === 'reto-03-02') {
          awardBadge('left_join_detective');
        }
        if (challengeId === 'reto-04-01' || challengeId === 'reto-04-02') {
          awardBadge('data_modifier');
        }

        if (!usedHints && !usedSolution && state.activeMode !== 'solitario') {
          awardBadge('no_hints');
        }

        // 2. Medallas por Modo Contrarreloj
        if (state.activeMode === 'contrarreloj') {
          awardBadge('speed_demon');

          const speedrunCount = Object.values(updatedModeCompletions).filter(modes => modes.includes('contrarreloj')).length;
          if (speedrunCount >= 3) {
            awardBadge('speed_master');
          }
        }

        // 3. Medallas por Modo Solitario
        if (state.activeMode === 'solitario') {
          awardBadge('solitary_wolf');

          const solitaryCount = Object.values(updatedModeCompletions).filter(modes => modes.includes('solitario')).length;
          if (solitaryCount >= 5) {
            awardBadge('solitary_ace');
          }
        }

        // 4. Medallas por Modo Extremo
        if (state.activeMode === 'extremo') {
          awardBadge('extreme_survivor');
        }

        // 5. Medallas por cada Caso Real completado (Casos #01 a #12)
        const isModuleDone = (modId: string) => {
          const mod = LESSON_MODULES.find(m => m.id === modId);
          return !!mod && mod.challenges.every(c => !!newCompleted[c.id]);
        };

        if (isModuleDone('modulo-01')) awardBadge('case_closed_1');
        if (isModuleDone('modulo-02')) awardBadge('case_closed_2');
        if (isModuleDone('modulo-03')) awardBadge('case_closed_3');
        if (isModuleDone('modulo-04')) awardBadge('dml_master');
        if (isModuleDone('modulo-05')) awardBadge('ddl_architect');
        if (isModuleDone('modulo-06')) awardBadge('cte_architect');
        if (isModuleDone('modulo-07')) awardBadge('window_vision');
        if (isModuleDone('modulo-08')) awardBadge('index_surgeon');
        if (isModuleDone('modulo-09')) awardBadge('text_date_specialist');
        if (isModuleDone('modulo-10')) awardBadge('views_union_master');
        if (isModuleDone('modulo-11')) awardBadge('db_blueprint_master');
        if (isModuleDone('modulo-12')) awardBadge('acid_guardian');

        // Medalla por completar el 100% del currículo
        const allDone = LESSON_MODULES.every(m => m.challenges.every(c => !!newCompleted[c.id]));
        if (allDone) {
          awardBadge('full_curriculum_master');
        }

        // 6. Rango Supremo Nivel 8 (XP >= 4200)
        const finalXp = state.xp + totalAwarded;
        if (finalXp >= 4200) {
          awardBadge('grand_dba_legend');
        }

        set({
          xp: finalXp,
          completedChallenges: newCompleted,
          modeCompletions: updatedModeCompletions,
          unlockedBadges: Array.from(currentBadges)
        });

        return {
          earnedXp: totalAwarded,
          newBadges
        };
      },

      unlockBadge: (badgeId) => {
        const state = get();
        if (!state.unlockedBadges.includes(badgeId)) {
          set({ unlockedBadges: [...state.unlockedBadges, badgeId] });
        }
      },

      checkStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        const state = get();
        if (state.lastActiveDate === today) return;

        const last = new Date(state.lastActiveDate);
        const curr = new Date(today);
        const diffDays = Math.round((curr.getTime() - last.getTime()) / (1000 * 3600 * 24));

        if (diffDays === 1) {
          const newStreak = state.streakDays + 1;
          const badges = new Set(state.unlockedBadges);
          if (newStreak >= 3) badges.add('streak_3');
          set({
            streakDays: newStreak,
            lastActiveDate: today,
            unlockedBadges: Array.from(badges)
          });
        } else if (diffDays > 1) {
          set({
            streakDays: 1,
            lastActiveDate: today
          });
        }
      },

      resetProgress: () => set({
        xp: 0,
        streakDays: 1,
        lastActiveDate: new Date().toISOString().split('T')[0],
        completedChallenges: {},
        userQueries: {},
        unlockedBadges: [],
        currentModuleId: 'modulo-01',
        currentChallengeId: 'reto-01-01',
        activeMode: 'clasico',
        caseModes: {},
        modeCompletions: {}
      })
    }),
    {
      name: 'sqlab-game-storage',
      partialize: (state) => ({
        username: state.username,
        isGuest: state.isGuest,
        apiToken: state.apiToken,
        avatarSeed: state.avatarSeed,
        xp: state.xp,
        streakDays: state.streakDays,
        lastActiveDate: state.lastActiveDate,
        completedChallenges: state.completedChallenges,
        userQueries: state.userQueries,
        unlockedBadges: state.unlockedBadges,
        currentModuleId: state.currentModuleId,
        currentChallengeId: state.currentChallengeId,
        activeMode: state.activeMode,
        caseModes: state.caseModes,
        modeCompletions: state.modeCompletions
      })
    }
  )
);
