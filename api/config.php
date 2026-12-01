<?php
// Configuración de conexión MySQL para Laragon
// En Laragon el usuario por defecto es 'root' sin contraseña

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$dbHost = '127.0.0.1';
$dbPort = '3306';
$dbUser = 'root';
$dbPass = '';
$dbName = 'sqlab_es';

try {
    // 1. Conexión al servidor MySQL
    $pdo = new PDO("mysql:host={$dbHost};port={$dbPort};charset=utf8mb4", $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);

    // 2. Auto-creación de la base de datos si no existe
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `{$dbName}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `{$dbName}`");

    // 3. Auto-creación de tablas requeridas
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `usuarios` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `username` VARCHAR(60) NOT NULL UNIQUE,
            `password_hash` VARCHAR(255) NULL,
            `xp` INT NOT NULL DEFAULT 0,
            `streak_days` INT NOT NULL DEFAULT 1,
            `badges_count` INT NOT NULL DEFAULT 0,
            `progress_json` LONGTEXT NULL,
            `last_active_at` DATETIME NOT NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX (`xp` DESC)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    // Asegurar columnas nuevas si la tabla ya existía
    try {
        $pdo->exec("ALTER TABLE `usuarios` ADD COLUMN `password_hash` VARCHAR(255) NULL AFTER `username`");
    } catch (Exception $ignored) {
        // La columna ya existe
    }

    try {
        $pdo->exec("ALTER TABLE `usuarios` ADD COLUMN `progress_json` LONGTEXT NULL AFTER `badges_count`");
    } catch (Exception $ignored) {
        // La columna ya existe
    }

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `historial_progreso` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `usuario_id` INT NOT NULL,
            `challenge_id` VARCHAR(50) NOT NULL,
            `xp_earned` INT NOT NULL,
            `used_hints` TINYINT(1) DEFAULT 0,
            `completed_at` DATETIME NOT NULL,
            FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'No se pudo conectar a MySQL en Laragon: ' . $e->getMessage()
    ]);
    exit;
}
