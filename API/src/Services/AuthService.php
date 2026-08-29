<?php

declare(strict_types=1);

namespace SecondChance\Api\Services;

use SecondChance\Api\Repositories\SessionRepository;
use SecondChance\Api\Repositories\UserRepository;

final class AuthService
{
    public function __construct(
        private readonly UserRepository $users,
        private readonly SessionRepository $sessions,
        private readonly int $ttlSeconds,
    ) {
    }

    /** @return array<string, mixed>|null */
    public function login(string $email, string $password): ?array
    {
        $user = $this->users->findByEmail($email);
        if ($user === null || $user['status'] !== 'ACTIVE' || !password_verify($password, (string) $user['password_hash'])) {
            password_verify($password, '$2y$12$6jOFBZ1y8nmM8XgHj4hVzuEnxLUmQAoMiQ0wddc7Pz/H6RnBS/pFC');
            return null;
        }
        unset($user['password_hash']);
        $this->users->markLogin((int) $user['id']);
        return ['user' => $this->publicUser($user), 'session' => $this->sessions->create((int) $user['id'], $this->ttlSeconds)];
    }

    /** @param array<string, mixed> $user @return array<string, mixed> */
    public function publicUser(array $user): array
    {
        return [
            'id' => (int) $user['id'],
            'email' => $user['email'],
            'displayName' => $user['display_name'],
            'roles' => array_values($user['roles'] ?? []),
        ];
    }
}
