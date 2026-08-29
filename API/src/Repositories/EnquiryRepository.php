<?php

declare(strict_types=1);

namespace SecondChance\Api\Repositories;

use PDO;

final class EnquiryRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /** @param array<string, mixed> $data */
    public function createTutorReport(array $data): int
    {
        $statement = $this->pdo->prepare(
            'INSERT INTO enquiries
              (type, tutor_profile_id, reason, message, contact_name, contact_email, contact_phone, status, created_at)
             VALUES
              (\'TUTOR_REPORT\', :tutor_profile_id, :reason, :message, :contact_name, :contact_email, :contact_phone, \'NEW\', NOW())',
        );
        $statement->execute([
            'tutor_profile_id' => $data['tutorProfileId'],
            'reason' => $data['reason'],
            'message' => $data['message'],
            'contact_name' => $data['contactName'] ?: null,
            'contact_email' => $data['contactEmail'] ?: null,
            'contact_phone' => $data['contactPhone'] ?: null,
        ]);
        return (int) $this->pdo->lastInsertId();
    }
}
