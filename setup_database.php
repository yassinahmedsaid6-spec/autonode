<?php
// ==========================================
//   AutoNode — setup_database.php
//   Run this ONCE in your browser to create
//   the database and all tables.
//   http://localhost/antigravity web/setup_database.php
// ==========================================

// Connect without selecting a DB first
$host = 'localhost';
$user = 'root';
$pass = '';
$dbName = 'autonode_db';

try {
    $pdo = new PDO("mysql:host=$host;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);

    // 1. Create the database
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbName` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    echo "✅ Database <strong>$dbName</strong> created (or already exists).<br><br>";

    // 2. Select it
    $pdo->exec("USE `$dbName`");

    // 3. Create users table
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `users` (
            `id`            INT          NOT NULL AUTO_INCREMENT,
            `name`          VARCHAR(100) NOT NULL,
            `email`         VARCHAR(150) NOT NULL,
            `password_hash` VARCHAR(255) NOT NULL,
            `role`          VARCHAR(50)  NOT NULL DEFAULT 'user',
            `created_at`    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`),
            UNIQUE KEY `email` (`email`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "✅ Table <strong>users</strong> created (or already exists).<br>";

    // 4. Create cars table
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `cars` (
            `id`            INT           NOT NULL AUTO_INCREMENT,
            `user_id`       INT           DEFAULT NULL,
            `name`          VARCHAR(100)  NOT NULL DEFAULT 'Owner',
            `make`          VARCHAR(100)  NOT NULL,
            `model`         VARCHAR(100)  NOT NULL,
            `year`          INT           NOT NULL,
            `price`         BIGINT        NOT NULL,
            `fuel`          VARCHAR(50)   DEFAULT NULL,
            `car_condition` VARCHAR(50)   DEFAULT NULL,
            `bodyStyle`     VARCHAR(50)   DEFAULT NULL,
            `color`         VARCHAR(100)  DEFAULT NULL,
            `interiorColor` VARCHAR(100)  DEFAULT NULL,
            `transmission`  VARCHAR(50)   DEFAULT NULL,
            `location`      VARCHAR(200)  DEFAULT NULL,
            `mileage`       INT           DEFAULT 0,
            `description`   TEXT          DEFAULT NULL,
            `phone`         VARCHAR(20)   DEFAULT NULL,
            `images`        JSON          DEFAULT NULL,
            `created_at`    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`),
            KEY `user_id` (`user_id`),
            CONSTRAINT `fk_cars_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "✅ Table <strong>cars</strong> created (or already exists).<br><br>";

    // 5. Create messages table
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `messages` (
            `id`           INT          NOT NULL AUTO_INCREMENT,
            `car_id`       INT          DEFAULT NULL,
            `sender_name`  VARCHAR(100) NOT NULL,
            `sender_email` VARCHAR(150) NOT NULL,
            `message_text` TEXT         NOT NULL,
            `created_at`   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    echo "✅ Table <strong>messages</strong> created (or already exists).<br><br>";

    echo "<hr>";
    echo "<h3 style='color:green;'>✅ Setup complete!</h3>";
    echo "<p>You can now <a href='index.html'>open the AutoNode site</a>.</p>";
    echo "<p style='color:#999; font-size:13px;'>Delete or restrict access to this file on a production server.</p>";

} catch (PDOException $e) {
    echo "<h3 style='color:red;'>❌ Setup failed</h3>";
    echo "<pre>" . htmlspecialchars($e->getMessage()) . "</pre>";
    echo "<p>Make sure XAMPP is running and MySQL is active.</p>";
}
