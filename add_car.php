<?php
// ==========================================
//   AutoNode — api/add_car.php
//   POST — insert a new car listing into DB
//   Requires: active login session
// ==========================================
session_start();
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'Method not allowed.'], 405);
}

// Must be logged in
requireLogin();

// Read JSON body OR regular POST
$input = json_decode(file_get_contents('php://input'), true);
if (!$input) $input = $_POST;

// --- Required fields ---
$make      = trim($input['make']      ?? '');
$model     = trim($input['model']     ?? '');
$year      = (int) ($input['year']    ?? 0);
$price     = (int) ($input['price']   ?? 0);
$fuel      = trim($input['fuel']      ?? '');
$condition = trim($input['condition'] ?? '');
$location  = trim($input['location']  ?? '');
$phone     = trim($input['phone']     ?? '');

if (!$make || !$model || !$year || !$price || !$fuel || !$condition || !$location || !$phone) {
    jsonResponse(['success' => false, 'message' => 'All required fields must be filled in.'], 400);
}

// Validate Egyptian phone number
if (!preg_match('/^01[0-9]{9}$/', $phone)) {
    jsonResponse(['success' => false, 'message' => 'Enter a valid Egyptian phone number (e.g. 01012345678).'], 400);
}

// --- Optional fields ---
$mileage      = (int) ($input['mileage']      ?? 0);
$desc         = trim($input['desc']           ?? '');
$bodyStyle    = trim($input['bodyStyle']      ?? '');
$color        = trim($input['color']          ?? '');
$interiorColor= trim($input['interiorColor']  ?? '');
$transmission = trim($input['transmission']   ?? '');

// Images — can be a JSON string or an array
$images = [];
if (!empty($input['images'])) {
    if (is_array($input['images'])) {
        $images = $input['images'];
    } else {
        $decoded = json_decode($input['images'], true);
        if (is_array($decoded)) $images = $decoded;
    }
}
$imagesJson = json_encode($images);

$ownerName = $_SESSION['name'] ?? 'Owner';
$userId    = (int) $_SESSION['user_id'];

$db   = getDB();
$stmt = $db->prepare("
    INSERT INTO cars
        (user_id, name, make, model, year, price, fuel, car_condition,
         bodyStyle, color, interiorColor, transmission, location,
         mileage, description, phone, images)
    VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
");

$stmt->execute([
    $userId, $ownerName, $make, $model, $year, $price, $fuel, $condition,
    $bodyStyle, $color, $interiorColor, $transmission, $location,
    $mileage, $desc, $phone, $imagesJson
]);

$carId = (int) $db->lastInsertId();

jsonResponse([
    'success' => true,
    'message' => 'Listing posted successfully!',
    'car_id'  => $carId,
    'car'     => [
        'id'            => $carId,
        'user_id'       => $userId,
        'name'          => $ownerName,
        'make'          => $make,
        'model'         => $model,
        'year'          => $year,
        'price'         => $price,
        'fuel'          => $fuel,
        'condition'     => $condition,
        'bodyStyle'     => $bodyStyle,
        'color'         => $color,
        'interiorColor' => $interiorColor,
        'transmission'  => $transmission,
        'location'      => $location,
        'mileage'       => $mileage,
        'desc'          => $desc,
        'phone'         => $phone,
        'images'        => $images,
    ],
]);
