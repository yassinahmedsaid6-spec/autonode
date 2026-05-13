<?php
// ==========================================
//   AutoNode — api/delete_car.php
//   POST — delete a car listing
//   Requires: active login session
//   Body:  { car_id: 123 }
// ==========================================
session_start();
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'Method not allowed.'], 405);
}

requireLogin();

$input  = json_decode(file_get_contents('php://input'), true);
if (!$input) $input = $_POST;

$carId  = (int) ($input['car_id'] ?? 0);
$userId = (int) $_SESSION['user_id'];

if (!$carId) {
    jsonResponse(['success' => false, 'message' => 'car_id is required.'], 400);
}

$db   = getDB();

// Check the car exists and belongs to the current user
$stmt = $db->prepare("SELECT id, user_id FROM cars WHERE id = ?");
$stmt->execute([$carId]);
$car  = $stmt->fetch();

$userRole = $_SESSION['role'] ?? 'user';

if (!$car) {
    jsonResponse(['success' => false, 'message' => 'Listing not found.'], 404);
}

// Allow deletion only by the owner OR an admin
if ((int) $car['user_id'] !== $userId && $userRole !== 'admin') {
    jsonResponse(['success' => false, 'message' => 'You do not have permission to delete this listing.'], 403);
}

$stmt = $db->prepare("DELETE FROM cars WHERE id = ?");
$stmt->execute([$carId]);

jsonResponse(['success' => true, 'message' => 'Listing deleted successfully.', 'car_id' => $carId]);
