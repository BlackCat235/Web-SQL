# ⚡ SQLab ES — Plataforma Interactiva de SQL en Español (v3.0.0)

<p align="center">
  <img src="public/favicon.svg" width="100" alt="SQLab ES Logo" />
</p>

<p align="center">
  <strong>Aprende el 100% de SQL desde cero hasta Gran DBA resolviendo 12 casos de investigación reales con motor interactivo en tiempo real.</strong>
</p>

<p align="center">
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/Versi%C3%B3n-v3.0.0-FFE600?style=for-the-badge&logoColor=black&labelColor=black" alt="Version"></a>
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/Licencia-C%C3%B3digo%20Visible%20%2F%20Sin%20Modificaciones-00F0FF?style=for-the-badge&logoColor=black&labelColor=black" alt="Licencia"></a>
  <a href="https://github.com/BlackCat235/Web-SQL"><img src="https://img.shields.io/badge/Modo-Entorno%20Local%20(Laragon)-22C55E?style=for-the-badge&logoColor=black&labelColor=black" alt="Modo Local"></a>
  <a href="https://github.com/BlackCat235/Web-SQL"><img src="https://img.shields.io/badge/Espa%C3%B1ol-100%25-FF3366?style=for-the-badge&logoColor=black&labelColor=black" alt="Español"></a>
</p>

---

## 📋 Historial de Versiones

- **v3.0.0 (Actual):** Currículo 100% SQL (**12 casos reales / 32 pistas**), Visor de Esquema BD con **datos completos** en vivo, **8 niveles**, **30 medallas** automáticas, motor aislado para DDL/DML y correcciones QA. Ver [`docs/RELEASE_v3.0.0.md`](docs/RELEASE_v3.0.0.md).
- **v2.0.0:** Modos de juego avanzados (Clásico, Contrarreloj `2x XP`, Solitario `+50% XP`, Extremo `2.5x XP`), auto-mayúsculas SQL, Manual "¿Qué es SQL?", solución oficial penalizada, toasts de XP, reinicio de cuenta y Examen Final con Diploma HD en Canvas. Ver [`docs/RELEASE_v2.0.0.md`](docs/RELEASE_v2.0.0.md).
- **v1.0.0:** Lanzamiento inicial local con SQLite WASM + Laragon (PHP/MySQL). Ver [`CHANGELOG.md`](CHANGELOG.md).

---

## 📌 Modalidad del Proyecto: Uso en Entorno Local

> [!IMPORTANT]
> **SQLab ES está diseñado para ejecutarse en un entorno local** mediante **Laragon** (o cualquier stack con Apache, PHP 8+ y MySQL 8+ / MariaDB).  
> 
> Las consultas SQL prácticas (DQL, DML, DDL, Vistas y Transacciones ACID) se resuelven en el cliente mediante **SQLite WebAssembly (WASM)** directamente en la memoria del navegador, mientras que la autenticación de usuarios, el progreso y el Ranking Global se sincronizan con la base de datos local.

---

## 🎯 ¿Qué es SQLab ES?

**SQLab ES** rompe con los tutoriales teóricos aburridos. Aquí los alumnos asumen el papel de **Detectives y Arquitectos de Bases de Datos**, resolviendo expedientes reales:
- **100% del Estándar SQL:** Desde tu primer `SELECT` hasta diseñar bases de datos completas desde cero (`CREATE DATABASE` / `CREATE TABLE`, tipos de datos, `PRIMARY KEY`, `FOREIGN KEY`, `CHECK`, `UNIQUE`, `DROP TABLE`), vistas (`CREATE VIEW`), funciones de ventana (`ROW_NUMBER`, `LAG`), índices (`CREATE INDEX`) y transacciones ACID (`BEGIN TRANSACTION / COMMIT`).
- **Visor de Esquema BD en Vivo con Datos Completos:** Inspecciona columnas, tipos de datos, `PK`, `NOT NULL`, la sentencia `CREATE TABLE` y todos los registros reales de cada tabla.
- **4 Modos de Juego:** Clásico, Contrarreloj (`2x XP`), Detective Solitario (`+50% XP`) y Extremo (`2.5x XP`).
- **Gamificación Profunda:** **8 niveles de rango** (hasta *Gran DBA Legendario* con 4,200 XP), **30 medallas reales**, rachas diarias y **Examen Final con Diploma HD** desbloqueable al completar el 100% de los casos como usuario registrado.

---

## 📚 Expedientes de Investigación (12 Casos Reales • 32 Pistas)

