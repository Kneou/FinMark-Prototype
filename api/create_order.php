<?php
header('Content-Type: application/json');

// Create an order through the order-service from the PHP backend.
$body = json_decode(file_get_contents('php://input'), true) ?? [];
$userId = isset($body['user_id']) ? (int) $body['user_id'] : 0;
$orderTotal = isset($body['order_total']) ? (float) $body['order_total'] : 0.0;
$status = isset($body['status']) ? trim($body['status']) : 'pending';

if ($userId <= 0 || $orderTotal <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'user_id and order_total are required.']);
    exit;
}

$serviceUrl = 'http://order-service:3001/orders';

$payload = json_encode(['user_id' => $userId, 'order_total' => $orderTotal, 'status' => $status]);

$ch = curl_init($serviceUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($response === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to contact order service.', 'error' => $curlError]);
    exit;
}

if ($httpCode < 200 || $httpCode >= 300) {
    http_response_code($httpCode);
    echo $response;
    exit;
}

echo $response;
