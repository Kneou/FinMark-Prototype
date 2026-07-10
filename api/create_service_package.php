<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$body = json_decode(file_get_contents('php://input'), true) ?? [];
$name = trim($body['name'] ?? '');
$serviceType = trim($body['service_type'] ?? '');
$industry = trim($body['industry'] ?? '');
$description = trim($body['description'] ?? '');
$keyFeatures = trim($body['key_features'] ?? '');
$price = isset($body['price']) ? (float) $body['price'] : 0;
$status = trim($body['status'] ?? 'pending');
$duration = trim($body['duration'] ?? '');

if ($name === '' || $serviceType === '' || $industry === '' || $price <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'name, service_type, industry and price are required.']);
    exit;
}

$allowedStatuses = ['pending', 'completed', 'active'];
if (!in_array($status, $allowedStatuses, true)) {
    $status = 'pending';
}

try {
    $stmt = $pdo->prepare('INSERT INTO service_packages (name, service_type, industry, description, key_features, price, status, duration) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([$name, $serviceType, $industry, $description, $keyFeatures, $price, $status, $duration]);
    $packageId = $pdo->lastInsertId();

    $stmt = $pdo->prepare('SELECT package_id, name, service_type, industry, description, key_features, price, status, duration, created_at FROM service_packages WHERE package_id = ?');
    $stmt->execute([$packageId]);
    $package = $stmt->fetch(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'package' => $package]);
} catch (PDOException $e) {
    http_response_code(500);
    error_log('Service Package Creation Error: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Failed to create service package: ' . $e->getMessage()]);
}
