import React, { useState } from 'react';
import { Play, Sparkles, Trophy, ArrowRight, CheckCircle2, Users, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import { LESSON_MODULES } from '../data/modules';
import { useGameStore } from '../store/useGameStore';

interface LandingPageProps {
  onStartLearning: () => void;
  onOpenAuth: () => void;
  onOpenBadges: () => void;
  onOpenIntro?: () => void;
  onOpenFinalExam?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartLearning,
  onOpenAuth,
  onOpenBadges,
  onOpenIntro,
  onOpenFinalExam
}) => {
  const { isGuest, username, xp, completedChallenges, streakDays } = useGameStore();
  const [activeDemoQueryIndex, setActiveDemoQueryIndex] = useState<number>(0);

  const DEMO_PREVIEWS = [
    {
      label: 'Inspeccionar Todo',
      sql: 'SELECT * FROM libros;',
      rowCount: 8,
      latency: '0.3 ms',
      previewRows: [
        ['1', 'Cien Años de Soledad', 'Novela', '$24.99', '15'],
        ['2', 'El Amor en los Tiempos del Cólera', 'Novela', '$19.50', '8'],
        ['3', 'La Casa de los Espíritus', 'Ficción', '$21.00', '12'],
        ['4', 'Ficciones', 'Cuentos', '$18.00', '0']
      ],
      headers: ['id', 'titulo', 'genero', 'precio', 'stock']
    },
    {
      label: 'Filtrar Sin Stock (WHERE)',
      sql: 'SELECT titulo, genero, stock FROM libros WHERE stock = 0;',
      rowCount: 2,
      latency: '0.2 ms',
      previewRows: [
        ['Ficciones', 'Cuentos', '0'],
        ['Historias de Cronopios y de Famas', 'Humor', '0']
      ],
      headers: ['titulo', 'genero', 'stock']
    },
    {
      label: 'Agrupar por Género (GROUP BY)',
      sql: 'SELECT genero, COUNT(*) as total FROM libros GROUP BY genero;',
      rowCount: 4,
      latency: '0.4 ms',
      previewRows: [
        ['Novela', '4'],
        ['Cuentos', '2'],
        ['Ficción', '1'],
        ['Humor', '1']
      ],
      headers: ['genero', 'total']
    }
  ];

  const currentPreview = DEMO_PREVIEWS[activeDemoQueryIndex];

  const allChallengesCompleted = LESSON_MODULES.every(m =>
    m.challenges.every(c => !!completedChallenges[c.id])
  );
  const canAccessDiploma = !isGuest && allChallengesCompleted;

  return (
    <div className="flex flex-col space-y-16 py-8 px-4 max-w-7xl mx-auto">
      {/* 1. HERO SECTION */}
      <section className="text-center space-y-6 pt-4 sm:pt-8">
        {!isGuest && (
          <div className="bg-neo-green/30 border-3 border-black p-3.5 max-w-xl mx-auto shadow-neo flex flex-col sm:flex-row items-center justify-between gap-3 text-left animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-7 h-7 text-green-800 shrink-0" />
              <div>
                <span className="text-[10px] font-black uppercase bg-black text-neo-green px-1.5 py-0.2">
                  Sesión Activa
                </span>
                <p className="text-sm font-black text-black">
                  ¡Hola de nuevo, Detective {username}!
                </p>
                <p className="text-[11px] text-stone-700 font-bold">
                  {Object.keys(completedChallenges).length} pistas cerradas • {xp} XP • {streakDays}d de racha
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
              {canAccessDiploma && onOpenFinalExam && (
                <button
                  onClick={onOpenFinalExam}
                  className="w-full sm:w-auto bg-purple-200 hover:bg-purple-300 text-purple-950 border-2 border-black text-xs font-black uppercase px-3 py-2 shrink-0 shadow-neo-sm flex items-center justify-center gap-1.5 animate-pulse transition-transform active:translate-y-0.5"
                  title="¡Has completado todos los casos! Rendir Examen Final y obtener Diploma Oficial"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-purple-900" />
                  <span>🎓 Diploma</span>
                </button>
              )}
              <button
                onClick={onStartLearning}
                className="w-full sm:w-auto neo-btn-green text-xs font-black uppercase px-4 py-2 shrink-0 shadow-neo-sm flex items-center justify-center gap-1.5"
              >
                <span>Ir al Campus</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            </div>
          </div>
        )}

        {/* Badge superior */}
        <div className="inline-flex items-center gap-2 bg-neo-yellow border-2 border-black px-3.5 py-1 shadow-neo-sm">
          <Sparkles className="w-4 h-4 text-black" />
          <span className="text-xs font-black uppercase tracking-wider text-black">
            100% En Español • Código Público en GitHub • Gratuito para Siempre
          </span>
        </div>

        {/* Título Principal */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-black tracking-tight max-w-5xl mx-auto leading-[1.08]">
          Domina <span className="bg-neo-cyan px-2 border-2 border-black shadow-neo-sm inline-block transform -rotate-1">SQL</span> desde Cero hasta Maestro Resolviendo Casos Reales
        </h1>

        {/* Subtítulo */}
        <p className="text-base sm:text-xl text-stone-700 max-w-3xl mx-auto font-medium leading-relaxed">
          Olvida los tutoriales teóricos aburridos. Conviértete en un <strong>Detective de Datos</strong>: investiga empresas en crisis, encuentra fraudes y calcula métricas financieras con un motor SQL interactivo que corre directo en tu navegador.
        </p>

        {/* Botones de Acción (CTAs) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onStartLearning}
            className="w-full sm:w-auto neo-btn-yellow text-sm sm:text-base py-3.5 px-6 font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px]"
          >
            <Play className="w-5 h-5 fill-black" />
            <span>Probar Caso Demo Gratis</span>
          </button>

          {onOpenIntro && (
            <button
              onClick={onOpenIntro}
              className="w-full sm:w-auto neo-btn bg-neo-cyan hover:bg-[#3bf4ff] text-sm sm:text-base py-3.5 px-6 font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-neo"
            >
              <BookOpen className="w-5 h-5 text-black" />
              <span>¿Qué es SQL? Guía de Inicio</span>
            </button>
          )}

          <button
            onClick={onOpenAuth}
            className="w-full sm:w-auto neo-btn bg-white hover:bg-stone-50 text-sm sm:text-base py-3.5 px-6 font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-neo"
          >
            <Users className="w-5 h-5 text-black" />
            <span>{isGuest ? 'Crear Cuenta' : 'Mi Cuenta'}</span>
          </button>
        </div>

        {/* Indicadores de confianza */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-4 text-xs font-bold text-stone-600">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-600" /> Cero instalación requerida
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-600" /> 100% en Español
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-green-600" /> Motor SQLite WebAssembly
          </span>
        </div>
      </section>

      {/* 2. DEMO PLAYGROUND INTERACTIVO EN TIEMPO REAL */}
      <section className="neo-box border-4 border-black bg-stone-900 p-3 sm:p-5 shadow-neo-lg overflow-hidden">
        <div className="flex flex-wrap items-center justify-between pb-3 border-b-2 border-stone-700 text-stone-300 text-xs font-mono gap-2">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500 border border-black inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-400 border border-black inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500 border border-black inline-block" />
            </div>
            <span className="font-bold text-white ml-2">SQLab ES — Mini Playground Interactivo en Vivo</span>
          </div>
          <span className="bg-neo-green text-black font-black text-[10px] px-2 py-0.5 uppercase border border-black">
            Prueba SQL sin Registro
          </span>
        </div>

        {/* Selector de Consultas Pre-cargadas */}
        <div className="pt-3 pb-2 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-black uppercase text-stone-400 font-mono">
            Selecciona una consulta demo:
          </span>
          {DEMO_PREVIEWS.map((demo, idx) => (
            <button
              key={idx}
              onClick={() => setActiveDemoQueryIndex(idx)}
              className={`px-2.5 py-1 text-xs font-mono font-bold border-2 transition-all active:translate-y-0.5 ${
                activeDemoQueryIndex === idx
                  ? 'bg-neo-yellow text-black border-black shadow-neo-sm font-black'
                  : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
              }`}
            >
              {demo.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
          {/* Editor Simulado */}
          <div className="md:col-span-6 bg-stone-950 border-2 border-black p-3.5 font-mono text-xs text-left text-stone-200 flex flex-col justify-between">
            <div>
              <p className="text-stone-500 mb-1 text-[11px]">-- Consulta SQL ejecutada en tiempo real:</p>
              <div className="p-2 bg-stone-900 border border-stone-800 text-neo-yellow font-bold text-xs sm:text-sm overflow-x-auto">
                <code className="break-words">{currentPreview.sql}</code>
              </div>
            </div>
            <div className="pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-800 mt-3 text-[11px]">
              <span className="text-neo-green font-bold flex items-center gap-1 font-mono">
                ✓ {currentPreview.rowCount} filas devueltas en {currentPreview.latency}
              </span>
              <button
                onClick={onStartLearning}
                className="neo-btn-green text-[11px] px-3 py-1 font-black uppercase shadow-neo-sm"
              >
                Abrir en Campus →
              </button>
            </div>
          </div>

          {/* Tabla de Resultados en Vivo */}
          <div className="md:col-span-6 bg-white border-2 border-black p-2 overflow-x-auto text-left">
            <div className="flex items-center justify-between pb-1.5 border-b border-black mb-1.5">
              <span className="text-[10px] font-black uppercase text-stone-700">
                Resultado de la consulta:
              </span>
              <span className="text-[10px] font-mono font-bold bg-neo-yellow px-1 border border-black">
                {currentPreview.rowCount} filas
              </span>
            </div>
            <table className="w-full text-left border-collapse text-[11px] font-mono">
              <thead>
                <tr className="bg-stone-100 border-b border-black">
                  {currentPreview.headers.map((h, i) => (
                    <th key={i} className="p-1.5 font-black text-black border-r border-stone-300 last:border-r-0 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentPreview.previewRows.map((row, rIdx) => (
                  <tr key={rIdx} className="border-b border-stone-200 hover:bg-yellow-50">
                    {row.map((val, cIdx) => (
                      <td key={cIdx} className="p-1.5 text-stone-800 border-r border-stone-200 last:border-r-0 whitespace-nowrap">
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2.5 GUÍA Y GUÍA DE INTRODUCCIÓN A SQL */}
      <section className="space-y-8 bg-white border-4 border-black p-6 sm:p-10 shadow-neo-lg">
        <div className="text-center space-y-3">
          <span className="text-xs font-black uppercase tracking-wider bg-neo-yellow border border-black px-3 py-1 shadow-neo-sm inline-block">
            Guía de Iniciación: El Universo de los Datos
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight">
            ¿Qué es SQL, por qué existe y dónde lo usarás?
          </h2>
          <p className="text-stone-700 max-w-3xl mx-auto text-sm sm:text-base font-medium">
            Antes de abrir tu primer caso de investigación, necesitas entender la herramienta más poderosa jamás creada para gestionar información.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Tarjeta 1 */}
          <div className="border-2 border-black p-4 bg-yellow-50 flex flex-col justify-between shadow-neo-sm">
            <div>
              <div className="w-8 h-8 bg-black text-neo-yellow font-black text-xs flex items-center justify-center mb-2">
                01
              </div>
              <h3 className="font-black text-base text-black mb-2 uppercase">¿Qué es SQL?</h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Significa <em>Structured Query Language</em>. Es el lenguaje estándar que usamos los humanos para consultar y ordenar bases de datos relacionales sin necesidad de programar bucles complejos.
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-black/10 text-[11px] font-bold text-amber-900">
              💬 Lenguaje Declarativo: Tú dices qué quieres, el motor calcula cómo.
            </div>
          </div>

          {/* Tarjeta 2 */}
          <div className="border-2 border-black p-4 bg-cyan-50 flex flex-col justify-between shadow-neo-sm">
            <div>
              <div className="w-8 h-8 bg-black text-neo-cyan font-black text-xs flex items-center justify-center mb-2">
                02
              </div>
              <h3 className="font-black text-base text-black mb-2 uppercase">¿Por qué sigue reinando?</h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Nació en IBM en 1974. Lleva 50 años como el estándar irremplazable. PostgreSQL, MySQL, SQLite, Snowflake y BigQuery comparten su sintaxis. Es una habilidad que nunca caduca.
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-black/10 text-[11px] font-bold text-cyan-900">
              🔒 Garantía ACID: Integridad y consistencia matemática asegurada.
            </div>
          </div>

          {/* Tarjeta 3 */}
          <div className="border-2 border-black p-4 bg-purple-50 flex flex-col justify-between shadow-neo-sm">
            <div>
              <div className="w-8 h-8 bg-black text-purple-300 font-black text-xs flex items-center justify-center mb-2">
                03
              </div>
              <h3 className="font-black text-base text-black mb-2 uppercase">¿Dónde se aplica?</h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                En <strong>Spotify</strong> para tus rankings musicales, en <strong>Uber</strong> para emparejarte con el chofer más cercano, en <strong>Bancos</strong> para prevenir fraudes y en <strong>Amazon</strong> para el stock.
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-black/10 text-[11px] font-bold text-purple-900">
              📱 En toda app móvil, web y pipeline de Inteligencia Artificial.
            </div>
          </div>

          {/* Tarjeta 4 */}
          <div className="border-2 border-black p-4 bg-green-50 flex flex-col justify-between shadow-neo-sm">
            <div>
              <div className="w-8 h-8 bg-black text-neo-green font-black text-xs flex items-center justify-center mb-2">
                04
              </div>
              <h3 className="font-black text-base text-black mb-2 uppercase">¿Qué aprenderás?</h3>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Desde lecturas y filtros (<code>SELECT</code>, <code>WHERE</code>), consolidación con <code>GROUP BY</code>, relaciones con <code>JOIN</code>, hasta transacciones <code>DML/DDL</code> y funciones analíticas <code>WINDOW</code>.
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-black/10 text-[11px] font-bold text-green-900">
              🕵️ 100% Práctico: Resolviendo 12 casos reales (DQL, DML, DDL, Vistas y Transacciones ACID).
            </div>
          </div>
        </div>

        {onOpenIntro && (
          <div className="text-center pt-2">
            <button
              onClick={onOpenIntro}
              className="neo-btn bg-black text-white hover:bg-stone-800 text-xs sm:text-sm font-black uppercase px-6 py-2.5 inline-flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-neo-yellow" />
              <span>Abrir Manual Completo del Detective SQL</span>
              <ArrowRight className="w-4 h-4 text-neo-yellow" />
            </button>
          </div>
        )}
      </section>

      {/* 3. NUESTRA VISIÓN: POR QUÉ EXISTE SQLAB ES */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-wider bg-stone-200 border border-black px-2.5 py-1">
            Nuestra Filosofía
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-black">
            ¿Por qué creamos SQLab ES?
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm sm:text-base font-medium">
            La mayoría de las plataformas de SQL están en inglés, cobran suscripciones costosas o tienen interfaces aburridas creadas con plantillas genéricas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="neo-box p-5 bg-white border-3 border-black space-y-3">
            <div className="w-10 h-10 bg-neo-yellow border-2 border-black flex items-center justify-center text-xl shadow-neo-sm font-black">
              🇪🇸
            </div>
            <h3 className="font-black text-lg text-black">100% en Español Nativo</h3>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
              Bases de datos contextualizadas con nombres reales en español (<code>clientes</code>, <code>pedidos</code>, <code>canciones</code>), explicaciones claras y mensajes de error humanos que te dicen exactamente qué corregir.
            </p>
          </div>

          <div className="neo-box p-5 bg-white border-3 border-black space-y-3">
            <div className="w-10 h-10 bg-neo-green border-2 border-black flex items-center justify-center text-xl shadow-neo-sm font-black">
              🧠
            </div>
            <h3 className="font-black text-lg text-black">Efecto Zeigarnik y Rangos</h3>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
              Aprovechamos la psicología del aprendizaje: cada módulo es un <strong>Caso Abierto</strong> que genera ganas de completar las pistas pendientes, ganar puntos de experiencia (XP) y ascender de rango.
            </p>
          </div>

          <div className="neo-box p-5 bg-white border-3 border-black space-y-3">
            <div className="w-10 h-10 bg-neo-cyan border-2 border-black flex items-center justify-center text-xl shadow-neo-sm font-black">
              ⚡
            </div>
            <h3 className="font-black text-lg text-black">Motor SQLite WebAssembly Ultrarrápido</h3>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
              Las consultas SQL se ejecutan de inmediato en tu navegador mediante WebAssembly. Aprende sin demoras y almacena tu progreso y cuenta de forma segura en tu servidor local.
            </p>
          </div>
        </div>
      </section>

      {/* 4. EXPEDIENTES DE CASOS (EL PLAN CURRICULAR) */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-wider bg-stone-200 border border-black px-2.5 py-1">
            Plan de Estudios Narrativo
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-black">
            Los Casos de Investigación
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm sm:text-base font-medium">
            Cada expediente te enseña habilidades de bases de datos que usarás en tu trabajo real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LESSON_MODULES.map((mod) => (
            <div key={mod.id} className="neo-box bg-white border-3 border-black p-5 flex flex-col justify-between shadow-neo space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase bg-black text-neo-yellow px-2 py-0.5">
                    Caso #{mod.number}
                  </span>
                  <span className="text-xs font-bold text-stone-500">
                    {mod.challenges.length} pistas
                  </span>
                </div>
                <h3 className="font-black text-base text-black">
                  {mod.caseName}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed font-medium">
                  {mod.description}
                </p>
              </div>

              <div className="pt-3 border-t border-black/10 flex items-center justify-between">
                <span className="text-xs font-black text-stone-800">
                  +{mod.challenges.reduce((acc, c) => acc + c.xpReward, 0)} XP
                </span>
                <button
                  onClick={onStartLearning}
                  className="neo-btn-yellow text-xs py-1.5 px-3 font-black uppercase flex items-center gap-1"
                >
                  <span>Resolver</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LO QUE DESBLOQUEAS AL REGISTRARTE */}
      <section className="neo-box border-4 border-black bg-neo-yellow/20 p-6 sm:p-10 shadow-neo-lg">
        <div className="max-w-4xl mx-auto space-y-6 text-center">
          <div className="inline-flex items-center gap-1.5 bg-black text-neo-yellow px-3 py-1 font-black text-xs uppercase">
            <Trophy className="w-4 h-4 text-neo-yellow" />
            <span>Beneficios para Miembros Registrados</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-black">
            ¿Por qué registrarte en SQLab ES?
          </h2>

          <p className="text-stone-700 text-sm sm:text-base font-medium max-w-2xl mx-auto">
            Puedes probar los casos libremente en modo invitado, pero al registrarte de forma 100% gratuita desbloqueas la experiencia completa:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-left pt-4">
            <div className="bg-white border-2 border-black p-3.5 shadow-neo-sm">
              <span className="text-2xl mb-1 block">☁️</span>
              <h4 className="font-black text-sm text-black">Progreso en la Nube</h4>
              <p className="text-xs text-stone-600 mt-1 font-medium">
                Continúa desde tu laptop, móvil o cualquier navegador sin perder tus soluciones.
              </p>
            </div>

            <div
              onClick={onOpenBadges}
              className="bg-white border-2 border-black p-3.5 shadow-neo-sm cursor-pointer hover:bg-yellow-50 transition-colors"
              title="Click para ver la colección de medallas"
            >
              <span className="text-2xl mb-1 block">🏆</span>
              <h4 className="font-black text-sm text-black flex items-center justify-between">
                <span>30 Medallas Reales</span>
                <span className="text-[10px] bg-neo-cyan px-1 border border-black">Ver</span>
              </h4>
              <p className="text-xs text-stone-600 mt-1 font-medium">
                Colecciona insignias legendarias y demuestra tu dominio técnico en la comunidad.
              </p>
            </div>

            <div className="bg-white border-2 border-black p-3.5 shadow-neo-sm">
              <span className="text-2xl mb-1 block">🔥</span>
              <h4 className="font-black text-sm text-black">Rachas y Niveles</h4>
              <p className="text-xs text-stone-600 mt-1 font-medium">
                Acumula XP para ascender de Novato a Gran DBA Legendario.
              </p>
            </div>

            <div className="bg-white border-2 border-black p-3.5 shadow-neo-sm">
              <span className="text-2xl mb-1 block">🥇</span>
              <h4 className="font-black text-sm text-black">Ranking Global</h4>
              <p className="text-xs text-stone-600 mt-1 font-medium">
                Compite en la tabla de clasificación comunitaria contra otros investigadores de datos.
              </p>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={onOpenAuth}
              className="neo-btn-green text-sm sm:text-base py-3.5 px-8 font-black uppercase tracking-wider shadow-neo inline-flex items-center gap-2"
            >
              <span>Crear Mi Cuenta Gratis Ahora</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. PREGUNTAS FRECUENTES (FAQ) */}
      <section className="space-y-6 max-w-4xl mx-auto w-full">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-wider bg-stone-200 border border-black px-2.5 py-1">
            Dudas Comunes
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-black">
            Preguntas Frecuentes
          </h2>
        </div>

        <div className="space-y-3 text-left">
          <div className="neo-box p-4 bg-white border-2 border-black">
            <h4 className="font-black text-sm text-black mb-1">
              ¿SQLab ES es realmente 100% gratuito?
            </h4>
            <p className="text-xs sm:text-sm text-stone-700 font-medium">
              Sí. Es un proyecto de acceso público y gratuito. Puedes clonarlo y descargarlo libremente desde GitHub para tu uso personal y educativo.
            </p>
          </div>

          <div className="neo-box p-4 bg-white border-2 border-black">
            <h4 className="font-black text-sm text-black mb-1">
              ¿Necesito instalar MySQL, PostgreSQL o SQLite en mi computadora?
            </h4>
            <p className="text-xs sm:text-sm text-stone-700 font-medium">
              No necesitas instalar absolutamente nada. Toda la base de datos corre de forma aislada y ultra-rápida dentro de tu navegador web usando WebAssembly.
            </p>
          </div>

          <div className="neo-box p-4 bg-white border-2 border-black">
            <h4 className="font-black text-sm text-black mb-1">
              ¿Cómo puedo proponer un nuevo caso o contribuir en GitHub?
            </h4>
            <p className="text-xs sm:text-sm text-stone-700 font-medium">
              Todo el contenido está en archivos modulares de texto y SQL. Solo debes abrir un Pull Request en el repositorio de GitHub con tu caso y casos de prueba.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
