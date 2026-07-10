<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$role = trim($_GET['role'] ?? '');
if ($role === '') {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Missing role parameter.'
    ]);
    exit;
}

try {
    $metricsStmt = $pdo->query('SELECT revenue, active_clients, orders_today, system_uptime FROM company_metrics ORDER BY id DESC LIMIT 1');
    $metrics = $metricsStmt->fetch(PDO::FETCH_ASSOC);

    $notificationsStmt = $pdo->query('SELECT id, message, status FROM notifications ORDER BY id DESC LIMIT 5');
    $notifications = $notificationsStmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'metrics' => $metrics ?: [
            'revenue' => 0,
            'active_clients' => 0,
            'orders_today' => 0,
            'system_uptime' => 0
        ],
        'notifications' => $notifications
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Unable to load dashboard data.'
    ]);
}
