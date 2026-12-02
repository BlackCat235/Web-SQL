import React, { useRef, useMemo } from 'react';
import CodeMirror, { type ReactCodeMirrorRef } from '@uiw/react-codemirror';
import { sql, SQLite } from '@codemirror/lang-sql';
import { EditorState } from '@codemirror/state';
import { Play, RotateCcw, Sparkles, Eraser } from 'lucide-react';

interface SqlEditorProps {
  code: string;
  onChange: (value: string) => void;
  onExecute: () => void;
  onReset: () => void;
  onClear?: () => void;
  isLoading: boolean;
}

const SQL_AUTO_UPPER_KEYWORDS = new Set([
  'select', 'from', 'where', 'and', 'or', 'not', 'in', 'is', 'null', 'like',
  'order', 'by', 'asc', 'desc', 'group', 'having', 'join', 'inner', 'left',
  'right', 'full', 'outer', 'cross', 'on', 'as', 'distinct', 'count', 'sum',
  'avg', 'min', 'max', 'limit', 'offset', 'insert', 'into', 'values', 'update',
  'set', 'delete', 'create', 'table', 'alter', 'add', 'column', 'drop',
  'primary', 'key', 'foreign', 'references', 'default', 'unique', 'check',
  'with', 'over', 'partition', 'row_number', 'rank', 'dense_rank', 'lag', 'lead',
  'case', 'when', 'then', 'else', 'end', 'index', 'explain', 'integer',
  'text', 'real', 'blob', 'between', 'union', 'all', 'exists', 'cast',
  'view', 'begin', 'transaction', 'commit', 'rollback', 'coalesce', 'if', 'database', 'use'
]);

