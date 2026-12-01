# 🎓 Especificación Técnica: Examen Final y Diploma de Certificación SQLab ES

> **Estado:** Planificado para la siguiente versión mayor (v2.1 / v3.0)  
> **Requisito previo:** Haber completado satisfactoriamente los 8 Casos de Investigación en el Campus.

---

## 1. 🎯 Objetivos de la Evaluación

1. **Demostrar dominio integral:** El alumno pasa de ser un consumidor de datos a un **arquitecto y analista relacional completo**.
2. **Evaluación 360°:** Combina diseño de esquemas (DDL), manipulación e integridad de datos (DML), análisis forense (SQL complejo) y comprensión de fundamentos (teoría V/F y alternativas).
3. **Recompensa tangible:** Emisión de un **Diploma Oficial Verificable** descargable que el alumno puede adjuntar en su CV, portfolio de GitHub o LinkedIn.

---

## 2. 🏗️ Estructura del Examen Final

El examen se divide en **3 fases secuenciales**:

```mermaid
flowchart TD
    A["Requisito: 8 Casos Cerrados"] --> B["Fase 1: Creación de BD desde Cero (DDL & DML)"]
    B --> C["Fase 2: Test Teórico-Conceptual (V/F y Alternativas)"]
    C --> D["Fase 3: Consulta Forense Definitiva (El Gran Enigma)"]
    D --> E{"Puntaje >= 80%"}
    E -- Sí --> F["🎉 Emisión de Diploma de Certificación Oficial"]
    E -- No --> G["Revisión de Errores y Opción de Reintento"]
```

---

## 3. 📂 Fase 1: Creación de una Base de Datos Ficticia en Caso Real

### Caso Narrativo: *«La Infraestructura Clandestina de ChronoBank»*
El alumno recibe una consola en blanco con una base de datos SQLite WASM vacía. Debe fundar la arquitectura relacional ejecutando sus sentencias SQL:

### Consignas Evaluadas:
1. **Crear tabla `cuentas`**:
   - `id INTEGER PRIMARY KEY`
   - `titular TEXT NOT NULL`
   - `saldo REAL NOT NULL CHECK(saldo >= 0)` (Restricción de saldo no negativo)
   - `creado_en TEXT DEFAULT CURRENT_TIMESTAMP`
2. **Crear tabla `transferencias`**:
   - `id INTEGER PRIMARY KEY`
   - `cuenta_origen_id INTEGER NOT NULL`
   - `cuenta_destino_id INTEGER NOT NULL`
   - `monto REAL NOT NULL CHECK(monto > 0)`
   - `FOREIGN KEY (cuenta_origen_id) REFERENCES cuentas(id)`
   - `FOREIGN KEY (cuenta_destino_id) REFERENCES cuentas(id)`
3. **Poblar datos simulados (DML)**:
   - Insertar 4 cuentas ficticias.
   - Insertar al menos 6 transacciones entre ellas.
4. **Validación automática**:
   - El motor comprueba que las restricciones `FOREIGN KEY` y `CHECK` fallen cuando deben fallar y admitan las operaciones válidas.

---

## 4. 🧠 Fase 2: Banco de Preguntas Teórico-Conceptuales

### A. Preguntas de Verdadero o Falso (V/F)

| # | Enunciado | Respuesta | Explicación Técnica |
|---|-----------|-----------|---------------------|
| 1 | *«Una clave foránea (FOREIGN KEY) jamás puede admitir valores NULL».* | **FALSO** | Una clave foránea puede ser NULL si la relación es opcional (ej. un empleado que aún no tiene departamento asignado), a menos que tenga explícitamente `NOT NULL`. |
| 2 | *«La cláusula WHERE se evalúa antes de GROUP BY, mientras que HAVING se evalúa después».* | **VERDADERO** | WHERE filtra filas individuales antes de agrupar; HAVING filtra los grupos consolidados por funciones agregadas. |
| 3 | *«Al ejecutar `DELETE FROM tabla` sin la cláusula WHERE, el motor pide confirmación por seguridad».* | **FALSO** | En SQL puro, el motor ejecuta la sentencia de inmediato y borra todas las filas de la tabla sin pedir confirmación. |
| 4 | *«Las funciones de ventana (Window Functions) colapsan filas igual que GROUP BY».* | **FALSO** | A diferencia de GROUP BY, las Window Functions calculan particiones manteniendo cada fila devuelta intacta. |
| 5 | *«La condición `columna = NULL` es la forma correcta de encontrar valores vacíos en SQL».* | **FALSO** | En SQL, `NULL` representa lo desconocido. La única forma válida es `IS NULL` o `IS NOT NULL`. |

