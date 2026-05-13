<?php
// ==========================================
//   AutoNode — api/send_message.php
//   POST — insert a new contact message
// ==========================================
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'Method not allowed.'], 405);
}

// Read JSON body
$input = json_decode(file_get_contents('php://input'), true);
if (!$input) $input = $_POST;

$name    = trim($input['name'] ?? '');
$email   = trim($input['email'] ?? '');
$message = trim($input['message'] ?? '');

if (!$name || !$email || !$message) {
    jsonResponse(['success' => false, 'message' => 'Name, email, and message are required.'], 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['success' => false, 'message' => 'Please provide a valid email address.'], 400);
}

try {
    $db = getDB();
    $stmt = $db->prepare("INSERT INTO messages (sender_name, sender_email, message_text) VALUES (?, ?, ?)");
    $stmt->execute([$name, $email, $message]);
    
    jsonResponse(['success' => true, 'message' => 'Thank you for your message! We will get back to you shortly.']);
} catch (PDOException $e) {
    jsonResponse(['success' => false, 'message' => 'Database error: ' . $e->getMessage()], 500);
}
