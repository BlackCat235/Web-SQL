import React from 'react';
import { Shield, FileText, ArrowLeft, Check, Lock, Code2 } from 'lucide-react';

interface LegalPageProps {
  type: 'politicas' | 'terminos';
  onBack: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4 space-y-8 text-left">
      <button
        onClick={onBack}
        className="neo-btn bg-white hover:bg-stone-100 text-xs py-1.5 px-3 font-black uppercase flex items-center gap-1.5 shadow-neo-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Volver a la Página Principal</span>
      </button>

      {type === 'politicas' ? (
        <div className="neo-box border-4 border-black bg-white p-6 sm:p-10 shadow-neo-lg space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b-2 border-black">
            <div className="w-12 h-12 bg-neo-yellow border-2 border-black flex items-center justify-center text-2xl shadow-neo-sm">
              <Shield className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-black">
                Políticas de Privacidad
              </h1>
              <p className="text-xs text-stone-600 font-bold uppercase tracking-wider">
                Última actualización: Noviembre 2026 • Transparencia Total
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-stone-800 leading-relaxed font-medium">
            <h3 className="text-base font-black text-black uppercase tracking-tight flex items-center gap-2">
              <Lock className="w-4 h-4 text-green-700" />
              1. Privacidad Absoluta en la Ejecución de Consultas
            </h3>
            <p>
              En <strong>SQLab ES</strong> valoramos la privacidad por diseño. El motor de bases de datos que utilizas corre <strong>100% de manera local en tu navegador</strong> mediante WebAssembly (SQLite WASM). Esto significa que el código SQL que escribes y los resultados que obtienes <strong>nunca viajan a servidores externos</strong> ni son almacenados por terceros.
            </p>

            <h3 className="text-base font-black text-black uppercase tracking-tight flex items-center gap-2">
              <Check className="w-4 h-4 text-green-700" />
              2. Datos que Guardamos al Registrarte
            </h3>
            <p>
              Si decides registrarte para sincronizar tu aprendizaje, únicamente recopilamos los datos estrictamente necesarios para tu progreso:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-stone-700">
              <li>Nombre de usuario o alias visible en la tabla de clasificación.</li>
              <li>Contraseña cifrada para acceso seguro a tu perfil.</li>
              <li>Puntos de experiencia (XP), racha de días y medallas obtenidas.</li>
            </ul>

            <h3 className="text-base font-black text-black uppercase tracking-tight flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-700" />
              3. Cero Rastreadores Invasivos y Cero Publicidad
            </h3>
            <p>
              No vendemos tus datos a anunciantes, no incluimos cookies de seguimiento de terceros ni publicidad intrusiva. La plataforma es un bien público comunitario.
            </p>

            <h3 className="text-base font-black text-black uppercase tracking-tight flex items-center gap-2">
              <FileText className="w-4 h-4 text-green-700" />
              4. Control Total de tu Cuenta
            </h3>
            <p>
              Tienes el derecho de solicitar el reinicio de tus estadísticas o la eliminación completa de tu perfil en cualquier momento desde tu panel de usuario o comunicándote a través de nuestro repositorio de GitHub.
            </p>
          </div>
        </div>
      ) : (
        <div className="neo-box border-4 border-black bg-white p-6 sm:p-10 shadow-neo-lg space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b-2 border-black">
            <div className="w-12 h-12 bg-neo-cyan border-2 border-black flex items-center justify-center text-2xl shadow-neo-sm">
              <Code2 className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-black">
                Términos de Uso y Código Visible (Sin Modificaciones)
              </h1>
              <p className="text-xs text-stone-600 font-bold uppercase tracking-wider">
                Código Público en GitHub • Todos los Derechos de Modificación Reservados
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-stone-800 leading-relaxed font-medium">
            <h3 className="text-base font-black text-black uppercase tracking-tight">
              1. Visualización, Descarga y Aprendizaje Personal
            </h3>
            <p>
              El código fuente de <strong>SQLab ES</strong> está publicado en GitHub para que cualquier persona pueda inspeccionarlo, descargarlo, clonarlo y ejecutarlo localmente para su propio aprendizaje de SQL.
            </p>

            <h3 className="text-base font-black text-black uppercase tracking-tight">
              2. Restricción Estricta de Modificación y Obras Derivadas
            </h3>
            <p>
              Queda <strong>terminantemente prohibida la modificación, alteración, creación de bifurcaciones (forks) modificadas o redistribución de obras derivadas</strong> del código, diseño o contenido pedagógico sin el consentimiento expreso y por escrito del autor principal (<strong>Andrés Contreras Pinto - @BlackCat235</strong>).
            </p>

            <h3 className="text-base font-black text-black uppercase tracking-tight">
              3. Protección de Marca y Autoría
            </h3>
            <p>
              La identidad de la plataforma, el nombre <strong>SQLab ES</strong> y los créditos de autoría no pueden ser removidos ni sustituidos en ninguna copia o descarga del software.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
