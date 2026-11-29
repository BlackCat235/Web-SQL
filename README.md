# ⚡ SQLab ES — Plataforma Interactiva de SQL en Español (v1.0.0)

<p align="center">
  <img src="public/favicon.svg" width="100" alt="SQLab ES Logo" />
</p>

<p align="center">
  <strong>Aprende bases de datos y SQL desde cero hasta nivel profesional resolviendo casos de investigación reales con retroalimentación en tiempo real.</strong>
</p>

<p align="center">
  <a href="https://github.com/BlackCat235/Web-SQL"><img src="https://img.shields.io/badge/Versi%C3%B3n-v1.0.0-FFE600?style=for-the-badge&logoColor=black&labelColor=black" alt="Version"></a>
  <a href="LICENSE.md"><img src="https://img.shields.io/badge/Licencia-C%C3%B3digo%20Visible%20%2F%20Sin%20Modificaciones-00F0FF?style=for-the-badge&logoColor=black&labelColor=black" alt="Licencia"></a>
  <a href="https://github.com/BlackCat235/Web-SQL"><img src="https://img.shields.io/badge/Modo-Entorno%20Local%20(Laragon)-22C55E?style=for-the-badge&logoColor=black&labelColor=black" alt="Modo Local"></a>
  <a href="https://github.com/BlackCat235/Web-SQL"><img src="https://img.shields.io/badge/Espa%C3%B1ol-100%25-FF3366?style=for-the-badge&logoColor=black&labelColor=black" alt="Español"></a>
</p>

---

## 📌 Modalidad del Proyecto: Uso en Entorno Local

> [!IMPORTANT]
> **Esta versión (v1.0.0) está diseñada para ejecutarse en un entorno local** mediante **Laragon** (o cualquier stack con Apache, PHP 8+ y MySQL 8+ / MariaDB).  
> 
> Las consultas SQL prácticas se resuelven en el cliente mediante **SQLite WebAssembly (WASM)** directamente en la memoria del navegador (máxima velocidad, sin costo de servidor y sin riesgos de seguridad), mientras que la autenticación de usuarios, el historial y el Ranking Global se sincronizan con la base de datos **MySQL local**.

---

## 🎯 ¿Qué es SQLab ES?

**SQLab ES** rompe con los típicos ejercicios abstractos de SQL. Aquí los alumnos asumen el papel de **Detectives de Bases de Datos**, enfrentándose a misterios empresariales con esquemas relacionales reales:
- **Efecto Zeigarnik:** Casos abiertos estructurados para generar interés constante por resolver las pistas pendientes.
- **Gamificación profunda:** Puntos de Experiencia (XP), contador de rachas diarias, 6 rangos (de *Novato de Consultas* a *Gran DBA Legendario*) y 12 medallas coleccionables.
- **Diseño Neo-Brutalista Craft:** Interfaz con identidad gráfica audaz, tipografías monoespaciadas legibles (*JetBrains Mono* y *Plus Jakarta Sans*) y paleta de alto contraste.

---

## 📚 Expedientes de Investigación (8 Casos Prácticos)

| # | Expediente / Caso | Conceptos SQL Clave | Nivel | Acceso |
|---|---|---|---|---|
| **01** | **El Enigma de la Librería Fantasma** | `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`, `AND / OR`, valores `NULL`. | Principiante | **Demo Pública** |
| **02** | **La Fuga del Streaming Musical** | Agrupación: `COUNT`, `SUM`, `AVG`, `GROUP BY`, `HAVING`. | Básico-Intermedio | Requiere Registro |
| **03** | **El Vínculo Perdido del E-Commerce** | Relaciones: `INNER JOIN`, `LEFT JOIN`, claves foráneas (`FK`). | Intermedio | Requiere Registro |
| **04** | **La Auditoría del Inventario en Quiebra** | DML: `INSERT INTO`, `UPDATE`, `DELETE`, transacciones. | Intermedio | Requiere Registro |
| **05** | **La Red Social en Escala** | DDL: `CREATE TABLE`, `ALTER TABLE`, `UNIQUE`, `CHECK`, `NOT NULL`. | Intermedio-Avanzado | Requiere Registro |
| **06** | **El Organigrama Corporativo Secreto** | Subconsultas correlacionadas y CTEs recursivas (`WITH`). | Avanzado | Requiere Registro |
| **07** | **El Fraude en la Bolsa de Valores** | Funciones de Ventana: `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `PARTITION BY`, `LEAD`, `LAG`. | Experto | Requiere Registro |
| **08** | **Optimización y Big Data** | Índices (`CREATE INDEX`), análisis de planes de consulta (`EXPLAIN`). | Maestro DBA | Requiere Registro |

---

## 🛠️ Stack Tecnológico

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS, Lucide Icons, Canvas Confetti.
- **Editor de Código:** CodeMirror 6 (`@uiw/react-codemirror`, `@codemirror/lang-sql`).
- **Motor SQL Interactivo:** SQLite WebAssembly (`sql.js`) ejecutado en memoria en el navegador.
- **Gestión de Estado:** Zustand con respaldo persistente en `localStorage`.
- **Backend Local:** PHP 8+ (PDO) + MySQL 8+ / MariaDB.
- **Servidor Web Local:** Apache (Laragon con `.htaccess` y soporte de VirtualHost `http://web-sql.test/`).