---

### B. Preguntas de Selección Múltiple con Casos Reales

#### Pregunta 1: Rendimiento y Cardinalidad
> **Caso:** La tabla `pedidos` tiene 10,000,000 de filas. Quieres saber cuántos pedidos se hicieron en el año 2026 en la ciudad de 'Madrid'. ¿Cuál es la estrategia más eficiente?
- A) Usar `SELECT *` y filtrar en JavaScript en el navegador.
- B) Crear un índice compuesto `CREATE INDEX idx_pedidos_ciudad_fecha ON pedidos(ciudad, fecha);` y consultar con `SELECT COUNT(*) FROM pedidos WHERE ciudad = 'Madrid' AND fecha LIKE '2026%';`. **(Correcta ✅)**
- C) Usar `CROSS JOIN` con la tabla clientes.
- D) Usar un `GROUP BY ciudad` sin cláusula WHERE.

#### Pregunta 2: Relaciones Relacionales
> **Caso:** Necesitamos un reporte de todos los clientes registrados, incluyendo a los que **nunca han comprado nada**, mostrando sus compras vacías como NULL. ¿Qué tipo de JOIN debemos aplicar?
- A) `INNER JOIN`
- B) `RIGHT JOIN`
- C) `LEFT JOIN` **(Correcta ✅)**
- D) `FULL OUTER CROSS JOIN`

#### Pregunta 3: Lógica Condicional en Reportes
> **Caso:** Para un informe de morosidad, se requiere etiquetar a los usuarios con deuda > 1000 como 'Moroso' y el resto como 'Al Día'. ¿Qué estructura SQL debe usarse en el SELECT?
- A) `IF (deuda > 1000) THEN ...`
- B) `CASE WHEN deuda > 1000 THEN 'Moroso' ELSE 'Al Día' END` **(Correcta ✅)**
- C) `SWITCH DEUDA WHEN 1000 ...`
- D) `WHERE deuda > 1000`

---

## 5. 🔍 Fase 3: El Gran Desafío Forense Definitivo

El alumno debe formular una consulta de alta dificultad que combine:
- Un `WITH (CTE)` para pre-filtrar transacciones sospechosas.
- Un `INNER JOIN` con los titulares de cuenta.
- Una función analítica de ventana: `DENSE_RANK() OVER (PARTITION BY pais ORDER BY volumen_total DESC)`.
- Restricción de tiempo de ejecución estricta: `< 15ms`.

---

## 6. 📜 El Diploma Oficial de Certificación

Al alcanzar un puntaje global **igual o superior al 80% (80/100 pts)**, se desbloquea la pantalla de acreditación:

### Atributos del Certificado:
- **Título de la Certificación:** *«Detective Maestro de Bases de Datos Relacionales y SQL Forense»*.
- **Nombre del Alumno:** Nombre de usuario registrado en SQLab ES.
- **Fecha de Emisión:** Fecha y hora exacta de aprobación del examen.
- **Rango Alcanzado:** *Nivel 6: Gran DBA Legendario*.
- **Código Criptográfico Único:** Hash SHA-256 (ej: `sqlab-cert-8f92b7c4d1...`) generado a partir del nombre, fecha y nota.
- **Estilo Visual:**
  - Marco Neo-Brutalista con fondo crema/dorado.
  - Sello oficial de lacre digital en color carmesí/oro.
  - Firma digital de validación: *«Comité de Arquitectura de Datos — SQLab ES»*.

### Opciones de Exportación:
- **Descargar en PNG HD:** Renderizado en `HTML5 Canvas` a 300 DPI listo para imprimir o publicar en redes.
- **Descargar en PDF:** Documento vectorial imprimible.
- **Copiar enlace de verificación:** `https://sqlab.es/verificar?id=...` para validadores y reclutadores.

---

## 7. 🛠️ Hoja de Ruta de Implementación Técnica (v2.1)

1. Crear componente `src/components/FinalExamModal.tsx`.
2. Crear estructura de datos `src/data/examQuestions.ts` con el banco de preguntas aleatorizadas.
3. Crear evaluador de DDL en `src/engine/examEngine.ts`.
4. Crear renderizador de certificado con Canvas en `src/components/CertificateRenderer.tsx`.
5. Persistir estado del diploma en `useGameStore.ts` (`isCertified: boolean`, `certificateHash: string`).
