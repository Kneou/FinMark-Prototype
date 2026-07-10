<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

try {
    $stmt = $pdo->query('SELECT package_id, name, service_type, industry, description, key_features, price, status, duration, created_at FROM service_packages ORDER BY created_at DESC LIMIT 50');
    $packages = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'packages' => $packages
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Unable to load service packages.'
    ]);
}
