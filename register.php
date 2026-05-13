<?php
// register.php
session_start();
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'Method not allowed.'], 405);
}

// Read JSON body OR regular POST
$input = json_decode(file_get_contents('php://input'), true);
if (!$input) $input = $_POST;

$name     = trim($input['name']     ?? '');
$email    = trim($input['email']    ?? '');
$password = trim($input['password'] ?? '');

// --- Validation ---
if (!$name || !$email || !$password) {
    jsonResponse(['success' => false, 'message' => 'Name, email, and password are required.'], 400);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['success' => false, 'message' => 'Invalid email address.'], 400);
}
if (strlen($password) < 6) {
    jsonResponse(['success' => false, 'message' => 'Password must be at least 6 characters.'], 400);
}

$db = getDB();

// Check duplicate email
$stmt = $db->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);
if ($stmt->fetch()) {
    jsonResponse(['success' => false, 'message' => 'This email is already registered.'], 409);
}

// Insert new user
$hash = password_hash($password, PASSWORD_BCRYPT);
$stmt = $db->prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'user')");
$stmt->execute([$name, $email, $hash]);
$userId = (int) $db->lastInsertId();

// Start session
$_SESSION['user_id'] = $userId;
$_SESSION['name']    = $name;
$_SESSION['email']   = $email;
$_SESSION['role']    = 'user';

jsonResponse([
    'success' => true,
    'message' => 'Account created successfully!',
    'user'    => [
        'id'    => $userId,
        'name'  => $name,
        'email' => $email,
        'role'  => 'user'
    ],
]);
