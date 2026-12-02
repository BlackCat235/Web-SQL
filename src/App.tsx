import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { ZeigarnikBanner } from './components/ZeigarnikBanner';
import { ChallengeSidebar } from './components/ChallengeSidebar';
import { SqlEditor } from './components/SqlEditor';
import { ResultTable } from './components/ResultTable';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPage';

import { SchemaViewerModal } from './components/SchemaViewerModal';
import { BadgeCollectionModal } from './components/BadgeCollectionModal';
import { AuthModal } from './components/AuthModal';
import { CaseCompletedModal } from './components/CaseCompletedModal';
import { SmartHelpModal } from './components/SmartHelpModal';
import { ModeSelectorBar } from './components/ModeSelectorBar';
import { SqlIntroModal } from './components/SqlIntroModal';
import { SolutionRevealModal } from './components/SolutionRevealModal';
import { CaseModeModal } from './components/CaseModeModal';
import { ResetProgressModal } from './components/ResetProgressModal';
import { FinalExamModal } from './components/FinalExamModal';
import { AuthorNoteModal } from './components/AuthorNoteModal';
import { XpToastNotification, type XpToastData } from './components/XpToastNotification';

import { LESSON_MODULES } from './data/modules';
import { sqlEngine } from './engine/sqlEngine';
import { useGameStore } from './store/useGameStore';
import { syncUserProgressToServer } from './services/api';
import type { QueryResult, TableSchemaInfo, ValidationResult } from './types/sql';
import { BookOpen, Code, Table } from 'lucide-react';