| # | Expediente / Caso | Conceptos SQL Clave | Acceso |
|---|---|---|---|
| **01** | **El Enigma de la Librería Fantasma** | `SELECT`, columnas, `WHERE`, `AND`, `ORDER BY` | **Demo Pública** |
| **02** | **La Fuga de Métricas en el Streaming** | `COUNT`, `SUM`, `GROUP BY`, `HAVING` | Usuario Registrado |
| **03** | **El Vínculo Perdido del E-Commerce** | `INNER JOIN`, `LEFT JOIN`, valores `NULL` | Usuario Registrado |
| **04** | **La Auditoría del Inventario en Quiebra** | **DML:** `INSERT INTO`, `UPDATE ... WHERE`, `DELETE ... WHERE` | Usuario Registrado |
| **05** | **La Red Social en Escala** | **DDL:** `CREATE DATABASE` (guía), `CREATE TABLE`, tipos de datos, `ALTER TABLE`, `CHECK`, `FOREIGN KEY` | Usuario Registrado |
| **06** | **El Organigrama Corporativo Secreto** | Subconsultas escalares y CTEs (`WITH ... AS`) | Usuario Registrado |
| **07** | **El Fraude en la Bolsa de Valores** | Window Functions: `ROW_NUMBER() OVER(PARTITION BY ...)`, `LAG()` | Usuario Registrado |
| **08** | **Optimización Forense de Big Data** | Lógica condicional `CASE WHEN` e índices (`CREATE INDEX`) | Usuario Registrado |
| **09** | **El Historial Perdido del Hospital Central** | Texto, nulos y fechas: `LIKE`, `COALESCE`, `BETWEEN`, `IN` | Usuario Registrado |
| **10** | **Crisis en el Puerto de Carga Global** | Conjuntos (`UNION ALL`) y tablas virtuales (`CREATE VIEW`) | Usuario Registrado |
| **11** | **Arquitecto de la Fintech NovaBank** | Diseño de BD desde cero: `UNIQUE`, `CHECK`, `FOREIGN KEY`, relaciones 1:N + `JOIN`, `DROP TABLE IF EXISTS` | Usuario Registrado |
| **12** | **El Ataque al Banco Central (ACID)** | **TCL:** `BEGIN TRANSACTION`, `COMMIT` y auditoría maestra (`JOIN + GROUP BY + HAVING + ORDER BY + LIMIT`) | Usuario Registrado |

---

## 🛠️ Stack Tecnológico

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS, Lucide Icons, Canvas Confetti.
- **Editor de Código:** CodeMirror 6 (`@uiw/react-codemirror`, `@codemirror/lang-sql`) con auto-mayúsculas SQL en vivo.
- **Motor SQL Interactivo:** SQLite WebAssembly (`sql.js`) en memoria con validación aislada para DDL/DML.
- **Gestión de Estado:** Zustand con respaldo persistente en `localStorage`.
- **Backend Local:** PHP 8+ (PDO) + MySQL 8+ / MariaDB.
- **Servidor Web Local:** Apache (Laragon con `.htaccess` y soporte de VirtualHost `http://web-sql.test/`).

---

## 💻 Requisitos Previos

1. **Laragon** (recomendado en Windows) con **Apache**, **PHP 8.1+** y **MySQL 8+** (o XAMPP / WampServer).
2. **Node.js** (versión 18.x o superior) y **npm**.
3. **Git**.

---

## 🚀 Guía de Instalación y Puesta en Marcha en Local

### Paso 1: Clonar dentro de Laragon
```bash
cd C:\laragon\www
git clone https://github.com/BlackCat235/Web-SQL.git
cd Web-SQL
```

### Paso 2: Iniciar Servicios en Laragon
1. Abre **Laragon** y pulsa **"Iniciar todo"** para encender **Apache** y **MySQL**.
2. La base de datos `sqlab_es` y sus tablas se aprovisionan **automáticamente** al primer acceso vía `api/config.php`.

### Paso 3: Instalar Dependencias y Ejecutar
```bash
npm install
npm run dev
```
- **Modo Desarrollo:** `http://localhost:5173/` (proxy automático hacia `/api`).
- **Modo Compilado (Apache/Laragon):** ejecuta `npm run build` y accede en `http://web-sql.test/` o `http://localhost/Web-SQL/`.

---

## 🔒 Licencia y Condiciones de Uso

Copyright (c) 2026 Andrés Contreras Pinto ([@BlackCat235](https://github.com/BlackCat235)). Todos los derechos reservados.

El código fuente de este proyecto es de **acceso público en GitHub exclusivamente para su consulta, visualización, descarga, estudio formativo y ejecución local personal**.

**Queda estrictamente prohibida su modificación, alteración, creación de obras derivadas, bifurcaciones comerciales o redistribución de versiones modificadas sin la autorización previa, expresa y por escrito del autor.**

Para consultar los términos legales completos, revisa el archivo [LICENSE.md](LICENSE.md).
