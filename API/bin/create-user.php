<?php

declare(strict_types=1);

use Dotenv\Dotenv;
use SecondChance\Api\Config\Settings;
use SecondChance\Api\Support\Database;

require dirname(__DIR__) . '/vendor/autoload.php';

$projectRoot = dirname(__DIR__);
if (!is_file($projectRoot . '/config.local.php')) {
    Dotenv::createImmutable($projectRoot)->safeLoad();
}

[$script, $email, $role, $displayName] = array_pad($argv, 4, null);
$email = strtolower(trim((string) $email));
$role = strtoupper(trim((string) $role));
$displayName = trim((string) $displayName);
if (filter_var($email, FILTER_VALIDATE_EMAIL) === false || !in_array($role, ['SUPER_ADMIN', 'ADMIN', 'TUTOR'], true) || $displayName === '') {
    fwrite(STDERR, "Usage: php bin/create-user.php email@example.com SUPER_ADMIN|ADMIN|TUTOR \"Display Name\"\n");
    exit(1);
}
$password = (string) (getenv('CREATE_USER_PASSWORD') !== false
    ? getenv('CREATE_USER_PASSWORD')
    : ($_ENV['CREATE_USER_PASSWORD'] ?? ''));
if ($password === '') {
    $password = (string) readline('Password (input may be visible): ');
}
if (strlen($password) < 12) {
    fwrite(STDERR, "Password must be at least 12 characters.\n");
    exit(1);
}

$pdo = Database::connect(Settings::load()['db']);
$algorithm = defined('PASSWORD_ARGON2ID') ? PASSWORD_ARGON2ID : PASSWORD_BCRYPT;
$options = $algorithm === PASSWORD_BCRYPT ? ['cost' => 12] : [];
$hash = password_hash($password, $algorithm, $options);
$slugBase = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $displayName) ?? '', '-')) ?: 'tutor';

$pdo->beginTransaction();
try {
    $insert = $pdo->prepare('INSERT INTO users (email, password_hash, display_name, status, created_at, updated_at) VALUES (:email, :hash, :name, \'ACTIVE\', NOW(), NOW())');
    $insert->execute(['email' => $email, 'hash' => $hash, 'name' => $displayName]);
    $userId = (int) $pdo->lastInsertId();
    $roleInsert = $pdo->prepare('INSERT INTO user_roles (user_id, role_id) SELECT :user_id, id FROM roles WHERE code = :role');
    $roleInsert->execute(['user_id' => $userId, 'role' => $role]);
    if ($roleInsert->rowCount() !== 1) {
        throw new RuntimeException('Role seed is missing. Run migrations first.');
    }
    if ($role === 'TUTOR') {
        $slug = $slugBase . '-' . bin2hex(random_bytes(3));
        $profile = $pdo->prepare(
            'INSERT INTO tutor_profiles (user_id, slug, display_name, verification_status, is_published, created_at, updated_at)
             VALUES (:user_id, :slug, :display_name, \'DRAFT\', 0, NOW(), NOW())',
        );
        $profile->execute(['user_id' => $userId, 'slug' => $slug, 'display_name' => $displayName]);
    }
    $pdo->commit();
    fwrite(STDOUT, "Created $role account for $email.\n");
} catch (Throwable $exception) {
    $pdo->rollBack();
    fwrite(STDERR, "User creation failed: {$exception->getMessage()}\n");
    exit(1);
}
