# 🚀 SQLab ES — Notas de la Versión v3.0.0

**Fecha de lanzamiento:** 2026-12-01  
**Tipo de versión:** Mayor (Currículo 100% SQL: 12 Casos Reales, Visor BD con Datos Completos, 8 Niveles, 30 Medallas & Correcciones QA)

---

## 🐛 Correcciones Críticas de QA

1. **Ranking Limpio y Sin Parpadeo (`AuthModal.tsx`):**
   - Se eliminaron todos los mensajes internos de infraestructura (`MySQL en Laragon`, `Base de datos: sqlab_es`) sustituyéndolos por mensajes profesionales de usuario final (`Ranking global actualizado en tiempo real.`).
   - Se removió la lista de usuarios ficticios hardcodeados (`FALLBACK_LEADERBOARD`) que aparecía durante un segundo antes de recibir la respuesta del servidor; ahora se muestra un spinner limpio de carga.
2. **Botón de Usuario en Header (`Header.tsx`):**
   - Al hacer clic en la píldora verde del usuario registrado se abre correctamente el **Centro del Investigador SQL** (Perfil & Ranking). El modal de reinicio queda exclusivamente asignado al botón `Reiniciar`.
3. **Colapso de Columna de Caso (`App.tsx`):**
   - Se corrigió el conflicto de clases responsive (`hidden` vs `lg:block`) al pulsar `◀ Ocultar Caso`. Ahora el Editor SQL y la Tabla de Resultados se expanden limpiamente al 100% del ancho de pantalla.
4. **Visibilidad Estricta del Diploma (`App.tsx`, `Header.tsx`, `LandingPage.tsx`, `CaseCompletedModal.tsx`):**
   - Se eliminó el botón público de *Examen Final & Diploma* de la Vista de Inicio.
   - El acceso al examen y certificado ahora solo se desbloquea cuando un **usuario registrado** completa el **100% de los casos** del campus.

---

## ✨ Nuevas Funcionalidades en v3.0.0

### 1. Visor de Esquema BD con Datos Completos (`SchemaViewerModal.tsx`, `sqlEngine.ts`)
- Muestra la **estructura completa** de cada tabla (nombre, tipo de dato, `PRIMARY KEY`, `NOT NULL`), un botón desplegable **`Ver CREATE TABLE`** con el SQL DDL exacto, y una **tabla interactiva con todos los registros reales** cargados en memoria.
- Filtros rápidos en el visor: **`Todo`** (Estructura + Datos), **`Datos`** y **`Estructura`**.
- **Motor SQL Aislado (`runCanonicalQuery`):** Ejecuta validaciones sobre instancias limpias en memoria evitando colisiones en retos DDL/DML (`CREATE TABLE`, `ALTER TABLE`, `INSERT`, `UPDATE`, `DELETE`, `CREATE VIEW`, `DROP TABLE`, `BEGIN/COMMIT`) y refresca el visor automáticamente tras cada consulta.

### 2. Currículo 100% SQL — 12 Casos Reales (32 Pistas Verificadas)
Se amplía de 8 a **12 expedientes** cubriendo todas las ramas del estándar SQL (**DQL, DML, DDL, Vistas, Conjuntos y TCL/ACID**):
- **Caso #05 (Ampliado):** Nueva pista `reto-05-03` de restricciones relacionales (`FOREIGN KEY`, `REFERENCES`, `CHECK`) y teoría completa de `CREATE DATABASE`, `CREATE TABLE` y tipos de datos SQL.
- **Caso #09 *(Nuevo)* — El Historial Perdido del Hospital Central:** `LIKE`, `COALESCE()`, `BETWEEN`, `IN` y filtros por fechas ISO.
- **Caso #10 *(Nuevo)* — Crisis en el Puerto de Carga Global:** Consolidación vertical con `UNION ALL` y creación de vistas con `CREATE VIEW`.
- **Caso #11 *(Nuevo)* — Arquitecto de la Fintech NovaBank:** Diseño completo de base de datos desde cero (`CREATE DATABASE` conceptual, tipos de datos, `PRIMARY KEY`, `UNIQUE`, `CHECK`, `FOREIGN KEY`, relaciones 1:N con `INSERT` + `INNER JOIN` y limpieza con `DROP TABLE IF EXISTS`).
- **Caso #12 *(Nuevo)* — El Ataque al Banco Central (ACID):** Transacciones atómicas (`BEGIN TRANSACTION`, `UPDATE`, `COMMIT`) y auditoría ejecutiva integral (`INNER JOIN + GROUP BY + HAVING + ORDER BY + LIMIT`).

### 3. Manual SQL Ampliado (`SqlIntroModal.tsx`)
- Nueva pestaña **`4. Crear BD, Tablas y Tipos`** con ejemplo paso a paso de `CREATE DATABASE`, `USE`, `CREATE TABLE` y guía visual de tipos de datos (`INTEGER/INT`, `TEXT/VARCHAR`, `REAL/DECIMAL`, `DATE/TIMESTAMP`, `BOOLEAN`, `FOREIGN KEY`).

### 4. Progresión Rebalanceada: 8 Niveles y 30 Medallas (`badges.ts`, `useGameStore.ts`)
- **8 Niveles de Rango** desde *Nivel 1: Novato de Consultas (0 XP)* hasta *Nivel 8: Gran DBA Legendario (4,200 XP)*.
- **30 Medallas Reales** con disparadores automáticos para cada caso, cada cláusula clave, cada modo de juego y la insignia **`🎓 Graduado 100% SQL`**, con notificación toast instantánea al desbloquearlas.
