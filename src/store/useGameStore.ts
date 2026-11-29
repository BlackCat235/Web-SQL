import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameState, Badge } from '../types/game';
import { ALL_BADGES } from '../data/badges';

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

      setUsername: (name) => set({ username: name }),

      setUserSession: (username, token, userData) => set((state) => ({
        username,
        apiToken: token,
        isGuest: false,
        xp: userData?.xp !== undefined ? userData.xp : state.xp,
        streakDays: userData?.streakDays !== undefined ? userData.streakDays : state.streakDays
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
        currentChallengeId: 'reto-01-01'
      }),

      setCurrentChallenge: (moduleId, challengeId) => set({
        currentModuleId: moduleId,
        currentChallengeId: challengeId
      }),

      saveUserQuery: (challengeId, query) => set((state) => ({
        userQueries: { ...state.userQueries, [challengeId]: query }
      })),

      completeChallenge: (challengeId, baseRewardXp, usedHints) => {
        const state = get();
        const alreadyDone = !!state.completedChallenges[challengeId];

        // Bono si no usó pistas (+25 XP)
        const bonusXp = (!usedHints && !alreadyDone) ? 25 : 0;
        const totalAwarded = alreadyDone ? 10 : baseRewardXp + bonusXp;

        const newCompleted = {
          ...state.completedChallenges,
          [challengeId]: {
            completedAt: new Date().toISOString(),
            usedHints,
            attempts: (state.completedChallenges[challengeId]?.attempts || 0) + 1
          }
        };

        const newBadges: Badge[] = [];
        const currentBadges = new Set(state.unlockedBadges);

        // Evaluar medallas automáticas
        if (!currentBadges.has('first_select')) {
          currentBadges.add('first_select');
          const b = ALL_BADGES.find(x => x.id === 'first_select');
          if (b) newBadges.push(b);
        }

        if (!usedHints && !currentBadges.has('no_hints')) {
          currentBadges.add('no_hints');
          const b = ALL_BADGES.find(x => x.id === 'no_hints');
          if (b) newBadges.push(b);
        }

        set({
          xp: state.xp + totalAwarded,
          completedChallenges: newCompleted,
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
        completedChallenges: {},
        userQueries: {},
        unlockedBadges: [],
        currentModuleId: 'modulo-01',
        currentChallengeId: 'reto-01-01'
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
        currentChallengeId: state.currentChallengeId
      })
    }
  )
);