export const App: React.FC = () => {
  const {
    currentModuleId,
    currentChallengeId,
    setCurrentChallenge,
    saveUserQuery,
    completeChallenge,
    checkStreak,
    activeMode,
    setActiveMode,
    caseModes,
    setCaseMode,
    unlockBadge,
    completedChallenges,
    isGuest
  } = useGameStore();

  const allChallengesCompleted = LESSON_MODULES.every(m =>
    m.challenges.every(c => !!completedChallenges[c.id])
  );
  const canAccessDiploma = !isGuest && allChallengesCompleted;

  // Control de Vistas persistente (F5 no te devuelve a inicio si estabas en campus)
  const [currentView, setCurrentView] = useState<'inicio' | 'campus' | 'politicas' | 'terminos'>(() => {
    try {
      const saved = localStorage.getItem('sqlab_active_view');
      if (saved === 'campus' || saved === 'inicio' || saved === 'politicas' || saved === 'terminos') {
        return saved;
      }
    } catch {}
    return 'inicio';
  });

  // Módulo y Reto actuales
  const currentModule = LESSON_MODULES.find(m => m.id === currentModuleId) || LESSON_MODULES[0];
  const currentChallenge = currentModule.challenges.find(c => c.id === currentChallengeId) || currentModule.challenges[0];
  const currentModIndex = LESSON_MODULES.findIndex(m => m.id === currentModule.id);
  const nextModule = currentModIndex < LESSON_MODULES.length - 1 ? LESSON_MODULES[currentModIndex + 1] : null;

  // Estado del editor y ejecución
  const [editorCode, setEditorCode] = useState<string>('');
  const [queryResult, setQueryResult] = useState<QueryResult | null>(null);
  const [queryError, setQueryError] = useState<string | null>(null);
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [tables, setTables] = useState<TableSchemaInfo[]>([]);
  const [usedHintsInCurrentChallenge, setUsedHintsInCurrentChallenge] = useState<boolean>(false);

  // Pestañas móviles en campus: 'case' | 'editor' | 'results'
  const [mobileTab, setMobileTab] = useState<'case' | 'editor' | 'results'>('editor');

  // Modales
  const [isSchemaModalOpen, setIsSchemaModalOpen] = useState<boolean>(false);
  const [isBadgesModalOpen, setIsBadgesModalOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isCaseCompletedModalOpen, setIsCaseCompletedModalOpen] = useState<boolean>(false);
  const [isSmartHelpModalOpen, setIsSmartHelpModalOpen] = useState<boolean>(false);
  const [isIntroModalOpen, setIsIntroModalOpen] = useState<boolean>(false);
  const [isSolutionModalOpen, setIsSolutionModalOpen] = useState<boolean>(false);
  const [isCaseModeModalOpen, setIsCaseModeModalOpen] = useState<boolean>(false);
  const [isResetProgressModalOpen, setIsResetProgressModalOpen] = useState<boolean>(false);
  const [isFinalExamModalOpen, setIsFinalExamModalOpen] = useState<boolean>(false);
  const [isAuthorNoteOpen, setIsAuthorNoteOpen] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [usedSolutionInCurrentChallenge, setUsedSolutionInCurrentChallenge] = useState<boolean>(false);
  const [toasts, setToasts] = useState<XpToastData[]>([]);

  // Bloquear y ocultar el scroll de la vista de fondo cuando cualquier modal está abierto (sin salto horizontal)
  const isAnyModalOpen =
    isSchemaModalOpen ||
    isBadgesModalOpen ||
    isAuthModalOpen ||
    isCaseCompletedModalOpen ||
    isSmartHelpModalOpen ||
    isIntroModalOpen ||
    isSolutionModalOpen ||
    isCaseModeModalOpen ||
    isResetProgressModalOpen ||
    isFinalExamModalOpen ||
    isAuthorNoteOpen;

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (isAnyModalOpen) {
      const scrollbarWidth = window.innerWidth - html.clientWidth;
      html.classList.add('modal-open');
      if (scrollbarWidth > 0) {
        body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      html.classList.remove('modal-open');
      body.style.paddingRight = '';
    }

    return () => {
      html.classList.remove('modal-open');
      body.style.paddingRight = '';
    };
  }, [isAnyModalOpen]);

  const addToast = (type: XpToastData['type'], message: string, amountText?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message, amountText }]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Contador de intentos fallidos en el reto actual y revelación forzada de sintaxis
  const [failedAttempts, setFailedAttempts] = useState<number>(0);
  const [forceRevealSyntax, setForceRevealSyntax] = useState<boolean>(false);

  // Inicializar el esquema cuando cambia el módulo
  const setupModuleSchema = useCallback(async (schemaSql: string) => {
    try {
      await sqlEngine.loadSchema(schemaSql);
      const schemaTables = await sqlEngine.getSchema();
      setTables(schemaTables);
    } catch (err: any) {
      console.error('Error cargando esquema de la lección:', err);
    }
  }, []);

  // Verificar racha diaria al iniciar la app
  useEffect(() => {
    checkStreak();
  }, [checkStreak]);

  // Cargar esquema y código del reto
  useEffect(() => {
    setupModuleSchema(currentModule.schemaSql);
  }, [currentModule.id, currentModule.schemaSql, setupModuleSchema]);

  // Sincronizar el modo de juego guardado para este caso
  useEffect(() => {
    const savedMode = caseModes[currentModule.id];
    if (savedMode) {
      setActiveMode(savedMode);
    }
  }, [currentModule.id, caseModes, setActiveMode]);

  useEffect(() => {
    const saved = useGameStore.getState().userQueries[currentChallenge.id];
    setEditorCode(saved !== undefined ? saved : currentChallenge.initialQuery || '');
    setQueryResult(null);
    setQueryError(null);
    setValidation(null);
    setUsedHintsInCurrentChallenge(false);
    setUsedSolutionInCurrentChallenge(false);
    setFailedAttempts(0);
    setForceRevealSyntax(false);
    setIsSmartHelpModalOpen(false);
  }, [currentChallenge.id, currentChallenge.initialQuery]);

  // Scroll al tope al cambiar de vista y persistencia en localStorage
  const handleNavigate = (view: 'inicio' | 'campus' | 'politicas' | 'terminos') => {
    setCurrentView(view);
    try {
      localStorage.setItem('sqlab_active_view', view);
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Ejecución de la consulta
  const handleExecuteQuery = async () => {
    if (!editorCode.trim()) return;

    setIsLoading(true);
    setQueryError(null);
    setValidation(null);

    // Guardar query escrita
    saveUserQuery(currentChallenge.id, editorCode);

    try {
      // 0. Reiniciar la BD al esquema limpio del módulo para permitir reintentos limpios en retos DDL/DML
      await sqlEngine.resetDatabase();

      // 1. Ejecutar query del usuario en SQLite WASM
      const userRes = await sqlEngine.runQuery(editorCode);
      setQueryResult(userRes);

      // Refrescar el visor de Esquema BD para reflejar cambios DDL/DML recién ejecutados
      const updatedTables = await sqlEngine.getSchema();
      setTables(updatedTables);

      // 2. Ejecutar query canónica en entorno aislado limpio para comparar sin conflictos
      const canonicalRes = await sqlEngine.runCanonicalQuery(currentChallenge.canonicalQuery);

      // 3. Validar resultados con el Diff Engine
      const valResult = sqlEngine.validate(userRes, canonicalRes, editorCode, {
        requiredKeywords: currentChallenge.requiredKeywords,
        strictOrder: currentChallenge.strictOrder
      });

      setValidation(valResult);

      if (valResult.success) {
        setFailedAttempts(0);

        const isAlreadyDone = !!completedChallenges[currentChallenge.id];

        if (!isAlreadyDone) {
          // Registrar progreso y XP en Zustand (Cálculo protegido contra duplicación)
          const { earnedXp, newBadges } = completeChallenge(
            currentChallenge.id,
            currentChallenge.xpReward,
            usedHintsInCurrentChallenge,
            usedSolutionInCurrentChallenge
          );

          // Disparar confeti SOLO si es la primera vez que se resuelve
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });

          // Si es modo extremo y la latencia fue <= 10ms, otorgar medalla
          if (activeMode === 'extremo' && userRes.executionTimeMs <= 10) {
            unlockBadge('extreme_optimizer');
          }

          // Sincronizar automáticamente el nuevo progreso con el servidor si es usuario registrado
          const latest = useGameStore.getState();
          if (!latest.isGuest && latest.username && latest.username !== 'Invitado') {
            void syncUserProgressToServer({
              username: latest.username,
              xp: latest.xp,
              streakDays: latest.streakDays,
              badgesCount: latest.unlockedBadges.length,
              progress: {
                unlockedBadges: latest.unlockedBadges,
                completedChallenges: latest.completedChallenges,
                userQueries: latest.userQueries,
                caseModes: latest.caseModes,
                modeCompletions: latest.modeCompletions
              }
            });
          }

          addToast('earned', '¡Misión cumplida! Has resuelto la pista.', `+${earnedXp} XP`);
          if (newBadges.length > 0) {
            const badgeNames = newBadges.map(b => `${b.icon} ${b.name}`).join(', ');
            addToast('earned', `¡Nueva medalla desbloqueada: ${badgeNames}!`, '🏅 MEDALLA');
          }
        } else {
          // Si ya estaba resuelto, informar sin inflar XP ni confeti repetido
          addToast('already_done', 'Pista verificada correctamente. Reto ya completado previamente.', '+0 XP');
        }

        // Si es la última pista del caso, abrir modal de caso completado tras breve pausa
        const isLastChallengeOfModule = currentChallenge.id === currentModule.challenges[currentModule.challenges.length - 1].id;
        if (isLastChallengeOfModule) {
          setTimeout(() => {
            setIsCaseCompletedModalOpen(true);
          }, 700);
        }
      } else {
        // Incrementar intentos fallidos y ofrecer ayuda al 2do intento si no está en modo solitario
        const nextFailures = failedAttempts + 1;
        setFailedAttempts(nextFailures);
        if ((nextFailures === 2 || nextFailures === 4) && activeMode !== 'solitario') {
          setTimeout(() => {
            setIsSmartHelpModalOpen(true);
          }, 500);
        }
      }

      // En móvil, si ejecutó la consulta, cambiar automáticamente a la pestaña de resultados para verla
      if (window.innerWidth < 1024) {
        setMobileTab('results');
      }
    } catch (err: any) {
      setQueryError(err.message || 'Error al ejecutar la consulta.');
      const nextFailures = failedAttempts + 1;
      setFailedAttempts(nextFailures);
      if ((nextFailures === 2 || nextFailures === 4) && activeMode !== 'solitario') {
        setTimeout(() => {
          setIsSmartHelpModalOpen(true);
        }, 500);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Restablecer código
  const handleReset = async () => {
    await sqlEngine.resetDatabase();
    const schemaTables = await sqlEngine.getSchema();
    setTables(schemaTables);
    const initQuery = currentChallenge.initialQuery || '';
    setEditorCode(initQuery);
    saveUserQuery(currentChallenge.id, initQuery);
    setQueryResult(null);
    setQueryError(null);
    setValidation(null);
  };

  // Pasar a la siguiente pista / reto
  const handleNextChallenge = () => {
    const currentIndex = currentModule.challenges.findIndex(c => c.id === currentChallenge.id);
    if (currentIndex < currentModule.challenges.length - 1) {
      const nextC = currentModule.challenges[currentIndex + 1];
      setCurrentChallenge(currentModule.id, nextC.id);
      setMobileTab('editor');
    } else {
      // Es la última pista: abrir el modal de caso resuelto
      setIsCaseCompletedModalOpen(true);
    }
  };

  const hasNextChallenge = () => {
    const currentIndex = currentModule.challenges.findIndex(c => c.id === currentChallenge.id);
    return currentIndex < currentModule.challenges.length - 1;
  };

  return (
    <div className="min-h-screen bg-neo-bg text-stone-900 flex flex-col font-sans">
      {/* 1. Cabecera Principal con Navegación Global */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenBadges={() => setIsBadgesModalOpen(true)}
        onOpenSchema={() => setIsSchemaModalOpen(true)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenIntro={() => setIsIntroModalOpen(true)}
        onOpenResetProgress={() => setIsResetProgressModalOpen(true)}
        onOpenFinalExam={canAccessDiploma ? () => setIsFinalExamModalOpen(true) : undefined}
      />

      {/* VISTA 1: LANDING PAGE PÚBLICA */}
      {currentView === 'inicio' && (
        <LandingPage
          onStartLearning={() => handleNavigate('campus')}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onOpenBadges={() => setIsBadgesModalOpen(true)}
          onOpenIntro={() => setIsIntroModalOpen(true)}
          onOpenFinalExam={canAccessDiploma ? () => setIsFinalExamModalOpen(true) : undefined}
        />
      )}

      {/* VISTA 2: CAMPUS INTERACTIVO DE APRENDIZAJE (IDE) */}
      {currentView === 'campus' && (
        <>
          {/* Banner de Efecto Zeigarnik (Caso Activo) */}
          <ZeigarnikBanner
            currentModule={currentModule}
            onSelectChallenge={(challengeId) => {
              setCurrentChallenge(currentModule.id, challengeId);
              setMobileTab('editor');
            }}
            onOpenNextCase={() => setIsCaseCompletedModalOpen(true)}
            onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            isSidebarCollapsed={isSidebarCollapsed}
          />

          {/* Pestañas de Navegación Rápida para Móviles en el Campus */}
          <div className="lg:hidden border-b-2 border-black bg-stone-100 flex">
            <button
              onClick={() => setMobileTab('case')}
              className={`flex-1 py-2.5 text-xs font-black uppercase flex items-center justify-center gap-1.5 border-r border-black transition-colors ${
                mobileTab === 'case' ? 'bg-neo-yellow text-black' : 'text-stone-700'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>El Caso</span>
            </button>
            <button
              onClick={() => setMobileTab('editor')}
              className={`flex-1 py-2.5 text-xs font-black uppercase flex items-center justify-center gap-1.5 border-r border-black transition-colors ${
                mobileTab === 'editor' ? 'bg-neo-yellow text-black' : 'text-stone-700'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>Editor</span>
            </button>
            <button
              onClick={() => setMobileTab('results')}
              className={`flex-1 py-2.5 text-xs font-black uppercase flex items-center justify-center gap-1.5 transition-colors ${
                mobileTab === 'results' ? 'bg-neo-yellow text-black' : 'text-stone-700'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Resultados</span>
              {validation?.success && <span className="w-2 h-2 rounded-full bg-green-600 inline-block" />}
            </button>
          </div>

          {/* Área de Trabajo Principal del Campus */}
          <main className="flex-1 max-w-7xl w-full min-w-0 mx-auto p-3 sm:p-4 flex flex-col gap-3">
            {/* Selector de Modo de Juego y Temporizador (v2.0) */}
            <ModeSelectorBar
              challengeId={currentChallenge.id}
              moduleId={currentModule.id}
              timeLimitSeconds={currentChallenge.timeLimitSeconds || 60}
              isCompleted={!!completedChallenges[currentChallenge.id]}
              onRequireAuth={() => setIsAuthModalOpen(true)}
              onOpenCaseModeModal={() => setIsCaseModeModalOpen(true)}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-w-0">
              {/* Columna Izquierda: Teoría, Misión y Pistas */}
              <section
                className={`h-full min-h-[420px] min-w-0 ${
                  isSidebarCollapsed
                    ? mobileTab === 'case'
                      ? 'block lg:hidden'
                      : 'hidden'
                    : mobileTab === 'case'
                    ? 'block lg:col-span-4'
                    : 'hidden lg:block lg:col-span-4'
                }`}
              >
                <ChallengeSidebar
                  module={currentModule}
                  challenge={currentChallenge}
                  allModules={LESSON_MODULES}
                  onSelectModule={(modId) => {
                    const m = LESSON_MODULES.find(x => x.id === modId);
                    if (m) setCurrentChallenge(m.id, m.challenges[0].id);
                  }}
                  onHintRevealed={() => {
                    if (!usedHintsInCurrentChallenge) {
                      setUsedHintsInCurrentChallenge(true);
                      addToast('hint_penalty', 'Pista consultada: Bono por resolver sin pistas perdido', '-25 XP Bono');
                    }
                  }}
                  onRequireAuth={() => setIsAuthModalOpen(true)}
                  forceRevealSyntax={forceRevealSyntax}
                  onOpenSolutionModal={() => setIsSolutionModalOpen(true)}
                />
              </section>

              {/* Columna Derecha: Editor y Tabla de Resultados */}
              <section
                className={`flex flex-col gap-4 min-w-0 ${
                  isSidebarCollapsed ? 'lg:col-span-12' : 'lg:col-span-8'
                } ${
                  mobileTab !== 'case' ? 'flex' : 'hidden lg:flex'
                }`}
              >
                {/* Editor SQL */}
                <div
                  className={`min-h-[260px] sm:min-h-[300px] min-w-0 flex-1 ${
                    mobileTab === 'editor' ? 'block' : 'hidden lg:block'
                  }`}
                >
                  <SqlEditor
                    code={editorCode}
                    onChange={(val) => setEditorCode(val)}
                    onExecute={handleExecuteQuery}
                    onReset={handleReset}
                    onClear={() => {
                      setEditorCode('');
                      saveUserQuery(currentChallenge.id, '');
                    }}
                    isLoading={isLoading}
                  />
                </div>

                {/* Tabla de Resultados */}
                <div
                  className={`min-h-[240px] sm:min-h-[280px] min-w-0 flex-1 ${
                    mobileTab === 'results' ? 'block' : 'hidden lg:block'
                  }`}
                >
                  <ResultTable
                    result={queryResult}
                    error={queryError}
                    validation={validation}
                    onNextChallenge={handleNextChallenge}
                    hasNextChallenge={hasNextChallenge()}
                  />
                </div>
              </section>
            </div>
          </main>
        </>
      )}

      {/* VISTA 3: POLÍTICAS DE PRIVACIDAD O TÉRMINOS */}
      {(currentView === 'politicas' || currentView === 'terminos') && (
        <LegalPage
          type={currentView}
          onBack={() => handleNavigate('inicio')}
        />
      )}

      {/* 4. FOOTER INSTITUCIONAL COMPLETO */}
      <Footer
        onNavigate={handleNavigate}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onHeartTrigger={() => setIsAuthorNoteOpen(true)}
      />

      {/* Modales Interactivos */}
      <SchemaViewerModal
        isOpen={isSchemaModalOpen}
        onClose={() => setIsSchemaModalOpen(false)}
        tables={tables}
      />

      <BadgeCollectionModal
        isOpen={isBadgesModalOpen}
        onClose={() => setIsBadgesModalOpen(false)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <CaseCompletedModal
        isOpen={isCaseCompletedModalOpen}
        onClose={() => setIsCaseCompletedModalOpen(false)}
        currentModule={currentModule}
        nextModule={nextModule}
        onProceedToNextModule={(nextModId) => {
          const nextMod = LESSON_MODULES.find(m => m.id === nextModId);
          if (nextMod) {
            setCurrentChallenge(nextMod.id, nextMod.challenges[0].id);
            setMobileTab('editor');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onRequireAuth={() => setIsAuthModalOpen(true)}
        onOpenFinalExam={() => setIsFinalExamModalOpen(true)}
      />

      <SmartHelpModal
        isOpen={isSmartHelpModalOpen}
        onClose={() => setIsSmartHelpModalOpen(false)}
        challenge={currentChallenge}
        onAcceptHelp={() => {
          setForceRevealSyntax(true);
          if (mobileTab !== 'case' && window.innerWidth < 1024) {
            setMobileTab('case');
          }
        }}
        onOpenSolution={() => setIsSolutionModalOpen(true)}
      />

      <SolutionRevealModal
        isOpen={isSolutionModalOpen}
        onClose={() => setIsSolutionModalOpen(false)}
        challenge={currentChallenge}
        onApplySolution={(canonical) => {
          setUsedSolutionInCurrentChallenge(true);
          setEditorCode(canonical);
          addToast('solution_penalty', 'Solución oficial cargada en el editor (-70% XP)', '-70% XP');
        }}
      />

      <SqlIntroModal
        isOpen={isIntroModalOpen}
        onClose={() => setIsIntroModalOpen(false)}
        onStartCampus={() => handleNavigate('campus')}
      />

      <CaseModeModal
        isOpen={isCaseModeModalOpen}
        onClose={() => setIsCaseModeModalOpen(false)}
        module={currentModule}
        onSelectMode={(mode) => {
          setCaseMode(currentModule.id, mode);
          addToast('earned', `Modo guardado para ${currentModule.caseName}`, `Modo: ${mode.toUpperCase()}`);
        }}
        onRequireAuth={() => setIsAuthModalOpen(true)}
      />

      <ResetProgressModal
        isOpen={isResetProgressModalOpen}
        onClose={() => setIsResetProgressModalOpen(false)}
        onSuccess={() => {
          addToast('earned', 'Cuenta reiniciada a 0 XP. ¡Empieza tu nueva carrera!', '0 XP');
        }}
      />

      <FinalExamModal
        isOpen={isFinalExamModalOpen}
        onClose={() => setIsFinalExamModalOpen(false)}
      />

      <AuthorNoteModal
        isOpen={isAuthorNoteOpen}
        onClose={() => setIsAuthorNoteOpen(false)}
      />

      {/* Sistema de Notificaciones Flotantes de Puntos y Penalizaciones */}
      <XpToastNotification toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default App;
