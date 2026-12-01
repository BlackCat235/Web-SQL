import initSqlJsModule from 'sql.js';
import type { Database, SqlJsStatic } from 'sql.js';
import sqlWasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import type { QueryResult, TableSchemaInfo, TableColumnInfo, ValidationResult } from '../types/sql';

// Compatibilidad total con empaquetadores ES Module y CommonJS
const initSqlJs = typeof initSqlJsModule === 'function'
  ? initSqlJsModule
  : (initSqlJsModule as any)?.default || initSqlJsModule;

function translateSqliteError(errStr: string): string {
  if (errStr.includes('no such table:')) {
    const table = errStr.split('no such table:')[1]?.trim();
    return `La tabla '${table}' no existe en la base de datos actual. Revisa el botón 'Esquema BD' para ver las tablas disponibles.`;
  }
  if (errStr.includes('no such column:')) {
    const col = errStr.split('no such column:')[1]?.trim();
    const commonTables = ['artistas', 'canciones', 'libros', 'autores', 'clientes', 'pedidos'];
    if (commonTables.includes(col.toLowerCase())) {
      return `La columna '${col}' no existe porque '${col}' es el nombre de una tabla, no de una columna. En SELECT y GROUP BY debes indicar columnas (como 'artista_id'). Revisa el 'Esquema BD' arriba.`;
    }
    return `La columna '${col}' no existe o está mal escrita. Revisa el visor de 'Esquema BD' para ver los nombres exactos de los campos.`;
  }
  if (errStr.includes('syntax error')) {
    return `Error de sintaxis SQL en tu consulta: revisa comas, paréntesis o palabras reservadas. Detalle: ${errStr}`;
  }
  if (errStr.includes('UNIQUE constraint failed')) {
    return `Violación de restricción única (UNIQUE): ya existe un registro con esos datos clave.`;
  }
  if (errStr.includes('FOREIGN KEY constraint failed')) {
    return `Error de clave foránea (FOREIGN KEY): el registro relacionado no existe.`;
  }
  if (errStr.includes('NOT NULL constraint failed')) {
    return `No se puede dejar en blanco (NULL) un campo obligatorio.`;
  }
  return `Error de base de datos: ${errStr}`;
}

class SqlEngine {
  private SQL: SqlJsStatic | null = null;
  private db: Database | null = null;
  private currentSchemaSql: string = '';
  private initPromise: Promise<void> | null = null;

  public init(): Promise<void> {
    if (this.SQL && this.db) {
      return Promise.resolve();
    }
    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = (async () => {
      try {
        // Carga directa del binario WASM mediante fetch para máxima compatibilidad
        const wasmResponse = await fetch(sqlWasmUrl);
        if (!wasmResponse.ok) {
          throw new Error(`No se pudo descargar el binario WASM (HTTP ${wasmResponse.status})`);
        }
        const wasmBinary = await wasmResponse.arrayBuffer();

        const sqlLib = await initSqlJs({ wasmBinary });
        this.SQL = sqlLib;
        this.db = new sqlLib.Database();
      } catch (err: any) {
        this.initPromise = null;
        console.error('Error inicializando SQLite WASM:', err);
        throw new Error(`Error iniciando motor SQL: ${err.message || String(err)}`);
      }
    })();

    return this.initPromise;
  }

  public async loadSchema(schemaSql: string): Promise<void> {
    await this.init();
    if (!this.SQL) throw new Error('Motor SQL no inicializado');

    if (this.db) {
      try { this.db.close(); } catch {}
    }

    this.db = new this.SQL.Database();
    this.currentSchemaSql = schemaSql;

    if (schemaSql.trim()) {
      try {
        this.db.run(schemaSql);
      } catch (err: any) {
        throw new Error(translateSqliteError(err.message || String(err)));
      }
    }
  }

