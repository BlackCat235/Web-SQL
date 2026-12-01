export type SqlPrimitive = string | number | boolean | null | Uint8Array;

export interface QueryResult {
  columns: string[];
  values: any[][];
  rowCount: number;
  executionTimeMs: number;
}

export interface TableColumnInfo {
  cid: number;
  name: string;
  type: string;
  notnull: number;
  dflt_value: any;
  pk: number;
}

export interface TableSchemaInfo {
  name: string;
  sql: string;
  columns: TableColumnInfo[];
  rowCount: number;
  rows?: {
    columns: string[];
    values: any[][];
  };
}

export interface ValidationResult {
  success: boolean;
  message: string;
  hint?: string;
  diffDetails?: {
    expectedRowCount?: number;
    actualRowCount?: number;
    missingColumns?: string[];
    extraColumns?: string[];
    mismatchedOrder?: boolean;
  };
}

export type WorkerRequestPayload =
  | { type: 'INIT'; wasmUrl?: string }
  | { type: 'LOAD_SCHEMA'; schemaSql: string }
  | { type: 'EXECUTE'; sql: string }
  | { type: 'GET_SCHEMA' }
  | { type: 'RESET' };

export type WorkerRequest = WorkerRequestPayload & { id: string };

export type WorkerResponse =
  | { id: string; type: 'INIT_SUCCESS' }
  | { id: string; type: 'LOAD_SCHEMA_SUCCESS' }
  | { id: string; type: 'EXECUTE_SUCCESS'; result: QueryResult }
  | { id: string; type: 'GET_SCHEMA_SUCCESS'; tables: TableSchemaInfo[] }
  | { id: string; type: 'RESET_SUCCESS' }
  | { id: string; type: 'ERROR'; error: string; rawError?: string };
