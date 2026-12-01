# 📜 Registro de Cambios (CHANGELOG) — SQLab ES

Todos los cambios notables de **SQLab ES** se documentan en este archivo siguiendo el estándar [Semantic Versioning](https://semver.org/lang/es/).

---

## [v3.0.0] — 2026-12-01

### ✨ Agregado
- **Currículo 100% SQL (12 Casos Reales / 32 Pistas verificadas en SQLite WASM):**
  - **Caso #05 ampliado:** Teoría completa de `CREATE DATABASE`, tipos de datos y nueva pista de `FOREIGN KEY` y `CHECK`.
  - **Caso #09:** *El Historial Perdido del Hospital Central* (`LIKE`, `COALESCE`, `BETWEEN`, `IN`).
  - **Caso #10:** *Crisis en el Puerto de Carga Global* (`UNION ALL`, `CREATE VIEW`).
  - **Caso #11:** *Arquitecto de la Fintech NovaBank* (Diseño de BD desde cero, tipos de datos, `UNIQUE`, `CHECK`, `FOREIGN KEY`, relación 1:N con `JOIN` y `DROP TABLE IF EXISTS`).
  - **Caso #12:** *El Ataque al Banco Central (ACID)* (`BEGIN TRANSACTION`, `COMMIT` y auditoría integral `JOIN + GROUP BY + HAVING + ORDER BY + LIMIT`).
- **Visor de Esquema BD con Datos Completos (`SchemaViewerModal`):** Muestra estructura de columnas, `PK`, `NOT NULL`, código `CREATE TABLE` desplegable y todos los registros reales de cada tabla con selector `Todo / Datos / Estructura`.
- **Motor SQL Aislado (`sqlEngine.runCanonicalQuery`):** Validación en BD temporal limpia para retos DDL/DML multi-sentencia con actualización en vivo del Esquema BD.
- **8 Niveles de Rango** (hasta 4,200 XP) y **30 Medallas Reales** con disparadores automáticos en `useGameStore` y notificación toast al desbloquearlas.
- **Nueva pestaña en Manual SQL (`SqlIntroModal`):** `4. Crear BD, Tablas y Tipos` explicando DDL y tipos de datos SQL.
- Notas de versión detalladas en [`docs/RELEASE_v2.0.0.md`](docs/RELEASE_v2.0.0.md) y [`docs/RELEASE_v3.0.0.md`](docs/RELEASE_v3.0.0.md).

### 🐛 Corregido
- **Ranking (`AuthModal`):** Eliminados mensajes técnicos explícitos de infraestructura (`MySQL en Laragon / sqlab_es`) y eliminados usuarios hardcodeados que parpadeaban antes de cargar el servidor.
- **Header (`Header`):** Clic en el nombre de usuario registrado ahora abre el Perfil & Ranking en lugar del modal de Reinicio.
- **Layout Colapsable (`App`):** Corregido el conflicto Tailwind (`hidden` vs `lg:block`) al pulsar `◀ Ocultar Caso` para que el editor ocupe el 100% del ancho.
- **Visibilidad del Diploma:** Oculto en la Vista de Inicio pública; solo se desbloquea para usuarios registrados que completen el 100% de los 12 casos.
- **Modal de Caso Completado (`CaseCompletedModal`):** Contador dinámico de medallas (`ALL_BADGES.length`) y acceso directo al Examen Final al cerrar el Caso #12.

---

## [v2.0.0] — 2026-11-30

### ✨ Agregado
- **Modos de Juego Avanzados (`ModeSelectorBar`, `CaseModeModal`):** Clásico, Contrarreloj (`2x XP`), Detective Solitario (`+50% XP`) y Extremo (`2.5x XP`), con guardado de modo por expediente.
- **Auto-mayúsculas en vivo en Editor SQL (`SqlEditor`):** Capitalización automática de palabras clave SQL sin alterar strings ni comentarios, más botón `Limpiar`.
- **Manual "¿Qué es SQL?" (`SqlIntroModal`):** Guía completa de introducción al mundo SQL y casos reales de la industria.
- **Revelación de Solución Oficial (`SolutionRevealModal`):** Muestra la consulta canónica con penalización de `-70% XP`.
- **Notificaciones Flotantes (`XpToastNotification`):** Feedback animado de puntos ganados, bonos perdidos y protección contra reejecución.
- **Reinicio de Progreso (`ResetProgressModal`):** Reseteo completo a `0 XP` con confirmación escribiendo `REINICIAR`.
- **Examen Final y Diploma Oficial (`FinalExamModal`):** Prueba teórica + DDL/DML en vivo y generación de diploma HD en HTML5 Canvas descargable en PNG.
- **Landing Page Interactiva:** Mini-playground SQL clicable sin registro y tarjeta de bienvenida para usuarios logueados.
- **Persistencia de vista (`F5`) y botón `Salir` en Header.**
- **Carpeta `futuras-implementaciones/`** con especificación arquitectónica de evolución.

### 🐛 Corregido
- **Bug crítico de XP duplicado:** Bloqueo de ganancia repetida de XP y confeti al volver a ejecutar retos ya resueltos.
- Ocultamiento por defecto de la estructura SQL en pistas y modal proactivo de ayuda tras intentos fallidos.

---

## [v1.0.0] — 2026-11-29

### ✨ Agregado
- Lanzamiento inicial de **SQLab ES** en entorno local (Laragon + Apache + PHP 8/PDO + MySQL + SQLite WASM).
- Motor interactivo `sql.js` en navegador con validador Diff Engine y traducción de errores al español.
- Casos iniciales interactivos, sistema base de XP, rachas diarias, medallas, perfil y ranking.
