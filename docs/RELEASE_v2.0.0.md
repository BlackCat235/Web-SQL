# 🚀 SQLab ES — Notas de la Versión v2.0.0

**Fecha de lanzamiento:** 2026-11-30  
**Tipo de versión:** Mayor (Gamificación Avanzada, Modos de Juego, Examen Final & Mejoras UX/UI)

---

## ✨ Novedades Principales en v2.0.0

### 1. Modos de Juego Avanzados por Expediente
Se incorporó la barra `ModeSelectorBar` y el modal `CaseModeModal` para configurar el estilo de juego por caso o de forma global:
- **🎮 Clásico:** Aprendizaje guiado estándar con bono de **+25 XP** al resolver sin pistas.
- **⏱️ Contrarreloj (`2x XP`):** Temporizador regresivo dinámico con barra de tensión y alertas visuales.
- **🕵️ Detective Solitario (`+50% XP`):** Sin pistas ni estructura de sintaxis visible.
- **⚡ Casos Extremos (`2.5x XP`):** Desafíos de alto rendimiento con validación de latencia de ejecución (`<= 10 ms`).

### 2. Editor SQL Inteligente (`SqlEditor`)
- **Auto-mayúsculas en vivo:** Convierte automáticamente palabras clave de SQL (`select` → `SELECT`, `from` → `FROM`, `where` → `WHERE`, `join` → `JOIN`, etc.) mientras escribes, respetando comentarios (`--`) y textos entre comillas simples (`'...'`).
- **Botón `Limpiar`:** Permite vaciar el lienzo del editor por completo además del botón `Restablecer`.
- **Autocompletado SQLite en mayúsculas** mediante `@codemirror/lang-sql`.

### 3. Sistema de Puntuación Justo y Feedback Visual
- **Protección contra XP duplicado:** Reejecutar un reto ya completado otorga `+0 XP` sin disparar confeti repetido ni inflar el puntaje.
- **Revelación de Solución Oficial (`SolutionRevealModal`):** Permite consultar y cargar la sentencia canónica con una advertencia y penalización del **-70% XP**.
- **Notificaciones Flotantes (`XpToastNotification`):** Toasts animados Neo-Brutalistas al ganar XP, perder bonos por pistas, usar solución oficial o revalidar retos completados.
- **Reinicio de Cuenta (`ResetProgressModal`):** Opción segura de reinicio a `0 XP` exigiendo escribir `REINICIAR` en mayúsculas.

### 4. Experiencia de Usuario (Campus y Vista Inicio)
- **Persistencia de vista ante `F5`:** Recargar el navegador en el Campus mantiene al estudiante dentro del Campus.
- **Botón directo `Salir` en Header** para cierre de sesión inmediato.
- **Panel de caso colapsable** (`◀ Ocultar Caso` / `▶ Ver Caso`) y distintivo `🏆 Modo [MODO]` en casos concluidos (`ZeigarnikBanner`).
- **Manual Interactivo "¿Qué es SQL?" (`SqlIntroModal`):** Introducción completa sobre qué es SQL, su historia, aplicaciones reales (Spotify, Uber, Amazon, Banca) y ruta formativa.
- **Landing Page Interactiva:** Mini-playground en vivo con 3 consultas clicables sin registro y tarjeta personalizada de bienvenida para detectives con sesión activa.

### 5. Examen Final y Certificación Oficial (`FinalExamModal`)
- Evaluación en fases: test teórico (Verdadero/Falso y alternativas con feedback) + prueba práctica DDL/DML en vivo contra SQLite WASM.
- Generación de **Diploma Oficial HD (1600×1130 px)** en HTML5 Canvas con sello lacrado digital, código de verificación único y descarga directa en PNG.
- Carpeta `futuras-implementaciones/` con la hoja de ruta técnica del proyecto.