function isInsideStringOrComment(lineText: string, posInLine: number): boolean {
  const textBefore = lineText.slice(0, posInLine);
  if (textBefore.includes('--')) {
    const commentIdx = textBefore.indexOf('--');
    if (posInLine > commentIdx) return true;
  }
  const quotesCount = (textBefore.match(/'/g) || []).length;
  if (quotesCount % 2 !== 0) return true;
  return false;
}

const autoUpperSqlExtension = EditorState.transactionFilter.of((tr) => {
  if (!tr.docChanged) return tr;

  const extraChanges: { from: number; to: number; insert: string }[] = [];
  tr.changes.iterChanges((_fromA, _toA, fromB, _toB, inserted) => {
    const text = inserted.toString();
    // Se activa al escribir un delimitador: espacio, salto de línea, coma, punto y coma, paréntesis
    if (/[\s,;()]/.test(text)) {
      const doc = tr.newDoc;
      const line = doc.lineAt(fromB);
      const posInLine = fromB - line.from;
      if (isInsideStringOrComment(line.text, posInLine)) return;

      const textBefore = doc.sliceString(line.from, fromB);
      const match = textBefore.match(/([a-zA-Z_]+)$/);
      if (match) {
        const word = match[1];
        if (SQL_AUTO_UPPER_KEYWORDS.has(word.toLowerCase()) && word !== word.toUpperCase()) {
          const wordFrom = fromB - word.length;
          extraChanges.push({
            from: wordFrom,
            to: fromB,
            insert: word.toUpperCase()
          });
        }
      }
    }
  });

  if (extraChanges.length === 0) return tr;
  return [tr, { changes: extraChanges, sequential: true }];
});

const QUICK_SQL_KEYWORDS = [
  'SELECT',
  'FROM',
  'WHERE',
  'AND',
  'OR',
  'ORDER BY',
  'DESC',
  'GROUP BY',
  'HAVING',
  'INNER JOIN',
  'LEFT JOIN',
  'ON',
  'COUNT(*)',
  '*',
  ',',
  ';'
];

export const SqlEditor: React.FC<SqlEditorProps> = ({
  code,
  onChange,
  onExecute,
  onReset,
  onClear,
  isLoading
}) => {
  const editorRef = useRef<ReactCodeMirrorRef>(null);

  const extensions = useMemo(() => [
    sql({
      dialect: SQLite,
      upperCaseKeywords: true
    }),
    autoUpperSqlExtension
  ], []);

  const insertToken = (token: string) => {
    const view = editorRef.current?.view;
    if (!view) {
      onChange(code ? `${code} ${token} ` : `${token} `);
      return;
    }

    const { state } = view;
    const { from, to } = state.selection.main;
    const textToInsert = token === ';' ? ';\n' : `${token} `;

    view.dispatch({
      changes: { from, to, insert: textToInsert },
      selection: { anchor: from + textToInsert.length }
    });
    view.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onExecute();
    }
  };

  return (
    <div className="neo-box flex flex-col h-full w-full min-w-0 overflow-hidden bg-stone-900 border-4 border-black">
      {/* Barra de cabecera del editor */}
      <div className="bg-stone-800 border-b-2 border-black px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500 border border-black inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-400 border border-black inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500 border border-black inline-block" />
          </div>
          <span className="text-xs font-mono font-bold text-stone-300 ml-2">
            editor_consulta.sql
          </span>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {onClear && (
              <button
                onClick={onClear}
                className="flex items-center gap-1 bg-stone-700 hover:bg-stone-600 text-stone-200 border border-black px-2.5 py-1 text-xs font-bold transition-all active:translate-y-0.5"
                title="Limpiar editor para escribir desde una hoja en blanco"
              >
                <Eraser className="w-3 h-3 text-stone-300" />
                <span className="hidden sm:inline">Limpiar</span>
              </button>
            )}

            <button
              onClick={onReset}
              className="flex items-center gap-1 bg-stone-700 hover:bg-stone-600 text-stone-200 border border-black px-2.5 py-1 text-xs font-bold transition-all active:translate-y-0.5"
              title="Restablecer código del reto"
            >
              <RotateCcw className="w-3 h-3" />
              <span className="hidden sm:inline">Restablecer</span>
            </button>
          </div>

          <button
            onClick={onExecute}
            disabled={isLoading}
            className="flex items-center gap-1.5 bg-neo-yellow hover:bg-[#ffea2e] text-black font-black border-2 border-black px-4 py-1.5 text-xs uppercase tracking-wider shadow-neo-sm transition-all active:translate-y-0.5 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-black" />
            <span>{isLoading ? 'Ejecutando...' : 'Ejecutar'}</span>
            <span className="hidden md:inline font-mono text-[10px] bg-black text-white px-1 ml-1 font-bold">
              Ctrl+Enter
            </span>
          </button>
        </div>
      </div>

      {/* Área del Editor CodeMirror 6 */}
      <div className="flex-1 min-h-[160px] sm:min-h-[220px] text-sm overflow-auto" onKeyDown={handleKeyDown}>
        <CodeMirror
          ref={editorRef}
          value={code}
          height="100%"
          theme="dark"
          extensions={extensions}
          onChange={(val) => onChange(val)}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightSpecialChars: true,
            foldGutter: true,
            dropCursor: true,
            allowMultipleSelections: false,
            indentOnInput: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            rectangularSelection: true,
            crosshairCursor: true,
            highlightActiveLine: true,
            highlightSelectionMatches: true,
            closeBracketsKeymap: true,
            searchKeymap: true,
            foldKeymap: true,
            completionKeymap: true,
            lintKeymap: true,
          }}
          className="h-full font-mono text-sm"
        />
      </div>

      {/* Barra de Acceso Rápido SQL (Especialmente pensada para Móviles) */}
      <div className="bg-stone-950 border-t-2 border-black p-2 flex items-center gap-1.5 overflow-x-auto scrollbar-thin">
        <span className="text-[10px] font-bold uppercase text-stone-400 bg-stone-800 border border-black px-1.5 py-0.5 shrink-0 flex items-center gap-1">
          <Sparkles className="w-2.5 h-2.5 text-neo-yellow" />
          Rápido:
        </span>
        {QUICK_SQL_KEYWORDS.map((token) => (
          <button
            key={token}
            type="button"
            onClick={() => insertToken(token)}
            className="shrink-0 bg-stone-800 hover:bg-stone-700 active:bg-neo-yellow active:text-black text-stone-200 border border-stone-600 px-2 py-1 text-xs font-mono font-bold transition-colors"
          >
            {token}
          </button>
        ))}
      </div>
    </div>
  );
};
