# 📜 Registro de Cambios (CHANGELOG) — SQLab ES

Todos los cambios notables de **SQLab ES** se documentan en este archivo siguiendo el estándar [Semantic Versioning](https://semver.org/lang/es/).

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
