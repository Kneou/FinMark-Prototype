<?php
header('Content-Type: application/json');

$envFile = dirname(__DIR__) . '/.env';

if (file_exists($envFile)) {
    $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (str_starts_with(trim($line), '#')) {
            continue;
        }

        [$name, $value] = array_pad(explode('=', $line, 2), 2, '');
        $name = trim($name);
        $value = trim($value);

        if ($name !== '' && getenv($name) === false) {
            putenv("{$name}={$value}");
        }
    }
}

$host = getenv('DB_HOST') ?: '127.0.0.1';
$dbName = getenv('DB_NAME') ?: 'finmark';
$dbUser = getenv('DB_USER') ?: 'root';
$dbPass = getenv('DB_PASSWORD') ?: '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbName;charset=utf8mb4", $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);

    $stmt = $pdo->query('SELECT COUNT(*) AS c FROM users');
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'message' => 'Connected to MySQL successfully.',
        'database' => $dbName,
        'users_count' => $row['c'] ?? 0
    ]);
    exit;
} catch (PDOException $e) {
    $msg = $e->getMessage();
    $code = $e->getCode();

    // Common friendly hints
    $hint = null;
    if (stripos($msg, 'getaddrinfo') !== false || stripos($msg, 'could not find driver') !== false) {
        $hint = 'Check DB_HOST or that PHP has the pdo_mysql driver installed/enabled.';
    }

    echo json_encode([
        'success' => false,
        'message' => 'Database connection failed.',
        'error' => $msg,
        'code' => $code,
        'hint' => $hint
    ]);
    exit;
}