---

## 💻 Requisitos Previos

Asegúrate de contar con las siguientes herramientas instaladas en tu equipo:
1. **Laragon** (recomendado en Windows) con **Apache**, **PHP 8.1+** y **MySQL 8+** (o XAMPP / WampServer).
2. **Node.js** (versión 18.x o superior) y **npm**.
3. **Git**.

---

## 🚀 Guía de Instalación y Puesta en Marcha en Local

### Paso 1: Ubicación del Proyecto en Laragon
Para que Apache y PHP funcionen de forma nativa, clona o copia el proyecto directamente dentro de la carpeta `www` de Laragon:

```bash
cd C:\laragon\www
git clone https://github.com/BlackCat235/Web-SQL.git
cd Web-SQL
```

*(Si utilizas otra ruta, asegúrate de configurar el VirtualHost correspondiente en tu servidor Apache).*

---

### Paso 2: Iniciar los Servicios en Laragon
1. Abre **Laragon**.
2. Haz clic en el botón **"Iniciar todo"** (Start All) para encender **Apache** y **MySQL**.
3. Verifica que MySQL esté escuchando en el puerto estándar `3306` con usuario `root` y sin contraseña (configuración por defecto de Laragon).

---

### Paso 3: Migración y Aprovisionamiento de la Base de Datos

> [!TIP]
> **¡La migración es 100% automática!**  
> No necesitas crear la base de datos ni importar archivos manualmente. Cuando abras la aplicación o realices el primer registro, el script `api/config.php` creará automáticamente:
> - La base de datos: `sqlab_es`
> - La tabla `usuarios` (con almacenamiento seguro de contraseñas mediante `password_hash` BCRYPT).
> - La tabla `historial_progreso` (con claves foráneas y seguimiento de XP).

#### *(Opcional)* Esquema SQL Manual:
Si prefieres verificar o ejecutar la estructura manualmente desde **HeidiSQL** o **phpMyAdmin**, este es el esquema DDL:

```sql
CREATE DATABASE IF NOT EXISTS `sqlab_es` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `sqlab_es`;

-- Tabla de Usuarios y Gamificación
CREATE TABLE IF NOT EXISTS `usuarios` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `username` VARCHAR(60) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NULL,
    `xp` INT NOT NULL DEFAULT 0,
    `streak_days` INT NOT NULL DEFAULT 1,
    `badges_count` INT NOT NULL DEFAULT 0,
    `last_active_at` DATETIME NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (`xp` DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabla de Historial de Retos Resueltos
CREATE TABLE IF NOT EXISTS `historial_progreso` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `usuario_id` INT NOT NULL,
    `challenge_id` VARCHAR(50) NOT NULL,
    `xp_earned` INT NOT NULL,
    `used_hints` TINYINT(1) NOT NULL DEFAULT 0,
    `completed_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id`) ON DELETE CASCADE,
    INDEX (`usuario_id`, `challenge_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

---

### Paso 4: Instalar Dependencias de Node.js

Dentro de la carpeta del proyecto, ejecuta:

```bash
npm install
```

---

### Paso 5: Opciones de Ejecución

Tienes dos alternativas para usar SQLab ES en tu máquina:

#### Opción A: Modo Desarrollo con Vite (Recomendada para programar)
```bash
npm run dev
```
* Accede en tu navegador a: **`http://localhost:5173/`**
* Vite incluye un proxy configurado en `vite.config.ts` que redirige automáticamente todas las peticiones a `/api` hacia `http://localhost/Web-SQL/api/`.

#### Opción B: Modo Compilado servido por Apache en Laragon
1. Compila la aplicación:
   ```bash
   npm run build
   ```
2. Accede directamente a través del servidor web de Laragon:
   * **URL VirtualHost:** `http://web-sql.test/`
   * **O bien:** `http://localhost/Web-SQL/`
3. El archivo `.htaccess` incluido en la raíz se encarga de enrutar las peticiones web a `dist/index.html` y las llamadas de `/api` a los scripts PHP correspondientes.

---

## 🔒 Licencia y Condiciones de Uso

Copyright (c) 2026 Andrés Contreras Pinto ([@BlackCat235](https://github.com/BlackCat235)). Todos los derechos reservados.

El código fuente de este proyecto es de **acceso público en GitHub exclusivamente para su consulta, visualización, descarga, estudio formativo y ejecución local personal**.

**Queda estrictamente prohibida su modificación, alteración, creación de obras derivadas, bifurcaciones comerciales o redistribución de versiones modificadas sin la autorización previa, expresa y por escrito del autor.**

Para consultar los términos legales completos, revisa el archivo [LICENSE.md](LICENSE.md).
