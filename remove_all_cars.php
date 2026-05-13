<?php
// ==========================================
//   AutoNode — remove_all_cars.php
//   Quick script to clear the 'cars' table
// ==========================================
require_once __DIR__ . '/config.php';

try {
    $db = getDB();
    
    // Disable foreign key checks temporarily if needed, 
    // though here we are just deleting from 'cars' which is the child table.
    // However, if there are other tables referencing 'cars', we might need it.
    // For now, a simple DELETE or TRUNCATE should work.
    
    $stmt = $db->prepare("DELETE FROM cars");
    $stmt->execute();
    
    $count = $stmt->rowCount();
    
    echo "✅ Success: Removed $count cars from the database.";
} catch (PDOException $e) {
    echo "❌ Error: " . $e->getMessage();
}
