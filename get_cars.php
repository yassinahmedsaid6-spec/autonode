<?php
// ==========================================
//   AutoNode — api/get_cars.php
//   GET — returns all car listings from DB
//   Optional query params:
//     ?make=Toyota&fuel=Electric&condition=New
//     &max_price=2000000&search=corolla
// ==========================================
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['success' => false, 'message' => 'Method not allowed.'], 405);
}

$db     = getDB();
$where  = [];
$params = [];

// Optional filters
$make      = trim($_GET['make']      ?? '');
$fuel      = trim($_GET['fuel']      ?? '');
$condition = trim($_GET['condition'] ?? '');
$maxPrice  = trim($_GET['max_price'] ?? '');
$search    = trim($_GET['search']    ?? '');

if ($make) {
    $where[]  = 'make = ?';
    $params[] = $make;
}
if ($fuel) {
    $where[]  = 'fuel = ?';
    $params[] = $fuel;
}
if ($condition) {
    $where[]  = 'car_condition = ?';
    $params[] = $condition;
}
if ($maxPrice && is_numeric($maxPrice)) {
    $where[]  = 'price <= ?';
    $params[] = (int) $maxPrice;
}
if ($search) {
    $where[]  = '(make LIKE ? OR model LIKE ? OR location LIKE ?)';
    $like     = '%' . $search . '%';
    $params[] = $like;
    $params[] = $like;
    $params[] = $like;
}

$sql = "SELECT * FROM cars";
if ($where) {
    $sql .= " WHERE " . implode(' AND ', $where);
}
$sql .= " ORDER BY created_at DESC";

$stmt = $db->prepare($sql);
$stmt->execute($params);
$rows = $stmt->fetchAll();

// Normalise rows to match the frontend's expected shape
$cars = [];
foreach ($rows as $row) {
    $images = [];
    if (!empty($row['images'])) {
        $decoded = json_decode($row['images'], true);
        if (is_array($decoded)) $images = $decoded;
    }

    $cars[] = [
        'id'            => (int) $row['id'],
        'user_id'       => (int) ($row['user_id'] ?? 0),
        'name'          => $row['name'],
        'make'          => $row['make'],
        'model'         => $row['model'],
        'year'          => (int) $row['year'],
        'price'         => (int) $row['price'],
        'fuel'          => $row['fuel'],
        'condition'     => $row['car_condition'],
        'bodyStyle'     => $row['bodyStyle'],
        'color'         => $row['color'],
        'interiorColor' => $row['interiorColor'],
        'transmission'  => $row['transmission'],
        'location'      => $row['location'],
        'mileage'       => (int) $row['mileage'],
        'desc'          => $row['description'],
        'phone'         => $row['phone'],
        'images'        => $images,
        'created_at'    => $row['created_at'],
    ];
}

jsonResponse(['success' => true, 'cars' => $cars, 'count' => count($cars)]);
