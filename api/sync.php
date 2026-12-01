<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Método no permitido']);
    exit;
}

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data || empty($data['username'])) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'El nombre de usuario es obligatorio']);
    exit;
}

$username = trim($data['username']);
$password = isset($data['password']) ? trim($data['password']) : '';
$mode = isset($data['mode']) ? $data['mode'] : 'registro'; // 'registro' | 'login' | 'progress' | 'reset'
$xp = isset($data['xp']) ? max(0, (int)$data['xp']) : 0;
$streakDays = isset($data['streakDays']) ? max(1, (int)$data['streakDays']) : 1;
$badgesCount = isset($data['badgesCount']) ? max(0, (int)$data['badgesCount']) : 0;
$progressJson = isset($data['progress']) && is_array($data['progress'])
    ? json_encode($data['progress'], JSON_UNESCAPED_UNICODE)
    : null;
$now = date('Y-m-d H:i:s');

try {
    // Buscar si el usuario ya existe
    $findStmt = $pdo->prepare("SELECT `id`, `username`, `password_hash`, `xp`, `streak_days`, `badges_count`, `progress_json` FROM `usuarios` WHERE `username` = :username LIMIT 1");
    $findStmt->execute([':username' => $username]);
    $existingUser = $findStmt->fetch();

    // 1. MODO RESET: Reinicio total a 0 XP, 0 medallas y limpieza de historial
    if ($mode === 'reset') {
        if ($existingUser) {
            $resetStmt = $pdo->prepare("
                UPDATE `usuarios`
                SET `xp` = 0,
                    `streak_days` = 1,
                    `badges_count` = 0,
                    `progress_json` = NULL,
                    `last_active_at` = :last_active_at
                WHERE `id` = :id
            ");
            $resetStmt->execute([
                ':last_active_at' => $now,
                ':id' => $existingUser['id']
            ]);

            $delHist = $pdo->prepare("DELETE FROM `historial_progreso` WHERE `usuario_id` = :id");
            $delHist->execute([':id' => $existingUser['id']]);
        }

        echo json_encode([
            'status' => 'success',
            'message' => 'Progreso reiniciado a 0 XP correctamente.',
            'usuario' => [
                'username' => $existingUser ? $existingUser['username'] : $username,
                'xp' => 0,
                'streakDays' => 1,
                'badgesCount' => 0,
                'progress' => null
            ]
        ]);
        exit;
    }

    // 2. MODO PROGRESS: Sincronización exacta del avance en vivo (retos completados, medallas, XP)
    if ($mode === 'progress') {
        if ($existingUser) {
            $updStmt = $pdo->prepare("
                UPDATE `usuarios`
                SET `xp` = :xp,
                    `streak_days` = :streak_days,
                    `badges_count` = :badges_count,
                    `progress_json` = COALESCE(:progress_json, `progress_json`),
                    `last_active_at` = :last_active_at
                WHERE `id` = :id
            ");
            $updStmt->execute([
                ':xp' => $xp,
                ':streak_days' => $streakDays,
                ':badges_count' => $badgesCount,
                ':progress_json' => $progressJson,
                ':last_active_at' => $now,
                ':id' => $existingUser['id']
            ]);
        }

        echo json_encode([
            'status' => 'success',
            'message' => 'Progreso sincronizado correctamente.',
            'usuario' => [
                'username' => $existingUser ? $existingUser['username'] : $username,
                'xp' => $xp,
                'streakDays' => $streakDays,
                'badgesCount' => $badgesCount
            ]
        ]);
        exit;
    }

    // 3. MODO LOGIN: Autenticación y recuperación completa de perfil + progreso
    if ($mode === 'login') {
        if (!$existingUser) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'El usuario no existe. Selecciona "Crear Cuenta".']);
            exit;
        }

        if (!empty($existingUser['password_hash']) && !empty($password)) {
            if (!password_verify($password, $existingUser['password_hash'])) {
                http_response_code(401);
                echo json_encode(['status' => 'error', 'message' => 'Contraseña incorrecta.']);
                exit;
            }
        }

        $decodedProgress = null;
        if (!empty($existingUser['progress_json'])) {
            $tmp = json_decode($existingUser['progress_json'], true);
            if (is_array($tmp)) {
                $decodedProgress = $tmp;
            }
        }

        echo json_encode([
            'status' => 'success',
            'message' => 'Sesión iniciada exitosamente',
            'usuario' => [
                'username' => $existingUser['username'],
                'xp' => (int)$existingUser['xp'],
                'streakDays' => (int)$existingUser['streak_days'],
                'badgesCount' => (int)$existingUser['badges_count'],
                'progress' => $decodedProgress
            ]
        ]);
        exit;
    }

    // 4. MODO REGISTRO / SINCRONIZACIÓN MANUAL
    $passwordHash = !empty($password) ? password_hash($password, PASSWORD_BCRYPT) : null;

    if ($existingUser) {
        if (!empty($existingUser['password_hash']) && !empty($password)) {
            if (!password_verify($password, $existingUser['password_hash'])) {
                http_response_code(409);
                echo json_encode(['status' => 'error', 'message' => 'Ese nombre de usuario ya está registrado con otra contraseña. Elige otro nombre o inicia sesión.']);
                exit;
            }
        }

        $updateStmt = $pdo->prepare("
            UPDATE `usuarios`
            SET `xp` = :xp,
                `streak_days` = :streak_days,
                `badges_count` = :badges_count,
                `progress_json` = COALESCE(:progress_json, `progress_json`),
                `password_hash` = COALESCE(:pwd, `password_hash`),
                `last_active_at` = :last_active_at
            WHERE `id` = :id
        ");
        $updateStmt->execute([
            ':xp' => $xp,
            ':streak_days' => $streakDays,
            ':badges_count' => $badgesCount,
            ':progress_json' => $progressJson,
            ':pwd' => $passwordHash,
            ':last_active_at' => $now,
            ':id' => $existingUser['id']
        ]);
    } else {
        $insertStmt = $pdo->prepare("
            INSERT INTO `usuarios` (`username`, `password_hash`, `xp`, `streak_days`, `badges_count`, `progress_json`, `last_active_at`)
            VALUES (:username, :pwd, :xp, :streak_days, :badges_count, :progress_json, :last_active_at)
        ");
        $insertStmt->execute([
            ':username' => $username,
            ':pwd' => $passwordHash,
            ':xp' => $xp,
            ':streak_days' => $streakDays,
            ':badges_count' => $badgesCount,
            ':progress_json' => $progressJson,
            ':last_active_at' => $now
        ]);
    }

    $rankStmt = $pdo->prepare("SELECT COUNT(*) + 1 AS posicion FROM `usuarios` WHERE `xp` > :xp");
    $rankStmt->execute([':xp' => $xp]);
    $rankInfo = $rankStmt->fetch();

    echo json_encode([
        'status' => 'success',
        'message' => '¡Cuenta y progreso sincronizados correctamente!',
        'usuario' => [
            'username' => $username,
            'xp' => $xp,
            'streakDays' => $streakDays,
            'badgesCount' => $badgesCount,
            'posicionRanking' => (int)($rankInfo['posicion'] ?? 1)
        ]
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Error al sincronizar el perfil: ' . $e->getMessage()
    ]);
}
