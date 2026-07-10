<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$data = json_decode(file_get_contents('php://input'), true) ?? [];

$email = trim($data['email'] ?? '');
$password = trim($data['password'] ?? '');
$role = trim($data['role'] ?? '');
$mfa = trim($data['mfa'] ?? '');

if ($email === '' || $password === '' || $role === '' || $mfa === '') {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please provide all required fields.'
    ]);
    exit;
}

$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ? AND password = ? AND role = ? AND mfa_code = ?');
$stmt->execute([$email, $password, $role, $mfa]);
$user = $stmt->fetch();

if ($user) {
    echo json_encode([
        'success' => true,
        'message' => 'Login Successful!',
        'user' => [
            'user_id' => $user['user_id'],
            'fullname' => $user['fullname'],
            'email' => $user['email'],
            'role' => $user['role']
        ]
    ]);
    exit;
}

http_response_code(401);
echo json_encode([
    'success' => false,
    'message' => 'Invalid email, password, role, or MFA code.'
]);
