<?php
// test.php - Test Database Connection

// Include the database connection file
require_once 'db.php';

// If the script reaches this point, the connection was successful because
// db.php would have stopped execution (via die()) on failure.

if (isset($pdo)) {
    echo "<h1>Database Connection Successful!</h1>";
    echo "<p>Connected successfully to the database using PDO.</p>";
} else {
    echo "<h1>Connection Failed!</h1>";
    echo "<p>The database connection variable (\$pdo) is not set.</p>";
}
?>
