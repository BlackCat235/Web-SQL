<?php
require_once __DIR__ . '/config.php';

try {
    $stmt = $pdo->query("
        SELECT `username`, `xp`, `streak_days`, `badges_count`
        FROM `usuarios`
        ORDER BY `xp` DESC, `badges_count` DESC
        LIMIT 10
    ");
    $topUsers = $stmt->fetchAll();

    echo json_encode([
        'status' => 'success',
        'ranking' => $topUsers
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Error al obtener ranking: ' . $e->getMessage()
    ]);
}
