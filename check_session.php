<?php
// ==========================================
//   AutoNode — api/check_session.php
//   GET — returns current logged-in user
// ==========================================
session_start();
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');

if (!empty($_SESSION['user_id'])) {
    jsonResponse([
        'logged_in' => true,
        'user' => [
            'id'    => (int) $_SESSION['user_id'],
            'name'  => $_SESSION['name'],
            'email' => $_SESSION['email'],
            'role'  => $_SESSION['role'] ?? 'user',
        ]
    ]);
} else {
    jsonResponse(['logged_in' => false]);
}
