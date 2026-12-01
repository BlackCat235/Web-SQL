import React, { useState } from 'react';
import type { TableSchemaInfo } from '../types/sql';
import { X, Database, Key, Table, Eye, Code2, Columns3 } from 'lucide-react';

interface SchemaViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  tables: TableSchemaInfo[];
}

export const SchemaViewerModal: React.FC<SchemaViewerModalProps> = ({
  isOpen,
  onClose,
  tables
}) => {
  const [viewMode, setViewMode] = useState<'ambos' | 'datos' | 'estructura'>('ambos');
  const [expandedSql, setExpandedSql] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const toggleSql = (tableName: string) => {
    setExpandedSql(prev => ({ ...prev, [tableName]: !prev[tableName] }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-100">
      <div className="neo-box bg-white border-4 border-black w-full max-w-4xl max-h-[88vh] flex flex-col shadow-neo-lg overflow-hidden">
        {/* Cabecera del Modal */}
        <div className="bg-neo-yellow border-b-4 border-black p-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-black" />
            <div>
              <h3 className="font-black text-base uppercase tracking-tight text-black leading-none">
                Esquema y Datos de Base de Datos Activa
              </h3>
              <p className="text-[11px] font-bold text-stone-800 mt-0.5">
                Inspecciona columnas, tipos de datos y todos los registros reales cargados en cada tabla.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Selector de vista: Ambos / Solo Datos / Solo Estructura */}
            <div className="flex border-2 border-black bg-white text-[11px] font-black uppercase shadow-neo-sm">
              <button
                type="button"
                onClick={() => setViewMode('ambos')}
                className={`px-2 py-1 flex items-center gap-1 border-r border-black transition-colors ${
                  viewMode === 'ambos' ? 'bg-black text-neo-yellow' : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>Todo</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('datos')}
                className={`px-2 py-1 flex items-center gap-1 border-r border-black transition-colors ${
                  viewMode === 'datos' ? 'bg-black text-neo-yellow' : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Table className="w-3 h-3" />
                <span>Datos</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('estructura')}
                className={`px-2 py-1 flex items-center gap-1 transition-colors ${
                  viewMode === 'estructura' ? 'bg-black text-neo-yellow' : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Columns3 className="w-3 h-3" />
                <span>Estructura</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="neo-btn bg-white hover:bg-stone-100 p-1.5 text-black"
              aria-label="Cerrar visor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Lista de Tablas, Columnas y Registros Completos */}
        <div className="p-4 overflow-y-auto overscroll-contain space-y-5 bg-stone-50">
          {tables.length === 0 ? (
            <p className="text-sm font-bold text-stone-500 text-center py-6">
              No hay tablas cargadas actualmente.
            </p>
          ) : (
            tables.map((table) => {
              const tableRows = table.rows;
              const isSqlVisible = !!expandedSql[table.name];

              return (
                <div key={table.name} className="border-3 border-black bg-white shadow-neo-sm overflow-hidden">
                  {/* Cabecera de Tabla */}
                  <div className="bg-stone-100 border-b-2 border-black px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Table className="w-4 h-4 text-blue-700" />
                      <span className="font-mono font-black text-sm text-black">
                        {table.name}
                      </span>
                      <span className="text-[10px] font-black uppercase bg-neo-cyan border border-black px-1.5 py-0.5">
                        {table.columns.length} columnas
                      </span>
                      <span className="text-[10px] font-black uppercase bg-neo-yellow border border-black px-1.5 py-0.5">
                        {table.rowCount} {table.rowCount === 1 ? 'registro' : 'registros'}
                      </span>
                    </div>

                    {table.sql && (
                      <button
                        type="button"
                        onClick={() => toggleSql(table.name)}
                        className="text-[10px] font-black uppercase bg-white hover:bg-stone-200 border border-black px-2 py-0.5 flex items-center gap-1 transition-colors"
                      >
                        <Code2 className="w-3 h-3" />
                        <span>{isSqlVisible ? 'Ocultar CREATE TABLE' : 'Ver CREATE TABLE'}</span>
                      </button>
                    )}
                  </div>

                  {/* Definición DDL opcional */}
                  {isSqlVisible && table.sql && (
                    <div className="bg-stone-900 text-neo-green font-mono text-[11px] p-3 border-b-2 border-black overflow-x-auto">
                      <pre className="whitespace-pre-wrap">{table.sql};</pre>
                    </div>
                  )}

                  <div className="p-3.5 space-y-4">
                    {/* 1. Estructura de Columnas y Tipos de Datos */}
                    {(viewMode === 'ambos' || viewMode === 'estructura') && (
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-wider text-stone-500 mb-2">
                          Estructura y Tipos de Datos
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
                          {table.columns.map((col) => (
                            <div
                              key={col.name}
                              className="flex items-center justify-between bg-stone-50 border border-stone-300 px-2 py-1.5 font-mono"
                            >
                              <div className="flex items-center gap-1 min-w-0">
                                {col.pk === 1 && (
                                  <span title="Primary Key (Clave Primaria)">
                                    <Key className="w-3 h-3 text-amber-500 fill-amber-400 shrink-0" />
                                  </span>
                                )}
                                <span className="font-bold text-stone-900 truncate">{col.name}</span>
                              </div>
                              <div className="flex items-center gap-1 shrink-0 ml-1">
                                <span className="text-[10px] font-black text-blue-900 uppercase bg-blue-100 border border-blue-300 px-1">
                                  {col.type || 'TEXT'}
                                </span>
                                {col.notnull === 1 && (
                                  <span
                                    title="Campo obligatorio (NOT NULL)"
                                    className="text-[9px] font-black uppercase bg-red-100 text-red-900 border border-red-300 px-1"
                                  >
                                    NN
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 2. Datos Completos de la Tabla */}
                    {(viewMode === 'ambos' || viewMode === 'datos') && (
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-wider text-stone-500 mb-2">
                          Registros Completos ({table.rowCount})
                        </p>
                        {!tableRows || tableRows.values.length === 0 ? (
                          <div className="border-2 border-dashed border-stone-300 bg-stone-50 p-3 text-center text-xs font-bold text-stone-500">
                            Esta tabla aún no contiene registros.
                          </div>
                        ) : (
                          <div className="border-2 border-black overflow-x-auto max-h-64 overflow-y-auto">
                            <table className="w-full text-left border-collapse font-mono text-xs">
                              <thead className="bg-black text-white sticky top-0 z-10">
                                <tr>
                                  {tableRows.columns.map((colName) => (
                                    <th
                                      key={colName}
                                      className="px-2.5 py-1.5 font-black text-[11px] border-r border-stone-700 last:border-r-0 whitespace-nowrap"
                                    >
                                      {colName}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {tableRows.values.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className={`border-b border-stone-200 last:border-b-0 ${
                                      rIdx % 2 === 0 ? 'bg-white' : 'bg-stone-50'
                                    } hover:bg-yellow-50`}
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className="px-2.5 py-1.5 border-r border-stone-200 last:border-r-0 whitespace-nowrap text-[11px]"
                                      >
                                        {cell === null || cell === undefined ? (
                                          <span className="italic font-bold text-stone-400 bg-stone-100 px-1">
                                            NULL
                                          </span>
                                        ) : typeof cell === 'number' ? (
                                          <span className="font-bold text-blue-700">{cell}</span>
                                        ) : (
                                          <span className="text-stone-900">{String(cell)}</span>
                                        )}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pie del modal */}
        <div className="bg-stone-100 border-t-2 border-black px-4 py-3 flex items-center justify-between">
          <span className="text-[11px] font-bold text-stone-600 hidden sm:inline">
            🔑 = Clave Primaria (PRIMARY KEY) • <span className="bg-red-100 text-red-900 px-1 font-mono text-[10px]">NN</span> = NOT NULL (Obligatorio)
          </span>
          <button
            onClick={onClose}
            className="neo-btn bg-black text-white hover:bg-stone-800 text-xs px-4 py-1.5 font-black uppercase ml-auto"
          >
            Cerrar Visor
          </button>
        </div>
      </div>
    </div>
  );
};
