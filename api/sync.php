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
$mode = isset($data['mode']) ? $data['mode'] : 'registro'; // 'registro' | 'login'
$xp = isset($data['xp']) ? (int)$data['xp'] : 0;
$streakDays = isset($data['streakDays']) ? (int)$data['streakDays'] : 1;
$badgesCount = isset($data['badgesCount']) ? (int)$data['badgesCount'] : 0;
$now = date('Y-m-d H:i:s');

try {
    // Buscar si el usuario ya existe
    $findStmt = $pdo->prepare("SELECT `id`, `username`, `password_hash`, `xp`, `streak_days`, `badges_count` FROM `usuarios` WHERE `username` = :username LIMIT 1");
    $findStmt->execute([':username' => $username]);
    $existingUser = $findStmt->fetch();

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

        // Devolver datos del usuario existente
        echo json_encode([
            'status' => 'success',
            'message' => 'Sesión iniciada exitosamente',
            'usuario' => [
                'username' => $existingUser['username'],
                'xp' => (int)$existingUser['xp'],
                'streakDays' => (int)$existingUser['streak_days'],
                'badgesCount' => (int)$existingUser['badges_count']
            ]
        ]);
        exit;
    }

    // Modo Registro
    $passwordHash = !empty($password) ? password_hash($password, PASSWORD_BCRYPT) : null;

    if ($existingUser) {
        // Si ya existe y tenía contraseña, verificarla antes de sobreescribir
        if (!empty($existingUser['password_hash']) && !empty($password)) {
            if (!password_verify($password, $existingUser['password_hash'])) {
                http_response_code(409);
                echo json_encode(['status' => 'error', 'message' => 'Ese nombre de usuario ya está registrado con otra contraseña. Elige otro nombre o inicia sesión.']);
                exit;
            }
        }

        // Actualizar progreso
        $updateStmt = $pdo->prepare("
            UPDATE `usuarios`
            SET `xp` = GREATEST(`xp`, :xp),
                `streak_days` = GREATEST(`streak_days`, :streak_days),
                `badges_count` = GREATEST(`badges_count`, :badges_count),
                `password_hash` = COALESCE(:pwd, `password_hash`),
                `last_active_at` = :last_active_at
            WHERE `id` = :id
        ");
        $updateStmt->execute([
            ':xp' => $xp,
            ':streak_days' => $streakDays,
            ':badges_count' => $badgesCount,
            ':pwd' => $passwordHash,
            ':last_active_at' => $now,
            ':id' => $existingUser['id']
        ]);
    } else {
        // Insertar nuevo usuario
        $insertStmt = $pdo->prepare("
            INSERT INTO `usuarios` (`username`, `password_hash`, `xp`, `streak_days`, `badges_count`, `last_active_at`)
            VALUES (:username, :pwd, :xp, :streak_days, :badges_count, :last_active_at)
        ");
        $insertStmt->execute([
            ':username' => $username,
            ':pwd' => $passwordHash,
            ':xp' => $xp,
            ':streak_days' => $streakDays,
            ':badges_count' => $badgesCount,
            ':last_active_at' => $now
        ]);
    }

    // Calcular posición en el ranking
    $rankStmt = $pdo->prepare("SELECT COUNT(*) + 1 AS posicion FROM `usuarios` WHERE `xp` > :xp");
    $rankStmt->execute([':xp' => $xp]);
    $rankInfo = $rankStmt->fetch();

    echo json_encode([
        'status' => 'success',
        'message' => '¡Cuenta creada y progreso sincronizado en MySQL exitosamente!',
        'usuario' => [
            'username' => $username,
            'xp' => $xp,
            'posicionRanking' => (int)($rankInfo['posicion'] ?? 1)
        ]
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Error en base de datos: ' . $e->getMessage()
    ]);
}