  public async runQuery(sql: string): Promise<QueryResult> {
    await this.init();
    if (!this.db) {
      throw new Error('La base de datos no está inicializada.');
    }

    const startTime = performance.now();
    let rawResults: any[] = [];

    try {
      rawResults = this.db.exec(sql);
    } catch (err: any) {
      const friendly = translateSqliteError(err.message || String(err));
      throw new Error(friendly);
    }

    const endTime = performance.now();
    const executionTimeMs = Math.round((endTime - startTime) * 100) / 100;

    if (rawResults.length === 0) {
      return {
        columns: [],
        values: [],
        rowCount: 0,
        executionTimeMs
      };
    }

    // Tomar el último result set para soportar scripts multi-sentencia (ej. CREATE/INSERT/UPDATE + SELECT)
    const lastSet = rawResults[rawResults.length - 1];
    return {
      columns: lastSet.columns,
      values: lastSet.values,
      rowCount: lastSet.values.length,
      executionTimeMs
    };
  }

  /**
   * Ejecuta una consulta canónica en una base de datos temporal limpia
   * a partir del esquema original del módulo, evitando conflictos en retos DDL/DML.
   */
  public async runCanonicalQuery(canonicalSql: string): Promise<QueryResult> {
    await this.init();
    if (!this.SQL) {
      throw new Error('Motor SQL no inicializado.');
    }

    const tempDb = new this.SQL.Database();
    try {
      if (this.currentSchemaSql.trim()) {
        tempDb.run(this.currentSchemaSql);
      }
      const startTime = performance.now();
      const rawResults = tempDb.exec(canonicalSql);
      const endTime = performance.now();
      const executionTimeMs = Math.round((endTime - startTime) * 100) / 100;

      if (rawResults.length === 0) {
        return {
          columns: [],
          values: [],
          rowCount: 0,
          executionTimeMs
        };
      }

      const lastSet = rawResults[rawResults.length - 1];
      return {
        columns: lastSet.columns,
        values: lastSet.values,
        rowCount: lastSet.values.length,
        executionTimeMs
      };
    } finally {
      try { tempDb.close(); } catch {}
    }
  }

  public async resetDatabase(): Promise<void> {
    await this.loadSchema(this.currentSchemaSql);
  }

  public async getSchema(): Promise<TableSchemaInfo[]> {
    await this.init();
    if (!this.db) return [];

    const tablesResult = this.db.exec(
      "SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;"
    );

    const tables: TableSchemaInfo[] = [];

    if (tablesResult.length > 0) {
      const tableRows = tablesResult[0].values;
      for (const row of tableRows) {
        const tableName = String(row[0]);
        const createSql = String(row[1] || '');

        const columnsResult = this.db.exec(`PRAGMA table_info("${tableName}");`);
        const columns: TableColumnInfo[] = [];
        if (columnsResult.length > 0) {
          for (const colRow of columnsResult[0].values) {
            columns.push({
              cid: Number(colRow[0]),
              name: String(colRow[1]),
              type: String(colRow[2]),
              notnull: Number(colRow[3]),
              dflt_value: colRow[4],
              pk: Number(colRow[5]),
            });
          }
        }

        let rowCount = 0;
        let previewRows: { columns: string[]; values: any[][] } = {
          columns: columns.map(c => c.name),
          values: []
        };
        try {
          const countRes = this.db.exec(`SELECT COUNT(*) FROM "${tableName}";`);
          if (countRes.length > 0 && countRes[0].values.length > 0) {
            rowCount = Number(countRes[0].values[0][0]);
          }
          const dataRes = this.db.exec(`SELECT * FROM "${tableName}" LIMIT 100;`);
          if (dataRes.length > 0) {
            previewRows = {
              columns: dataRes[0].columns,
              values: dataRes[0].values
            };
          }
        } catch {
          rowCount = 0;
        }

        tables.push({
          name: tableName,
          sql: createSql,
          columns,
          rowCount,
          rows: previewRows
        });
      }
    }

    return tables;
  }

