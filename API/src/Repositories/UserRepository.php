<?php

declare(strict_types=1);

namespace SecondChance\Api\Repositories;

use PDO;

final class UserRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /** @return array<string, mixed>|null */
    public function findByEmail(string $email): ?array
    {
        $statement = $this->pdo->prepare('SELECT id, email, password_hash, display_name, status FROM users WHERE email = :email LIMIT 1');
        $statement->execute(['email' => strtolower(trim($email))]);
        $user = $statement->fetch();
        return $user === false ? null : $this->withRoles($user);
    }

    /** @return array<string, mixed>|null */
    public function findById(int $id): ?array
    {
        $statement = $this->pdo->prepare('SELECT id, email, display_name, status FROM users WHERE id = :id LIMIT 1');
        $statement->execute(['id' => $id]);
        $user = $statement->fetch();
        return $user === false ? null : $this->withRoles($user);
    }

    public function markLogin(int $userId): void
    {
        $statement = $this->pdo->prepare('UPDATE users SET last_login_at = NOW() WHERE id = :id');
        $statement->execute(['id' => $userId]);
    }

    /** @param array<string, mixed> $user @return array<string, mixed> */
    private function withRoles(array $user): array
    {
        $statement = $this->pdo->prepare(
            'SELECT r.code FROM roles r INNER JOIN user_roles ur ON ur.role_id = r.id WHERE ur.user_id = :user_id ORDER BY r.code',
        );
        $statement->execute(['user_id' => $user['id']]);
        $user['roles'] = array_column($statement->fetchAll(), 'code');
        return $user;
    }
}
