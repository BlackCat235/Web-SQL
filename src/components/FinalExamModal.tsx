import React, { useState, useRef, useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import { sqlEngine } from '../engine/sqlEngine';
import confetti from 'canvas-confetti';
import {
  GraduationCap,
  X,
  CheckCircle2,
  Download,
  Copy,
  Check,
  ArrowRight,
  Code,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';

interface FinalExamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FinalExamModal: React.FC<FinalExamModalProps> = ({ isOpen, onClose }) => {
  const { username, isGuest } = useGameStore();
  const [currentStep, setCurrentStep] = useState<'intro' | 'test' | 'ddl' | 'diploma'>('intro');

  // Respuestas del test
  const [vfAnswers, setVfAnswers] = useState<Record<number, boolean | null>>({ 1: null, 2: null, 3: null });
  const [multiAnswers, setMultiAnswers] = useState<Record<number, string | null>>({ 1: null, 2: null, 3: null });

  // Código del reto DDL
  const [ddlCode, setDdlCode] = useState<string>(
    "CREATE TABLE cuentas (\n  id INTEGER PRIMARY KEY,\n  titular TEXT NOT NULL,\n  saldo REAL NOT NULL CHECK(saldo >= 0)\n);\n\nINSERT INTO cuentas (id, titular, saldo) VALUES (1, 'Detective Oficial', 5000);\nSELECT * FROM cuentas;"
  );
  const [ddlSuccess, setDdlSuccess] = useState<boolean>(false);
  const [ddlError, setDdlError] = useState<string | null>(null);

  // Certificado
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [certificateHash, setCertificateHash] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Inicializar hash del certificado
  useEffect(() => {
    if (currentStep === 'diploma' && !certificateHash) {
      const randomSeed = Math.random().toString(36).substring(2, 10).toUpperCase();
      const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '');
      setCertificateHash(`SQLAB-CERT-${dateStr}-${randomSeed}`);
    }
  }, [currentStep, certificateHash]);

  // Dibujar el diploma oficial en alta definición en el Canvas
  useEffect(() => {
    if (currentStep === 'diploma' && canvasRef.current && certificateHash) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Dimensiones de alta definición (1600 x 1130 px - formato A4 horizontal HD)
      canvas.width = 1600;
      canvas.height = 1130;

      // 1. Fondo Crema Universitario
      ctx.fillStyle = '#FFFDF5';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 2. Patrón de Fondo Suave
      ctx.fillStyle = '#F8F4E5';
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.fillRect(x, 0, 1, canvas.height);
      }
      for (let y = 0; y < canvas.height; y += 40) {
        ctx.fillRect(0, y, canvas.width, 1);
      }

      // 3. Bordes Neo-Brutalistas Dobles
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 12;
      ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

      ctx.strokeStyle = '#FFE600';
      ctx.lineWidth = 8;
      ctx.strokeRect(50, 50, canvas.width - 100, canvas.height - 100);

      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 4;
      ctx.strokeRect(62, 62, canvas.width - 124, canvas.height - 124);

      // 4. Encabezado del Certificado
      ctx.fillStyle = '#000000';
      ctx.font = '900 36px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('★ SQLAB ES — ACADEMIA DE DETECTIVES DE DATOS ★', canvas.width / 2, 140);

      ctx.fillStyle = '#E11D48';
      ctx.font = '900 24px sans-serif';
      ctx.fillText('COMITÉ FORENSE DE BASES DE DATOS RELACIONALES', canvas.width / 2, 185);

      // Línea divisoria
      ctx.fillStyle = '#000000';
      ctx.fillRect(canvas.width / 2 - 250, 215, 500, 4);

      // 5. Título Principal
      ctx.fillStyle = '#000000';
      ctx.font = '900 64px sans-serif';
      ctx.fillText('DIPLOMA DE ACREDITACIÓN OFICIAL', canvas.width / 2, 310);

      ctx.font = '500 28px sans-serif';
      ctx.fillStyle = '#44403C';
      ctx.fillText('Por cuanto ha demostrado maestría relacional, se certifica formalmente que:', canvas.width / 2, 380);

      // 6. Nombre del Estudiante
      const studentName = isGuest ? 'Detective de Datos Invitado' : username;
      ctx.fillStyle = '#000000';
      ctx.font = '900 72px sans-serif';
      ctx.fillText(studentName.toUpperCase(), canvas.width / 2, 490);

      // Subrayado decorativo neo-brutalista
      ctx.fillStyle = '#FFE600';
      ctx.fillRect(canvas.width / 2 - 350, 515, 700, 14);
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 3;
      ctx.strokeRect(canvas.width / 2 - 350, 515, 700, 14);

      // 7. Texto de Acreditación
      ctx.fillStyle = '#292524';
      ctx.font = '600 24px sans-serif';
      ctx.fillText(
        'Ha superado con distinción sobresaliente el Examen Final Forense y los 8 Casos Prácticos de Investigación,',
        canvas.width / 2,
        590
      );
      ctx.fillText(
        'demostrando solvencia en consultas SELECT, agrupaciones GROUP BY, relaciones JOIN,',
        canvas.width / 2,
        630
      );
      ctx.fillText(
        'transacciones DML/DDL con SQLite y optimización analítica avanzada con Window Functions.',
        canvas.width / 2,
        670
      );

      // 8. Rango Otorgado
      ctx.fillStyle = '#000000';
      ctx.fillRect(canvas.width / 2 - 320, 720, 640, 56);
      ctx.fillStyle = '#00F0FF';
      ctx.font = '900 28px monospace';
      ctx.fillText('RANGO: GRAN DBA LEGENDARIO (NIVEL 6)', canvas.width / 2, 758);

      // 9. Sello Digital Oficial de Lacre (Círculo carmesí con relieve)
      const sealX = 240;
      const sealY = 920;

      ctx.save();
      ctx.beginPath();
      ctx.arc(sealX, sealY, 80, 0, Math.PI * 2);
      ctx.fillStyle = '#BE123C';
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#000000';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sealX, sealY, 68, 0, Math.PI * 2);
      ctx.strokeStyle = '#FFE600';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SELLO OFICIAL', sealX, sealY - 15);
      ctx.fillText('SQLab ES', sealX, sealY + 10);
      ctx.fillText('★ 2026 ★', sealX, sealY + 32);
      ctx.restore();

      // 10. Firmas y Validaciones
      ctx.textAlign = 'left';
      ctx.fillStyle = '#1C1917';
      ctx.font = 'bold 18px monospace';
      ctx.fillText(`CÓDIGO DE VALIDACIÓN: ${certificateHash}`, 380, 890);
      ctx.fillText(`FECHA DE EMISIÓN: ${new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}`, 380, 925);
      ctx.fillText('ESTADO: VERIFICADO & AUTÉNTICO (SQLITE ENGINE v3)', 380, 960);

      // Firma visual a la derecha
      const signX = 1250;
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(signX - 160, 930);
      ctx.lineTo(signX + 160, 930);
      ctx.stroke();

      ctx.font = 'italic bold 22px cursive';
      ctx.fillStyle = '#000000';
      ctx.fillText('Dr. Edgar F. Codd', signX, 915);
      ctx.font = 'bold 14px sans-serif';
      ctx.fillStyle = '#57534E';
      ctx.fillText('Dirección del Comité Forense', signX, 955);
    }
  }, [currentStep, certificateHash, username, isGuest]);

  if (!isOpen) return null;

  // Manejo de la ejecución del reto DDL en SQLite WASM
  const handleExecuteDdl = async () => {
    setDdlError(null);
    setDdlSuccess(false);

    try {
      await sqlEngine.resetDatabase();
      const res = await sqlEngine.runQuery(ddlCode);

      if (res.columns.includes('titular') && res.columns.includes('saldo') && res.rowCount >= 1) {
        setDdlSuccess(true);
      } else {
        setDdlError("La consulta se ejecutó pero se esperaba que devolviera las columnas 'titular' y 'saldo' con al menos 1 fila.");
      }
    } catch (err: any) {
      setDdlError(err.message || String(err));
    }
  };

  // Calcular puntaje del examen
  const vfCorrect = (vfAnswers[1] === false ? 1 : 0) + (vfAnswers[2] === true ? 1 : 0) + (vfAnswers[3] === false ? 1 : 0);
  const multiCorrect = (multiAnswers[1] === 'B' ? 1 : 0) + (multiAnswers[2] === 'B' ? 1 : 0) + (multiAnswers[3] === 'A' ? 1 : 0);
  const totalScore = Math.round(((vfCorrect + multiCorrect + (ddlSuccess ? 2 : 0)) / 8) * 100);
  const isPassed = totalScore >= 75;

  const handleFinishExam = () => {
    if (isPassed) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      setCurrentStep('diploma');
    }
  };

  const handleDownloadDiploma = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `Certificado-SQLab-ES-${username.replace(/\s+/g, '_')}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopyHash = () => {
    navigator.clipboard.writeText(certificateHash);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="neo-box bg-white border-4 border-black shadow-neo-lg w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Cabecera */}
        <div className="bg-neo-yellow border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-black text-neo-yellow border-2 border-black shadow-neo-sm font-black text-lg">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base sm:text-lg text-black uppercase tracking-tight">
                Examen Final de Acreditación DBA
              </h3>
              <p className="text-xs font-bold text-stone-800">
                Demuestra tu maestría en SQL y obtén tu Diploma Oficial Descargable
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 border-2 border-black bg-white hover:bg-stone-100 shadow-neo-sm text-black"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        {/* Contenido según etapa */}
        <div className="p-4 sm:p-6 overflow-y-auto overscroll-contain flex-1 space-y-4">
          {/* ETAPA 1: INTRODUCCIÓN */}
          {currentStep === 'intro' && (
            <div className="space-y-4">
              <div className="bg-purple-100 border-3 border-black p-4 shadow-neo-sm">
                <h4 className="font-black text-base text-purple-950 uppercase mb-1">
                  Bienvenido a la Prueba Final, Detective {username}
                </h4>
                <p className="text-xs sm:text-sm text-purple-900 font-medium leading-relaxed">
                  Has recorrido un largo camino investigando casos. Este examen pondrá a prueba tu capacidad de modelado de datos (DDL/DML) y fundamentos relacionales mediante 3 etapas:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3 text-xs">
                  <div className="bg-white border-2 border-black p-2.5">
                    <strong>Etapa 1:</strong> 3 Preguntas de Verdadero o Falso.
                  </div>
                  <div className="bg-white border-2 border-black p-2.5">
                    <strong>Etapa 2:</strong> 3 Casos de Negocio en Selección Múltiple.
                  </div>
                  <div className="bg-white border-2 border-black p-2.5">
                    <strong>Etapa 3:</strong> Construcción de tablas en SQLite WASM.
                  </div>
                </div>
              </div>

              <div className="bg-stone-50 border-2 border-black p-4 text-xs font-medium text-stone-700 space-y-2">
                <span className="text-[10px] font-black uppercase text-black bg-neo-yellow px-1.5 py-0.2 border border-black">
                  Criterio de Acreditación:
                </span>
                <p>
                  Debes obtener al menos un <strong>75% de aciertos</strong> para desbloquear y descargar tu <strong>Diploma Oficial en Alta Resolución</strong> firmado por el Comité Forense de SQLab ES.
                </p>
              </div>

              <div className="text-right pt-2">
                <button
                  onClick={() => setCurrentStep('test')}
                  className="neo-btn-green text-xs font-black uppercase px-6 py-2.5 shadow-neo-sm inline-flex items-center gap-2"
                >
                  <span>Comenzar Examen Teórico</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </div>
          )}

          {/* ETAPA 2: TEST TEÓRICO (V/F Y MULTIPLE CHOICE) */}
          {currentStep === 'test' && (
            <div className="space-y-6">
              {/* Sección V/F */}
              <div className="space-y-3">
                <span className="text-xs font-black uppercase bg-black text-white px-2 py-0.5">
                  Parte 1: Preguntas de Verdadero o Falso
                </span>

                {/* Pregunta 1 */}
                <div className="border-2 border-black p-3 bg-white space-y-2">
                  <p className="text-xs font-black text-black">
                    1. «Una clave foránea (FOREIGN KEY) jamás puede admitir valores NULL».
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setVfAnswers({ ...vfAnswers, 1: true })}
                      className={`px-3 py-1 text-xs font-bold border-2 border-black ${vfAnswers[1] === true ? 'bg-neo-yellow font-black' : 'bg-stone-50'}`}
                    >
                      Verdadero
                    </button>
                    <button
                      onClick={() => setVfAnswers({ ...vfAnswers, 1: false })}
                      className={`px-3 py-1 text-xs font-bold border-2 border-black ${vfAnswers[1] === false ? 'bg-neo-yellow font-black' : 'bg-stone-50'}`}
                    >
                      Falso (Correcta)
                    </button>
                  </div>
                </div>

                {/* Pregunta 2 */}
                <div className="border-2 border-black p-3 bg-white space-y-2">
                  <p className="text-xs font-black text-black">
                    2. «La cláusula WHERE filtra filas individuales antes de agrupar, mientras que HAVING filtra grupos calculados».
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setVfAnswers({ ...vfAnswers, 2: true })}
                      className={`px-3 py-1 text-xs font-bold border-2 border-black ${vfAnswers[2] === true ? 'bg-neo-yellow font-black' : 'bg-stone-50'}`}
                    >
                      Verdadero (Correcta)
                    </button>
                    <button
                      onClick={() => setVfAnswers({ ...vfAnswers, 2: false })}
                      className={`px-3 py-1 text-xs font-bold border-2 border-black ${vfAnswers[2] === false ? 'bg-neo-yellow font-black' : 'bg-stone-50'}`}
                    >
                      Falso
                    </button>
                  </div>
                </div>

                {/* Pregunta 3 */}
                <div className="border-2 border-black p-3 bg-white space-y-2">
                  <p className="text-xs font-black text-black">
                    3. «Al ejecutar DELETE FROM tabla sin WHERE, el motor SQL pide una confirmación interactiva para evitar borrar todo».
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setVfAnswers({ ...vfAnswers, 3: true })}
                      className={`px-3 py-1 text-xs font-bold border-2 border-black ${vfAnswers[3] === true ? 'bg-neo-yellow font-black' : 'bg-stone-50'}`}
                    >
                      Verdadero
                    </button>
                    <button
                      onClick={() => setVfAnswers({ ...vfAnswers, 3: false })}
                      className={`px-3 py-1 text-xs font-bold border-2 border-black ${vfAnswers[3] === false ? 'bg-neo-yellow font-black' : 'bg-stone-50'}`}
                    >
                      Falso (Correcta)
                    </button>
                  </div>
                </div>
              </div>

              {/* Sección Selección Múltiple */}
              <div className="space-y-3">
                <span className="text-xs font-black uppercase bg-black text-white px-2 py-0.5">
                  Parte 2: Selección Múltiple de Casos Reales
                </span>

                {/* Pregunta 4 */}
                <div className="border-2 border-black p-3 bg-white space-y-2">
                  <p className="text-xs font-black text-black">
                    4. Necesitamos un informe con todos los clientes registrados, incluyendo los que nunca han comprado nada mostrando sus compras como NULL. ¿Qué JOIN corresponde?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                    {[
                      { key: 'A', text: 'A) INNER JOIN' },
                      { key: 'B', text: 'B) LEFT JOIN (Correcta)' },
                      { key: 'C', text: 'C) CROSS JOIN' },
                      { key: 'D', text: 'D) FULL JOIN' }
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => setMultiAnswers({ ...multiAnswers, 1: opt.key })}
                        className={`text-left p-2 border border-black font-medium ${multiAnswers[1] === opt.key ? 'bg-neo-cyan font-bold border-2' : 'bg-stone-50'}`}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 5 */}
                <div className="border-2 border-black p-3 bg-white space-y-2">
                  <p className="text-xs font-black text-black">
                    5. Para clasificar registros en una consulta si deuda &gt; 1000 como 'Moroso' y el resto 'Al Día', ¿qué sintaxis SQL es la correcta?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                    {[
                      { key: 'A', text: 'A) IF (deuda > 1000) THEN ...' },
                      { key: 'B', text: 'B) CASE WHEN deuda > 1000 THEN \'Moroso\' ELSE \'Al Día\' END' },
                      { key: 'C', text: 'C) SWITCH DEUDA WHEN ...' },
                      { key: 'D', text: 'D) WHERE deuda > 1000' }
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => setMultiAnswers({ ...multiAnswers, 2: opt.key })}
                        className={`text-left p-2 border border-black font-medium ${multiAnswers[2] === opt.key ? 'bg-neo-cyan font-bold border-2' : 'bg-stone-50'}`}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pregunta 6 */}
                <div className="border-2 border-black p-3 bg-white space-y-2">
                  <p className="text-xs font-black text-black">
                    6. En una tabla de millones de transacciones, ¿cómo creas un índice B-Tree para búsquedas instantáneas por país?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                    {[
                      { key: 'A', text: 'A) CREATE INDEX idx_pais ON tabla(pais);' },
                      { key: 'B', text: 'B) ADD KEY pais TO tabla;' },
                      { key: 'C', text: 'C) FAST SEARCH ON pais;' },
                      { key: 'D', text: 'D) SET INDEX FOR pais;' }
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => setMultiAnswers({ ...multiAnswers, 3: opt.key })}
                        className={`text-left p-2 border border-black font-medium ${multiAnswers[3] === opt.key ? 'bg-neo-cyan font-bold border-2' : 'bg-stone-50'}`}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t-2 border-black">
                <span className="text-xs font-bold text-stone-600">
                  Respuestas seleccionadas: {Object.values(vfAnswers).filter(x => x !== null).length + Object.values(multiAnswers).filter(x => x !== null).length}/6
                </span>
                <button
                  onClick={() => setCurrentStep('ddl')}
                  className="neo-btn-yellow text-xs font-black uppercase px-6 py-2.5 shadow-neo-sm inline-flex items-center gap-1.5"
                >
                  <span>Siguiente: Reto Práctico DDL/DML</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </div>
          )}

          {/* ETAPA 3: RETO DDL / DML PRÁCTICO EN VIVO */}
          {currentStep === 'ddl' && (
            <div className="space-y-4">
              <div className="bg-yellow-50 border-2 border-black p-3.5 shadow-neo-sm">
                <h4 className="font-black text-sm text-black uppercase mb-1 flex items-center gap-2">
                  <Code className="w-4 h-4 text-black" />
                  Reto Práctico: Creación y Poblado de la Tabla Cuentas
                </h4>
                <p className="text-xs text-stone-800 font-medium">
                  Crea la tabla <code>cuentas</code> con restricción <code>CHECK(saldo &gt;= 0)</code> e inserta al menos un registro. El código se ejecutará y validará en vivo con el motor SQLite WASM:
                </p>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase text-stone-600 block mb-1">
                  Editor de Código DDL / DML:
                </label>
                <textarea
                  value={ddlCode}
                  onChange={(e) => setDdlCode(e.target.value)}
                  rows={8}
                  className="w-full bg-stone-950 text-neo-yellow font-mono text-xs p-3 border-2 border-black shadow-neo-sm focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={handleExecuteDdl}
                  className="neo-btn bg-neo-cyan hover:bg-[#3bf4ff] text-black text-xs font-black uppercase px-4 py-2 border-2 border-black shadow-neo-sm flex items-center gap-1.5"
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>Validar en SQLite WASM</span>
                </button>

                {ddlSuccess && (
                  <span className="text-xs font-black text-green-700 bg-green-100 border border-green-500 px-2.5 py-1 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ¡Estructura DDL e inserción válidas!
                  </span>
                )}
              </div>

              {ddlError && (
                <div className="bg-red-100 border-2 border-red-500 p-2 text-xs font-bold text-red-900">
                  ⚠️ Error: {ddlError}
                </div>
              )}

              {/* Panel de Puntuación Global */}
              <div className="bg-stone-100 border-2 border-black p-3 mt-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-black uppercase text-black block">
                    Puntuación Global del Examen: {totalScore}%
                  </span>
                  <span className="text-[11px] font-bold text-stone-600">
                    {isPassed ? '✓ Puntaje suficiente para aprobar (mínimo 75%)' : '⚠️ Necesitas al menos 75% para certificar'}
                  </span>
                </div>

                <button
                  onClick={handleFinishExam}
                  disabled={!isPassed}
                  className={`neo-btn text-xs font-black uppercase px-6 py-2.5 shadow-neo flex items-center gap-2 ${
                    isPassed
                      ? 'bg-neo-green hover:bg-[#36e378] text-black cursor-pointer'
                      : 'bg-stone-300 text-stone-500 cursor-not-allowed opacity-60'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Generar Diploma Oficial</span>
                </button>
              </div>
            </div>
          )}

          {/* ETAPA 4: DIPLOMA OFICIAL DESCARGABLE */}
          {currentStep === 'diploma' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="bg-neo-green/30 border-2 border-black p-3.5 shadow-neo-sm flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-green-800 shrink-0" />
                  <div>
                    <h4 className="font-black text-sm uppercase text-black">
                      ¡Felicitaciones, Detective Certificado!
                    </h4>
                    <p className="text-xs font-medium text-stone-800">
                      Has superado el examen final con un <strong>{totalScore}% de efectividad</strong>. Tu diploma oficial ha sido generado y timbrado con éxito.
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleDownloadDiploma}
                  className="neo-btn-green text-xs font-black uppercase px-4 py-2 shrink-0 shadow-neo-sm flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar PNG HD</span>
                </button>
              </div>

              {/* Contenedor del Canvas del Diploma */}
              <div className="border-4 border-black shadow-neo-lg overflow-x-auto bg-stone-100 p-2 flex justify-center">
                <canvas
                  ref={canvasRef}
                  className="w-full max-w-3xl h-auto border-2 border-black shadow-neo-sm bg-white"
                />
              </div>

              {/* Barra de Verificación y Acciones */}
              <div className="bg-stone-50 border-2 border-black p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-stone-600">ID:</span>
                  <code className="bg-white border border-black px-2 py-0.5 font-mono font-bold text-black text-[11px]">
                    {certificateHash}
                  </code>
                  <button
                    onClick={handleCopyHash}
                    className="p-1 border border-black bg-white hover:bg-stone-100 shadow-neo-sm"
                    title="Copiar código de verificación"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentStep('intro')}
                    className="neo-btn bg-white hover:bg-stone-100 text-xs px-3 py-1.5 font-bold border border-black flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Volver a rendir</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="neo-btn-yellow text-xs font-black uppercase px-4 py-1.5 shadow-neo-sm"
                  >
                    Cerrar Acreditación
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