  public validate(
    userResult: QueryResult,
    expectedResult: QueryResult,
    userSql: string,
    options?: {
      requiredKeywords?: string[];
      strictOrder?: boolean;
    }
  ): ValidationResult {
    // 1. Verificar palabras clave obligatorias si el desafío lo exige
    if (options?.requiredKeywords && options.requiredKeywords.length > 0) {
      const upperSql = userSql.toUpperCase();
      for (const kw of options.requiredKeywords) {
        if (!upperSql.includes(kw.toUpperCase())) {
          return {
            success: false,
            message: `¡Casi! Tu consulta debe utilizar la cláusula '${kw}'.`,
            hint: `Asegúrate de incorporar '${kw}' en tu solución como pide el objetivo del caso.`
          };
        }
      }
    }

    // 2. Verificar columnas
    const normCols = (cols: string[]) => cols.map(c => c.trim().toLowerCase());
    const userCols = normCols(userResult.columns);
    const expCols = normCols(expectedResult.columns);

    const missingColumns = expCols.filter(col => !userCols.includes(col));
    const extraColumns = userCols.filter(col => !expCols.includes(col));

    // Diagnóstico inteligente: ¿El usuario usó 'AND' para separar columnas en SELECT?
    const hasAndInColumns = userCols.some(c => c.includes(' and ')) || /\bselect\b[\s\S]*?\band\b[\s\S]*?\bfrom\b/i.test(userSql);
    if (hasAndInColumns && missingColumns.length > 0) {
      return {
        success: false,
        message: `Error de sintaxis: las columnas en SELECT no se separan con 'AND'.`,
        hint: `En SQL, las columnas que deseas mostrar se separan ÚNICAMENTE con comas (,). Ejemplo: SELECT titulo, precio, stock FROM libros. La palabra 'AND' solo se utiliza en la cláusula WHERE para combinar filtros.`,
        diffDetails: { missingColumns, extraColumns }
      };
    }

    if (missingColumns.length > 0) {
      const requiresAlias = options?.requiredKeywords?.some(k => k.toUpperCase() === 'AS');
      const hintText = requiresAlias
        ? `Se esperaba encontrar las columnas: ${missingColumns.join(', ')}. Verifica haber renombrado tus columnas calculadas usando 'AS'.`
        : `Se esperaba encontrar las columnas: ${missingColumns.join(', ')}. Asegúrate de escribir los nombres exactos separados por comas (,).`;

      return {
        success: false,
        message: `Faltan columnas requeridas en el resultado.`,
        hint: hintText,
        diffDetails: { missingColumns, extraColumns }
      };
    }

    // 3. Verificar cantidad de filas
    if (userResult.rowCount !== expectedResult.rowCount) {
      return {
        success: false,
        message: `La cantidad de filas devueltas no coincide con la esperada.`,
        hint: `Tu consulta devolvió ${userResult.rowCount} fila(s), pero el caso requiere exactamente ${expectedResult.rowCount} fila(s). Revisa las condiciones de tu WHERE o JOIN.`,
        diffDetails: {
          expectedRowCount: expectedResult.rowCount,
          actualRowCount: userResult.rowCount
        }
      };
    }

    // 4. Comparar contenido de filas
    const serializeRow = (row: any[]) => row.map(v => (v === null ? 'NULL' : String(v).trim().toLowerCase())).join('|||');

    if (options?.strictOrder) {
      for (let i = 0; i < userResult.values.length; i++) {
        const userRowStr = serializeRow(userResult.values[i]);
        const expRowStr = serializeRow(expectedResult.values[i]);
        if (userRowStr !== expRowStr) {
          return {
            success: false,
            message: `El orden de las filas no coincide con lo solicitado.`,
            hint: `Recuerda aplicar la cláusula 'ORDER BY' correspondiente para ordenar el resultado exactamente como se pide.`,
            diffDetails: { mismatchedOrder: true }
          };
        }
      }
    } else {
      const expSet = new Set(expectedResult.values.map(serializeRow));
      for (const row of userResult.values) {
        const rowStr = serializeRow(row);
        if (!expSet.has(rowStr)) {
          return {
            success: false,
            message: `Los datos devueltos contienen registros que no corresponden a la respuesta correcta.`,
            hint: `Revisa los filtros y operaciones lógicas aplicadas.`
          };
        }
      }
    }

    return {
      success: true,
      message: '¡Excelente trabajo! Has resuelto el caso correctamente.'
    };
  }
}

export const sqlEngine = new SqlEngine();
