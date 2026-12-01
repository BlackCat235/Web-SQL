import React, { useState } from 'react';
import { X, Compass, Sparkles, Building2, Globe2, ArrowRight } from 'lucide-react';

interface SqlIntroModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartCampus?: () => void;
}

export const SqlIntroModal: React.FC<SqlIntroModalProps> = ({
  isOpen,
  onClose,
  onStartCampus
}) => {
  const [activeTab, setActiveTab] = useState<'que-es' | 'origen' | 'mundo-real' | 'diseno-bd' | 'ruta'>('que-es');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="neo-box bg-white border-4 border-black w-full max-w-4xl max-h-[90vh] flex flex-col shadow-neo-lg overflow-hidden">
        {/* Cabecera Neo-Brutalista */}
        <div className="bg-neo-yellow border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-black text-neo-yellow flex items-center justify-center font-black text-xl border-2 border-black shadow-neo-sm">
              SQL
            </div>
            <div>
              <h3 className="font-black text-base sm:text-lg uppercase tracking-tight text-black">
                Manual del Detective: El Mundo de SQL
              </h3>
              <p className="text-xs font-bold text-stone-800">
                Todo lo que necesitas comprender antes de tu primera consulta
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="neo-btn bg-white hover:bg-stone-100 p-1.5 text-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pestañas de Navegación del Manual */}
        <div className="bg-stone-100 border-b-2 border-black flex flex-wrap gap-1 p-2">
          <button
            onClick={() => setActiveTab('que-es')}
            className={`px-3 py-1.5 text-xs font-black uppercase border-2 border-black transition-all ${
              activeTab === 'que-es'
                ? 'bg-neo-cyan text-black shadow-neo-sm'
                : 'bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            1. ¿Qué es y Cómo Funciona?
          </button>
          <button
            onClick={() => setActiveTab('origen')}
            className={`px-3 py-1.5 text-xs font-black uppercase border-2 border-black transition-all ${
              activeTab === 'origen'
                ? 'bg-neo-cyan text-black shadow-neo-sm'
                : 'bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            2. ¿Por qué sigue siendo el Rey?
          </button>
          <button
            onClick={() => setActiveTab('mundo-real')}
            className={`px-3 py-1.5 text-xs font-black uppercase border-2 border-black transition-all ${
              activeTab === 'mundo-real'
                ? 'bg-neo-cyan text-black shadow-neo-sm'
                : 'bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            3. Dónde se Aplica en la Vida Real
          </button>
          <button
            onClick={() => setActiveTab('diseno-bd')}
            className={`px-3 py-1.5 text-xs font-black uppercase border-2 border-black transition-all ${
              activeTab === 'diseno-bd'
                ? 'bg-neo-cyan text-black shadow-neo-sm'
                : 'bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            4. Crear BD, Tablas y Tipos
          </button>
          <button
            onClick={() => setActiveTab('ruta')}
            className={`px-3 py-1.5 text-xs font-black uppercase border-2 border-black transition-all ${
              activeTab === 'ruta'
                ? 'bg-neo-cyan text-black shadow-neo-sm'
                : 'bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            5. Ruta 100% SQL (12 Casos)
          </button>
        </div>

        {/* Contenido Dinámico */}
        <div className="p-4 sm:p-6 overflow-y-auto overscroll-contain space-y-4 text-stone-800 leading-relaxed text-sm">
          {/* TAB 1: QUÉ ES Y CÓMO FUNCIONA */}
          {activeTab === 'que-es' && (
            <div className="space-y-4 animate-in fade-in duration-100">
              <div className="border-2 border-black bg-yellow-50 p-4 shadow-neo-sm">
                <h4 className="font-black text-base text-black uppercase mb-1 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  ¿Qué significa exactamente SQL?
                </h4>
                <p className="font-medium text-stone-800">
                  <strong>SQL</strong> son las siglas de <em>Structured Query Language</em> (Lenguaje de Consulta Estructurada). Es el idioma estándar universal que los seres humanos y las aplicaciones usan para <strong>hablarle a las bases de datos relacionales</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="border-2 border-black p-3.5 bg-white">
                  <h5 className="font-black text-xs uppercase text-stone-900 mb-1">
                    🧠 Es un Lenguaje Declarativo (No Imperativo)
                  </h5>
                  <p className="text-xs text-stone-600 font-medium">
                    En Python o JavaScript tienes que programar <em>cómo</em> hacer las cosas (bucles <code>for</code>, condicionales). En SQL solo le declaras al motor <strong>qué resultado quieres obtener</strong>, y su optimizador interno calcula el camino matemático más rápido para devolvértelo en milisegundos.
                  </p>
                </div>

                <div className="border-2 border-black p-3.5 bg-white">
                  <h5 className="font-black text-xs uppercase text-stone-900 mb-1">
                    🗄️ El Modelo Relacional: Tablas con Sentido
                  </h5>
                  <p className="text-xs text-stone-600 font-medium">
                    Los datos no están sueltos. Se organizan en <strong>tablas</strong> (filas y columnas) que se conectan entre sí mediante identificadores únicos llamados <strong>claves primarias y foráneas</strong>, evitando duplicar información y garantizando orden.
                  </p>
                </div>
              </div>

              <div className="bg-stone-900 text-stone-200 border-2 border-black p-4 font-mono text-xs shadow-neo-sm">
                <span className="text-neo-yellow font-bold uppercase text-[10px] block mb-1">
                  Ejemplo en la Práctica:
                </span>
                <p className="text-stone-300">
                  <span className="text-purple-400 font-bold">SELECT</span> nombre, email <span className="text-purple-400 font-bold">FROM</span> clientes <span className="text-purple-400 font-bold">WHERE</span> pais = <span className="text-green-300">'España'</span>;
                </p>
                <p className="mt-2 text-[11px] text-stone-400 italic">
                  👉 "Tráeme el nombre y correo de todas las personas en la tabla clientes cuyo país sea España". ¡Es casi lenguaje natural!
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: ORIGEN Y POR QUÉ SIGUE SIENDO EL REY */}
          {activeTab === 'origen' && (
            <div className="space-y-4 animate-in fade-in duration-100">
              <div className="border-2 border-black bg-purple-50 p-4 shadow-neo-sm">
                <h4 className="font-black text-base text-purple-950 uppercase mb-1 flex items-center gap-2">
                  <Globe2 className="w-4 h-4 text-purple-700" />
                  Creado en 1974 y más vivo que nunca
                </h4>
                <p className="font-medium text-purple-950">
                  SQL fue creado originalmente en los laboratorios de <strong>IBM</strong> por Donald Chamberlin y Raymond Boyce. En una industria tecnológica donde los frameworks y librerías mueren cada 3 años, <strong>SQL lleva más de 50 años como el pilar insustituible de la informática mundial</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="border-2 border-black p-3 bg-white">
                  <span className="text-2xl mb-1 block">🏆</span>
                  <h5 className="font-black text-xs uppercase text-black mb-1">El Estándar Global</h5>
                  <p className="text-xs text-stone-600">
                    PostgreSQL, MySQL, SQLite, Oracle, SQL Server, Snowflake y Google BigQuery: todos hablan dialectos de SQL. Lo que aprendes aquí te sirve en cualquier motor.
                  </p>
                </div>

                <div className="border-2 border-black p-3 bg-white">
                  <span className="text-2xl mb-1 block">🔒</span>
                  <h5 className="font-black text-xs uppercase text-black mb-1">Garantía ACID</h5>
                  <p className="text-xs text-stone-600">
                    Atomicidad, Consistencia, Aislamiento y Durabilidad. Una transferencia bancaria jamás puede perder dinero a medias; SQL garantiza integridad matemática.
                  </p>
                </div>

                <div className="border-2 border-black p-3 bg-white">
                  <span className="text-2xl mb-1 block">🤖</span>
                  <h5 className="font-black text-xs uppercase text-black mb-1">La Base de la IA</h5>
                  <p className="text-xs text-stone-600">
                    Todo modelo de Machine Learning, pipeline de Big Data y dashboard de PowerBI o Tableau se nutre de datos extraídos y limpiados con consultas SQL.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DÓNDE SE APLICA EN LA VIDA REAL */}
          {activeTab === 'mundo-real' && (
            <div className="space-y-4 animate-in fade-in duration-100">
              <div className="border-2 border-black bg-neo-cyan/30 p-4 shadow-neo-sm">
                <h4 className="font-black text-base text-black uppercase mb-1 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-700" />
                  Detrás de las aplicaciones que usas cada día
                </h4>
                <p className="font-medium text-stone-800">
                  Cada vez que tocas la pantalla de tu móvil o compras en internet, hay una consulta SQL ejecutándose en milisegundos en un servidor.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="border-2 border-black p-3.5 bg-white">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">🎵</span>
                    <strong className="text-black font-black uppercase">Spotify / YouTube Music</strong>
                  </div>
                  <p className="text-stone-600">
                    Calcula los rankings de los artistas más escuchados por país, agrupa minutos reproducidos y detecta los géneros de tu <em>Wrapped</em> anual usando <code>GROUP BY</code> y <code>COUNT(*)</code>.
                  </p>
                </div>

                <div className="border-2 border-black p-3.5 bg-white">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">🚗</span>
                    <strong className="text-black font-black uppercase">Uber / Cabify / Didi</strong>
                  </div>
                  <p className="text-stone-600">
                    Cruza tu viaje con los vehículos libres más cercanos mediante <code>INNER JOIN</code>, filtra choferes con calificación &gt; 4.8 con <code>WHERE</code> y calcula tarifas dinámicas según demanda.
                  </p>
                </div>

                <div className="border-2 border-black p-3.5 bg-white">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">🛒</span>
                    <strong className="text-black font-black uppercase">Amazon / MercadoLibre</strong>
                  </div>
                  <p className="text-stone-600">
                    Controla el stock de millones de productos en tiempo real, descuenta unidades con transacciones seguras (<code>UPDATE</code>) y encuentra clientes que no han comprado con <code>LEFT JOIN ... IS NULL</code>.
                  </p>
                </div>

                <div className="border-2 border-black p-3.5 bg-white">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl">🏦</span>
                    <strong className="text-black font-black uppercase">Banca y Prevención de Fraudes</strong>
                  </div>
                  <p className="text-stone-600">
                    Monitorea transferencias bancarias de alto riesgo con <code>CASE WHEN</code> y detecta retiros sospechosos consecutivos en distintos países usando funciones analíticas como <code>LAG()</code> y <code>LEAD()</code>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CREAR BASES DE DATOS, TABLAS, COLUMNAS Y TIPOS DE DATOS */}
          {activeTab === 'diseno-bd' && (
            <div className="space-y-4 animate-in fade-in duration-100">
              <div className="border-2 border-black bg-amber-50 p-4 shadow-neo-sm">
                <h4 className="font-black text-base text-black uppercase mb-1">
                  🏗️ Cómo se crea una Base de Datos, Tablas y Tipos de Datos (DDL)
                </h4>
                <p className="font-medium text-stone-800 text-xs sm:text-sm">
                  Antes de consultar datos con <code>SELECT</code>, un arquitecto diseña la estructura con <strong>DDL (Data Definition Language)</strong>. Esto lo practicarás a fondo en los <strong>Casos #05 y #11</strong>.
                </p>
              </div>

              <div className="bg-stone-900 text-stone-200 border-2 border-black p-4 font-mono text-xs shadow-neo-sm space-y-2 overflow-x-auto">
                <span className="text-neo-yellow font-bold uppercase text-[10px] block">
                  Paso 1: Crear la Base de Datos (en MySQL / PostgreSQL) y la Tabla:
                </span>
                <pre className="text-stone-200 whitespace-pre-wrap">{`CREATE DATABASE mi_tienda;        -- Crea el contenedor principal
USE mi_tienda;                    -- Selecciona la BD activa (en SQLite se abre directo)

CREATE TABLE clientes (
  id         INTEGER PRIMARY KEY,           -- Identificador único irrepetible
  nombre     TEXT NOT NULL,                 -- Texto obligatorio (VARCHAR en MySQL)
  email      TEXT NOT NULL UNIQUE,          -- No permite correos duplicados
  saldo      REAL DEFAULT 0 CHECK(saldo>=0),-- Número decimal con regla de negocio
  creado_en  DATE DEFAULT CURRENT_DATE      -- Fecha de registro ISO (YYYY-MM-DD)
);`}</pre>
              </div>

              <div>
                <h5 className="font-black text-xs uppercase text-black mb-2">
                  📦 Tipos de Datos Principales en SQL:
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  <div className="border-2 border-black p-2.5 bg-white">
                    <span className="font-mono font-black text-blue-800 bg-blue-100 px-1.5 py-0.5">INTEGER / INT</span>
                    <p className="text-stone-600 mt-1">Números enteros exactos (IDs, edades, stock, contadores).</p>
                  </div>
                  <div className="border-2 border-black p-2.5 bg-white">
                    <span className="font-mono font-black text-green-800 bg-green-100 px-1.5 py-0.5">TEXT / VARCHAR</span>
                    <p className="text-stone-600 mt-1">Cadenas de texto (nombres, emails, direcciones, códigos).</p>
                  </div>
                  <div className="border-2 border-black p-2.5 bg-white">
                    <span className="font-mono font-black text-purple-800 bg-purple-100 px-1.5 py-0.5">REAL / DECIMAL</span>
                    <p className="text-stone-600 mt-1">Números con decimales (precios, salarios, montos bancarios).</p>
                  </div>
                  <div className="border-2 border-black p-2.5 bg-white">
                    <span className="font-mono font-black text-amber-800 bg-amber-100 px-1.5 py-0.5">DATE / TIMESTAMP</span>
                    <p className="text-stone-600 mt-1">Fechas y horas exactas (siempre en formato <code>YYYY-MM-DD</code>).</p>
                  </div>
                  <div className="border-2 border-black p-2.5 bg-white">
                    <span className="font-mono font-black text-red-800 bg-red-100 px-1.5 py-0.5">BOOLEAN (0 / 1)</span>
                    <p className="text-stone-600 mt-1">Valores verdaderos o falsos (activo, verificado, pagado).</p>
                  </div>
                  <div className="border-2 border-black p-2.5 bg-white">
                    <span className="font-mono font-black text-stone-800 bg-stone-200 px-1.5 py-0.5">FOREIGN KEY</span>
                    <p className="text-stone-600 mt-1">Restricción que conecta una tabla hija con la <code>PRIMARY KEY</code> de otra.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: RUTA DE APRENDIZAJE COMPLETA */}
          {activeTab === 'ruta' && (
            <div className="space-y-4 animate-in fade-in duration-100">
              <div className="border-2 border-black bg-neo-green/30 p-4 shadow-neo-sm">
                <h4 className="font-black text-base text-black uppercase mb-1 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-green-800" />
                  De Novato a Gran DBA: Ruta 100% SQL (12 Casos Reales)
                </h4>
                <p className="font-medium text-stone-800">
                  Cubre absolutamente todas las ramas del estándar SQL (<strong>DQL, DML, DDL, Vistas y TCL/ACID</strong>) con 8 niveles de rango y 30 medallas:
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="border border-black p-2.5 bg-white flex items-center justify-between gap-2">
                  <div>
                    <strong className="text-black font-black">Fundamentos DQL & Agregaciones</strong> — <code>SELECT</code>, <code>WHERE</code>, <code>ORDER BY</code>, <code>COUNT</code>, <code>SUM</code>, <code>GROUP BY</code> y <code>HAVING</code>.
                  </div>
                  <span className="bg-neo-yellow text-black font-bold px-2 py-0.5 border border-black text-[10px] shrink-0">Casos #01 y #02</span>
                </div>
                <div className="border border-black p-2.5 bg-white flex items-center justify-between gap-2">
                  <div>
                    <strong className="text-black font-black">Relaciones & Manipulación (JOINs + DML)</strong> — <code>INNER JOIN</code>, <code>LEFT JOIN</code>, <code>INSERT</code>, <code>UPDATE</code> y <code>DELETE</code>.
                  </div>
                  <span className="bg-neo-cyan text-black font-bold px-2 py-0.5 border border-black text-[10px] shrink-0">Casos #03 y #04</span>
                </div>
                <div className="border border-black p-2.5 bg-white flex items-center justify-between gap-2">
                  <div>
                    <strong className="text-black font-black">Diseño de Esquemas (DDL)</strong> — <code>CREATE TABLE</code>, tipos de datos, <code>ALTER TABLE</code>, <code>CHECK</code> y <code>FOREIGN KEY</code>.
                  </div>
                  <span className="bg-amber-200 text-black font-bold px-2 py-0.5 border border-black text-[10px] shrink-0">Caso #05</span>
                </div>
                <div className="border border-black p-2.5 bg-white flex items-center justify-between gap-2">
                  <div>
                    <strong className="text-black font-black">Analítica Avanzada & Rendimiento</strong> — Subconsultas, CTEs (<code>WITH</code>), <code>ROW_NUMBER()</code>, <code>LAG()</code>, <code>CASE WHEN</code> e Índices.
                  </div>
                  <span className="bg-purple-200 text-black font-bold px-2 py-0.5 border border-black text-[10px] shrink-0">Casos #06 al #08</span>
                </div>
                <div className="border border-black p-2.5 bg-white flex items-center justify-between gap-2">
                  <div>
                    <strong className="text-black font-black">Texto, Fechas, Conjuntos & Vistas</strong> — <code>LIKE</code>, <code>COALESCE</code>, <code>BETWEEN</code>, <code>IN</code>, <code>UNION ALL</code> y <code>CREATE VIEW</code>.
                  </div>
                  <span className="bg-blue-200 text-black font-bold px-2 py-0.5 border border-black text-[10px] shrink-0">Casos #09 y #10</span>
                </div>
                <div className="border border-black p-2.5 bg-white flex items-center justify-between gap-2">
                  <div>
                    <strong className="text-black font-black">Arquitectura de BD desde Cero & Transacciones ACID</strong> — Modelado bancario completo, <code>DROP TABLE</code>, <code>BEGIN/COMMIT</code> y Examen Final.
                  </div>
                  <span className="bg-red-200 text-black font-bold px-2 py-0.5 border border-black text-[10px] shrink-0">Casos #11 y #12</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Pie con Acciones */}
        <div className="bg-stone-100 border-t-2 border-black p-3.5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-stone-500">
            Consejo: Puedes volver a consultar este manual en cualquier momento desde el Campus o el Inicio.
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="neo-btn bg-white hover:bg-stone-200 text-black text-xs font-bold px-3 py-1.5"
            >
              Cerrar Manual
            </button>
            {onStartCampus && (
              <button
                onClick={() => {
                  onClose();
                  onStartCampus();
                }}
                className="neo-btn-yellow text-xs font-black px-4 py-1.5 flex items-center gap-1.5 uppercase"
              >
                <span>¡Ir a los Casos!</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
