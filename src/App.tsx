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

import { LESSON_MODULES } from './data/modules';
import { sqlEngine } from './engine/sqlEngine';
import { useGameStore } from './store/useGameStore';
import type { QueryResult, TableSchemaInfo, ValidationResult } from './types/sql';
import { BookOpen, Code, Table } from 'lucide-react';

export const App: React.FC = () => {
  const {
    currentModuleId,
    currentChallengeId,
    setCurrentChallenge,
    userQueries,
    saveUserQuery,
    completeChallenge,
    checkStreak
  } = useGameStore();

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

  useEffect(() => {
    const saved = userQueries[currentChallenge.id];
    setEditorCode(saved !== undefined ? saved : currentChallenge.initialQuery || '');
    setQueryResult(null);
    setQueryError(null);
    setValidation(null);
    setUsedHintsInCurrentChallenge(false);
    setFailedAttempts(0);
    setForceRevealSyntax(false);
    setIsSmartHelpModalOpen(false);
  }, [currentChallenge.id, currentChallenge.initialQuery, userQueries]);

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
      // 1. Ejecutar query del usuario en SQLite WASM
      const userRes = await sqlEngine.runQuery(editorCode);
      setQueryResult(userRes);

      // 2. Ejecutar query canónica para comparar
      const canonicalRes = await sqlEngine.runQuery(currentChallenge.canonicalQuery);

      // 3. Validar resultados con el Diff Engine
      const valResult = sqlEngine.validate(userRes, canonicalRes, editorCode, {
        requiredKeywords: currentChallenge.requiredKeywords,
        strictOrder: currentChallenge.strictOrder
      });

      setValidation(valResult);

      if (valResult.success) {
        setFailedAttempts(0);

        // Disparar confeti
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });

        // Registrar progreso y XP en Zustand
        completeChallenge(currentChallenge.id, currentChallenge.xpReward, usedHintsInCurrentChallenge);

        // Si es la última pista del caso, abrir modal de caso completado tras breve pausa
        const isLastChallengeOfModule = currentChallenge.id === currentModule.challenges[currentModule.challenges.length - 1].id;
        if (isLastChallengeOfModule) {
          setTimeout(() => {
            setIsCaseCompletedModalOpen(true);
          }, 700);
        }
      } else {
        // Incrementar intentos fallidos y ofrecer ayuda al 2do intento
        const nextFailures = failedAttempts + 1;
        setFailedAttempts(nextFailures);
        if (nextFailures === 2 || nextFailures === 4) {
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
      if (nextFailures === 2 || nextFailures === 4) {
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
    setEditorCode(currentChallenge.initialQuery || '');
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
      />

      {/* VISTA 1: LANDING PAGE PÚBLICA */}
      {currentView === 'inicio' && (
        <LandingPage
          onStartLearning={() => handleNavigate('campus')}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onOpenBadges={() => setIsBadgesModalOpen(true)}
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
          <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Columna Izquierda: Teoría, Misión y Pistas */}
            <section
              className={`lg:col-span-4 h-full min-h-[420px] ${
                mobileTab === 'case' ? 'block' : 'hidden lg:block'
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
                onHintRevealed={() => setUsedHintsInCurrentChallenge(true)}
                onRequireAuth={() => setIsAuthModalOpen(true)}
                forceRevealSyntax={forceRevealSyntax}
              />
            </section>

            {/* Columna Derecha: Editor y Tabla de Resultados */}
            <section
              className={`lg:col-span-8 flex flex-col gap-4 ${
                mobileTab !== 'case' ? 'flex' : 'hidden lg:flex'
              }`}
            >
              {/* Editor SQL */}
              <div
                className={`min-h-[260px] sm:min-h-[300px] flex-1 ${
                  mobileTab === 'editor' ? 'block' : 'hidden lg:block'
                }`}
              >
                <SqlEditor
                  code={editorCode}
                  onChange={(val) => setEditorCode(val)}
                  onExecute={handleExecuteQuery}
                  onReset={handleReset}
                  isLoading={isLoading}
                />
              </div>

              {/* Tabla de Resultados */}
              <div
                className={`min-h-[240px] sm:min-h-[280px] flex-1 ${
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
      />
    </div>
  );
};

export default App;
