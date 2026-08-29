<?php

declare(strict_types=1);

namespace SecondChance\Api\Repositories;

use PDO;

final class AuditLogRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /** @param array<string, mixed> $metadata */
    public function record(?int $actorUserId, string $action, string $entityType, ?int $entityId, array $metadata = []): void
    {
        $statement = $this->pdo->prepare(
            'INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, metadata, created_at)
             VALUES (:actor, :action, :entity_type, :entity_id, :metadata, NOW())',
        );
        $statement->execute([
            'actor' => $actorUserId,
            'action' => $action,
            'entity_type' => $entityType,
            'entity_id' => $entityId,
            'metadata' => $metadata === [] ? null : json_encode($metadata, JSON_UNESCAPED_SLASHES),
        ]);
    }
}
