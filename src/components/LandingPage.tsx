import React from 'react';
import { Play, Sparkles, Trophy, ArrowRight, CheckCircle2, Users } from 'lucide-react';
import { LESSON_MODULES } from '../data/modules';

interface LandingPageProps {
  onStartLearning: () => void;
  onOpenAuth: () => void;
  onOpenBadges: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartLearning,
  onOpenAuth,
  onOpenBadges
}) => {
  return (
    <div className="flex flex-col space-y-16 py-8 px-4 max-w-7xl mx-auto">
      {/* 1. HERO SECTION */}
      <section className="text-center space-y-6 pt-4 sm:pt-10">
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

          <button
            onClick={onOpenAuth}
            className="w-full sm:w-auto neo-btn bg-white hover:bg-stone-50 text-sm sm:text-base py-3.5 px-6 font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-neo"
          >
            <Users className="w-5 h-5 text-black" />
            <span>Crear Cuenta de Investigador</span>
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

      {/* 2. DEMO PREVIEW CAROUSEL / WIREFRAME VISUAL */}
      <section className="neo-box border-4 border-black bg-stone-900 p-3 sm:p-5 shadow-neo-lg overflow-hidden">
        <div className="flex items-center justify-between pb-3 border-b-2 border-stone-700 text-stone-300 text-xs font-mono">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500 border border-black inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-400 border border-black inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500 border border-black inline-block" />
            </div>
            <span className="font-bold text-white ml-2">SQLab ES — Vista del Entorno de Trabajo</span>
          </div>
          <span className="bg-neo-green text-black font-black text-[10px] px-2 py-0.5 uppercase">
            Interactividad en Tiempo Real
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-3">
          {/* Mockup Teórico */}
          <div className="md:col-span-5 bg-white border-2 border-black p-4 text-left space-y-2">
            <span className="text-[10px] font-black uppercase bg-neo-yellow border border-black px-1.5 py-0.5">
              Caso #01: La Librería Fantasma
            </span>
            <h3 className="font-black text-sm text-black">Misión: Encuentra los libros sin stock</h3>
            <p className="text-xs text-stone-600 font-medium">
              El inventario no cuadra. Filtra con <code>WHERE stock = 0</code> para descubrir qué títulos están agotados.
            </p>
            <div className="pt-2">
              <span className="text-[10px] font-black text-blue-700 bg-blue-50 border border-blue-300 p-1 block">
                💡 Pista: Usa la condición WHERE stock = 0
              </span>
            </div>
          </div>

          {/* Mockup Editor */}
          <div className="md:col-span-7 bg-stone-950 border-2 border-black p-4 font-mono text-xs text-left text-stone-200 flex flex-col justify-between">
            <div className="space-y-1">
              <p className="text-stone-500">-- Tu consulta SQL en acción:</p>
              <p><span className="text-neo-yellow font-bold">SELECT</span> titulo, genero, stock</p>
              <p><span className="text-neo-yellow font-bold">FROM</span> libros</p>
              <p><span className="text-neo-cyan font-bold">WHERE</span> stock = <span className="text-orange-400">0</span>;</p>
            </div>
            <div className="pt-4 flex items-center justify-between border-t border-stone-800 mt-3">
              <span className="text-[11px] text-neo-green font-bold flex items-center gap-1">
                ✓ 2 filas devueltas en 0.4ms
              </span>
              <button
                onClick={onStartLearning}
                className="neo-btn-green text-[11px] px-3 py-1 font-black uppercase"
              >
                Probar en Vivo →
              </button>
            </div>
          </div>
        </div>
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
                <span>12 Medallas Reales</span>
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
