<?php

declare(strict_types=1);

namespace SecondChance\Api\Repositories;

use DateTimeImmutable;
use PDO;

final class SessionRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /** @return array{token: string, csrfToken: string, expiresAt: string} */
    public function create(int $userId, int $ttlSeconds): array
    {
        $token = bin2hex(random_bytes(32));
        $csrfToken = bin2hex(random_bytes(32));
        $expiresAt = (new DateTimeImmutable('now'))->modify('+' . $ttlSeconds . ' seconds');
        $statement = $this->pdo->prepare(
            'INSERT INTO sessions (user_id, token_hash, csrf_token_hash, expires_at, created_at, last_used_at)
             VALUES (:user_id, :token_hash, :csrf_token_hash, :expires_at, NOW(), NOW())',
        );
        $statement->execute([
            'user_id' => $userId,
            'token_hash' => hash('sha256', $token),
            'csrf_token_hash' => hash('sha256', $csrfToken),
            'expires_at' => $expiresAt->format('Y-m-d H:i:s'),
        ]);

        return ['token' => $token, 'csrfToken' => $csrfToken, 'expiresAt' => $expiresAt->format(DATE_ATOM)];
    }

    /** @return array<string, mixed>|null */
    public function findActive(string $token): ?array
    {
        $statement = $this->pdo->prepare(
            'SELECT id, user_id, csrf_token_hash, expires_at
             FROM sessions
             WHERE token_hash = :token_hash AND revoked_at IS NULL AND expires_at > NOW()
             LIMIT 1',
        );
        $statement->execute(['token_hash' => hash('sha256', $token)]);
        $session = $statement->fetch();
        if ($session === false) {
            return null;
        }

        $touch = $this->pdo->prepare('UPDATE sessions SET last_used_at = NOW() WHERE id = :id');
        $touch->execute(['id' => $session['id']]);
        return $session;
    }

    public function revoke(int $sessionId): void
    {
        $statement = $this->pdo->prepare('UPDATE sessions SET revoked_at = COALESCE(revoked_at, NOW()) WHERE id = :id');
        $statement->execute(['id' => $sessionId]);
    }
}
