<?php
$host = 'localhost';
$user = 'root';
$pass = '';
$dbName = 'autonode_db';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbName;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);

    // Check if role column exists
    $stmt = $pdo->query("SHOW COLUMNS FROM users LIKE 'role'");
    if (!$stmt->fetch()) {
        $pdo->exec("ALTER TABLE users ADD COLUMN `role` VARCHAR(50) NOT NULL DEFAULT 'user'");
        echo "✅ Added 'role' column.<br>";
    } else {
        echo "ℹ️ 'role' column already exists.<br>";
    }

    // Insert admin user
    $email = 'admin@autonode.com';
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if (!$stmt->fetch()) {
        $hash = password_hash('admin123', PASSWORD_BCRYPT);
        $pdo->exec("INSERT INTO users (name, email, password_hash, role) VALUES ('Admin', 'admin@autonode.com', '$hash', 'admin')");
        echo "✅ Inserted default admin user.<br>";
    } else {
        // Force upgrade to admin if it exists
        $pdo->exec("UPDATE users SET role = 'admin' WHERE email = 'admin@autonode.com'");
        echo "ℹ️ Admin user already exists, ensured role is 'admin'.<br>";
    }

} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage();
}
