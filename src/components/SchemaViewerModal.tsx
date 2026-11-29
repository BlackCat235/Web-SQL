import React from 'react';
import type { TableSchemaInfo } from '../types/sql';
import { X, Database, Key, Table } from 'lucide-react';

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
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-100">
      <div className="neo-box bg-white border-4 border-black w-full max-w-2xl max-h-[85vh] flex flex-col shadow-neo-lg">
        {/* Cabecera del Modal */}
        <div className="bg-neo-yellow border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-black" />
            <h3 className="font-black text-base uppercase tracking-tight text-black">
              Esquema de Base de Datos Activa
            </h3>
          </div>
          <button
            onClick={onClose}
            className="neo-btn bg-white hover:bg-stone-100 p-1.5 text-black"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lista de Tablas y Columnas */}
        <div className="p-4 overflow-y-auto space-y-4">
          {tables.length === 0 ? (
            <p className="text-sm font-bold text-stone-500 text-center py-6">
              No hay tablas cargadas actualmente.
            </p>
          ) : (
            tables.map((table) => (
              <div key={table.name} className="border-2 border-black bg-stone-50 p-3 shadow-neo-sm">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-black/20">
                  <div className="flex items-center gap-1.5">
                    <Table className="w-4 h-4 text-blue-600" />
                    <span className="font-mono font-black text-sm text-black">
                      {table.name}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold bg-white border border-black px-2 py-0.5">
                    {table.rowCount} registros
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {table.columns.map((col) => (
                    <div
                      key={col.name}
                      className="flex items-center justify-between bg-white border border-stone-300 p-1.5 font-mono"
                    >
                      <div className="flex items-center gap-1">
                        {col.pk === 1 && (
                          <span title="Primary Key">
                            <Key className="w-3 h-3 text-amber-500 fill-amber-400 shrink-0" />
                          </span>
                        )}
                        <span className="font-bold text-stone-900">{col.name}</span>
                      </div>
                      <span className="text-[10px] font-bold text-stone-500 uppercase bg-stone-100 px-1">
                        {col.type || 'TEXT'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pie del modal */}
        <div className="bg-stone-100 border-t-2 border-black p-3 text-right">
          <button
            onClick={onClose}
            className="neo-btn bg-black text-white hover:bg-stone-800 text-xs px-4 py-1.5 font-black uppercase"
          >
            Cerrar Visor
          </button>
        </div>
      </div>
    </div>
  );
};
