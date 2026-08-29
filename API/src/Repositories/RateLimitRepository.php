<?php

declare(strict_types=1);

namespace SecondChance\Api\Repositories;

use PDO;

final class RateLimitRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    public function consume(string $identity, int $limit, int $windowSeconds): bool
    {
        $key = hash('sha256', $identity);
        $statement = $this->pdo->prepare(
            'INSERT INTO api_rate_limits (bucket_key, hit_count, window_started_at, expires_at)
             VALUES (:bucket_key, 1, NOW(), DATE_ADD(NOW(), INTERVAL :window_seconds SECOND))
             ON DUPLICATE KEY UPDATE
               hit_count = IF(expires_at <= NOW(), 1, hit_count + 1),
               window_started_at = IF(expires_at <= NOW(), NOW(), window_started_at),
               expires_at = IF(expires_at <= NOW(), DATE_ADD(NOW(), INTERVAL :window_seconds_again SECOND), expires_at)',
        );
        $statement->bindValue(':bucket_key', $key);
        $statement->bindValue(':window_seconds', $windowSeconds, PDO::PARAM_INT);
        $statement->bindValue(':window_seconds_again', $windowSeconds, PDO::PARAM_INT);
        $statement->execute();

        $read = $this->pdo->prepare('SELECT hit_count FROM api_rate_limits WHERE bucket_key = :bucket_key');
        $read->execute(['bucket_key' => $key]);
        return (int) $read->fetchColumn() <= $limit;
    }
}
