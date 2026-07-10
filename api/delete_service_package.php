<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$packageId = isset($_GET['id']) ? (int) $_GET['id'] : 0;
if ($packageId <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'package id is required']);
    exit;
}

try {
    $stmt = $pdo->prepare('DELETE FROM service_packages WHERE package_id = ?');
    $stmt->execute([$packageId]);

    if ($stmt->rowCount() === 0) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Service package not found']);
        exit;
    }

    echo json_encode(['success' => true, 'message' => 'Service package deleted']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to delete service package.']);
}
