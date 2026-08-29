<?php

declare(strict_types=1);

namespace SecondChance\Api\Repositories;

use PDO;
use RuntimeException;

final class TutorRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /** @return list<array<string, mixed>> */
    public function subjects(): array
    {
        return $this->pdo->query('SELECT id, name, slug FROM subjects WHERE is_active = 1 ORDER BY name')->fetchAll();
    }

    /** @param array<string, mixed> $filters @return array{items: list<array<string, mixed>>, total: int, page: int, pageSize: int} */
    public function publicList(array $filters): array
    {
        [$where, $params] = $this->publicWhere($filters);
        $count = $this->pdo->prepare('SELECT COUNT(*) FROM tutor_profiles tp WHERE ' . implode(' AND ', $where));
        $count->execute($params);
        $total = (int) $count->fetchColumn();

        $page = max(1, (int) ($filters['page'] ?? 1));
        $pageSize = min(48, max(1, (int) ($filters['pageSize'] ?? 12)));
        $offset = ($page - 1) * $pageSize;
        $sorts = [
            'rate_asc' => 'tp.hourly_rate IS NULL, tp.hourly_rate ASC, tp.display_name ASC',
            'rate_desc' => 'tp.hourly_rate IS NULL, tp.hourly_rate DESC, tp.display_name ASC',
            'experience_desc' => 'tp.years_experience IS NULL, tp.years_experience DESC, tp.display_name ASC',
            'name' => 'tp.display_name ASC',
            'newest' => 'tp.approved_at DESC, tp.display_name ASC',
        ];
        $order = $sorts[(string) ($filters['sort'] ?? 'newest')] ?? $sorts['newest'];
        $sql = 'SELECT tp.id, tp.slug, tp.display_name, tp.headline, tp.profile_description, tp.teaching_approach,
                       tp.profile_image_path, tp.years_experience, tp.province, tp.city, tp.area,
                       tp.offers_online, tp.offers_in_person, tp.travel_radius_km, tp.hourly_rate,
                       tp.rate_note, tp.languages, tp.availability, tp.public_whatsapp, tp.public_phone,
                       tp.public_email, tp.contact_preference, tp.contact_consent_at, tp.verification_status
                FROM tutor_profiles tp WHERE ' . implode(' AND ', $where) .
                ' ORDER BY ' . $order . ' LIMIT :limit OFFSET :offset';
        $statement = $this->pdo->prepare($sql);
        foreach ($params as $name => $value) {
            $statement->bindValue(':' . $name, $value);
        }
        $statement->bindValue(':limit', $pageSize, PDO::PARAM_INT);
        $statement->bindValue(':offset', $offset, PDO::PARAM_INT);
        $statement->execute();
        $items = $statement->fetchAll();
        $this->attachSubjects($items);
        return compact('items', 'total', 'page', 'pageSize');
    }

    /** @return array<string, mixed>|null */
    public function findPublicBySlug(string $slug): ?array
    {
        $statement = $this->pdo->prepare(
            'SELECT tp.id, tp.slug, tp.display_name, tp.headline, tp.profile_description, tp.teaching_approach,
                    tp.profile_image_path, tp.years_experience, tp.province, tp.city, tp.area,
                    tp.offers_online, tp.offers_in_person, tp.travel_radius_km, tp.hourly_rate,
                    tp.rate_note, tp.languages, tp.availability, tp.public_whatsapp, tp.public_phone,
                    tp.public_email, tp.contact_preference, tp.contact_consent_at, tp.verification_status
             FROM tutor_profiles tp
             WHERE tp.slug = :slug AND tp.verification_status = \'APPROVED\' AND tp.is_published = 1
             LIMIT 1',
        );
        $statement->execute(['slug' => $slug]);
        $profile = $statement->fetch();
        if ($profile === false) {
            return null;
        }
        $rows = [$profile];
        $this->attachSubjects($rows);
        $profile = $rows[0];
        $profile['qualifications'] = $this->qualifications((int) $profile['id'], true);
        return $profile;
    }

    public function isPublicProfile(int $id): bool
    {
        $statement = $this->pdo->prepare(
            'SELECT 1 FROM tutor_profiles WHERE id = :id AND verification_status = \'APPROVED\' AND is_published = 1',
        );
        $statement->execute(['id' => $id]);
        return (bool) $statement->fetchColumn();
    }

    /** @return array<string, mixed>|null */
    public function findByUser(int $userId): ?array
    {
        $statement = $this->pdo->prepare('SELECT * FROM tutor_profiles WHERE user_id = :user_id LIMIT 1');
        $statement->execute(['user_id' => $userId]);
        $profile = $statement->fetch();
        return $profile === false ? null : $this->hydratePrivateProfile($profile);
    }

    /** @return array<string, mixed>|null */
    public function findByIdForAdmin(int $id): ?array
    {
        $statement = $this->pdo->prepare(
            'SELECT tp.*, u.email AS account_email, u.display_name AS account_display_name
             FROM tutor_profiles tp INNER JOIN users u ON u.id = tp.user_id WHERE tp.id = :id LIMIT 1',
        );
        $statement->execute(['id' => $id]);
        $profile = $statement->fetch();
        return $profile === false ? null : $this->hydratePrivateProfile($profile);
    }

    /** @param array<string, mixed> $columns */
    public function updateOwnedProfile(int $userId, array $columns): void
    {
        $allowed = [
            'display_name', 'headline', 'profile_description', 'teaching_approach', 'profile_image_path',
            'years_experience', 'province', 'city', 'area', 'offers_online', 'offers_in_person',
            'travel_radius_km', 'hourly_rate', 'rate_note', 'languages', 'availability',
            'public_whatsapp', 'public_phone', 'public_email', 'contact_preference', 'contact_consent_at',
        ];
        $sets = [];
        $params = ['user_id' => $userId];
        foreach ($columns as $column => $value) {
            if (!in_array($column, $allowed, true)) {
                throw new RuntimeException('Unsafe tutor profile column.');
            }
            $sets[] = $column . ' = :' . $column;
            $params[$column] = $value;
        }
        $sets[] = "is_published = IF(verification_status IN ('APPROVED', 'SUBMITTED'), 0, is_published)";
        $sets[] = "verification_status = IF(verification_status IN ('APPROVED', 'SUBMITTED'), 'DRAFT', verification_status)";
        $sets[] = 'updated_at = NOW()';
        $statement = $this->pdo->prepare('UPDATE tutor_profiles SET ' . implode(', ', $sets) . ' WHERE user_id = :user_id');
        $statement->execute($params);
    }

    /** @param list<array{subjectId: int, levels: list<string>}> $selections */
    public function replaceOwnedSubjects(int $userId, array $selections): void
    {
        $profileId = $this->ownedProfileId($userId);
        $this->pdo->beginTransaction();
        try {
            $delete = $this->pdo->prepare('DELETE FROM tutor_subjects WHERE tutor_profile_id = :profile_id');
            $delete->execute(['profile_id' => $profileId]);
            $insert = $this->pdo->prepare(
                'INSERT INTO tutor_subjects (tutor_profile_id, subject_id, grade_or_level, created_at)
                 SELECT :profile_id, id, :level, NOW() FROM subjects WHERE id = :subject_id AND is_active = 1',
            );
            foreach ($selections as $selection) {
                foreach ($selection['levels'] as $level) {
                    $insert->execute(['profile_id' => $profileId, 'subject_id' => $selection['subjectId'], 'level' => $level]);
                    if ($insert->rowCount() !== 1) {
                        throw new RuntimeException('A selected subject does not exist.');
                    }
                }
            }
            $this->markTutorContentChanged($profileId);
            $this->pdo->commit();
        } catch (\Throwable $exception) {
            $this->pdo->rollBack();
            throw $exception;
        }
    }

    /** @param array<string, mixed> $data */
    public function createQualification(int $userId, array $data): int
    {
        $profileId = $this->ownedProfileId($userId);
        $statement = $this->pdo->prepare(
            'INSERT INTO tutor_qualifications
              (tutor_profile_id, qualification_name, institution_name, year_completed, verification_status, is_public, created_at, updated_at)
             VALUES (:profile_id, :name, :institution, :year, \'UNVERIFIED\', :is_public, NOW(), NOW())',
        );
        $statement->execute([
            'profile_id' => $profileId,
            'name' => $data['qualificationName'],
            'institution' => $data['institutionName'],
            'year' => $data['yearCompleted'],
            'is_public' => $data['isPublic'] ? 1 : 0,
        ]);
        $this->markTutorContentChanged($profileId);
        return (int) $this->pdo->lastInsertId();
    }

    /** @param array<string, mixed> $data */
    public function updateQualification(int $userId, int $qualificationId, array $data): bool
    {
        $profileId = $this->ownedProfileId($userId);
        $statement = $this->pdo->prepare(
            'UPDATE tutor_qualifications SET qualification_name = :name, institution_name = :institution,
                    year_completed = :year, verification_status = \'UNVERIFIED\', is_public = :is_public, updated_at = NOW()
             WHERE id = :id AND tutor_profile_id = :profile_id',
        );
        $statement->execute([
            'name' => $data['qualificationName'], 'institution' => $data['institutionName'],
            'year' => $data['yearCompleted'], 'is_public' => $data['isPublic'] ? 1 : 0,
            'id' => $qualificationId, 'profile_id' => $profileId,
        ]);
        if ($statement->rowCount() > 0) {
            $this->markTutorContentChanged($profileId);
            return true;
        }
        return false;
    }

    public function deleteQualification(int $userId, int $qualificationId): bool
    {
        $profileId = $this->ownedProfileId($userId);
        $statement = $this->pdo->prepare('DELETE FROM tutor_qualifications WHERE id = :id AND tutor_profile_id = :profile_id');
        $statement->execute(['id' => $qualificationId, 'profile_id' => $profileId]);
        if ($statement->rowCount() > 0) {
            $this->markTutorContentChanged($profileId);
            return true;
        }
        return false;
    }

    public function submit(int $userId): void
    {
        $statement = $this->pdo->prepare(
            "UPDATE tutor_profiles SET verification_status = 'SUBMITTED', submitted_at = NOW(), is_published = 0, updated_at = NOW()
             WHERE user_id = :user_id AND verification_status IN ('DRAFT', 'NEEDS_CHANGES', 'REJECTED')",
        );
        $statement->execute(['user_id' => $userId]);
        if ($statement->rowCount() !== 1) {
            throw new RuntimeException('This profile cannot be submitted from its current status.');
        }
    }

    /** @param array<string, mixed> $filters @return array{items: list<array<string, mixed>>, total: int, page: int, pageSize: int} */
    public function adminList(array $filters): array
    {
        $where = ['1 = 1'];
        $params = [];
        $status = strtoupper(trim((string) ($filters['status'] ?? '')));
        if ($status !== '' && $status !== 'ALL') {
            $where[] = 'tp.verification_status = :status';
            $params['status'] = $status;
        }
        $q = trim((string) ($filters['q'] ?? ''));
        if ($q !== '') {
            $where[] = '(LOWER(tp.display_name) LIKE :q_name OR LOWER(u.email) LIKE :q_email)';
            $params['q_name'] = '%' . strtolower($q) . '%';
            $params['q_email'] = '%' . strtolower($q) . '%';
        }
        $page = max(1, (int) ($filters['page'] ?? 1));
        $pageSize = min(100, max(1, (int) ($filters['pageSize'] ?? 20)));
        $count = $this->pdo->prepare('SELECT COUNT(*) FROM tutor_profiles tp INNER JOIN users u ON u.id = tp.user_id WHERE ' . implode(' AND ', $where));
        $count->execute($params);
        $total = (int) $count->fetchColumn();
        $statement = $this->pdo->prepare(
            'SELECT tp.id, tp.user_id, tp.slug, tp.display_name, tp.province, tp.city, tp.verification_status,
                    tp.is_published, tp.submitted_at, tp.updated_at, u.email AS account_email
             FROM tutor_profiles tp INNER JOIN users u ON u.id = tp.user_id
             WHERE ' . implode(' AND ', $where) . '
             ORDER BY COALESCE(tp.submitted_at, tp.updated_at) DESC LIMIT :limit OFFSET :offset',
        );
        foreach ($params as $name => $value) {
            $statement->bindValue(':' . $name, $value);
        }
        $statement->bindValue(':limit', $pageSize, PDO::PARAM_INT);
        $statement->bindValue(':offset', ($page - 1) * $pageSize, PDO::PARAM_INT);
        $statement->execute();
        $items = $statement->fetchAll();
        $this->attachSubjects($items);
        return compact('items', 'total', 'page', 'pageSize');
    }

    /** @param array<string, mixed> $changes */
    public function moderate(int $profileId, array $changes): void
    {
        $sets = [];
        $params = ['id' => $profileId];
        $allowed = ['verification_status', 'is_published', 'admin_notes', 'review_feedback', 'approved_at', 'approved_by_user_id'];
        foreach ($changes as $column => $value) {
            if (!in_array($column, $allowed, true)) {
                throw new RuntimeException('Unsafe moderation column.');
            }
            $sets[] = $column . ' = :' . $column;
            $params[$column] = $value;
        }
        $sets[] = 'updated_at = NOW()';
        $statement = $this->pdo->prepare('UPDATE tutor_profiles SET ' . implode(', ', $sets) . ' WHERE id = :id');
        $statement->execute($params);
        if ($statement->rowCount() !== 1) {
            throw new RuntimeException('Tutor profile was not found or was not changed.');
        }
    }

    /** @param array<string, mixed> $filters @return array{0: list<string>, 1: array<string, mixed>} */
    private function publicWhere(array $filters): array
    {
        $where = ["tp.verification_status = 'APPROVED'", 'tp.is_published = 1'];
        $params = [];
        foreach (['province', 'city', 'area'] as $field) {
            $value = trim((string) ($filters[$field] ?? ''));
            if ($value !== '') {
                $where[] = 'LOWER(tp.' . $field . ') = :' . $field;
                $params[$field] = strtolower($value);
            }
        }
        $q = trim((string) ($filters['q'] ?? ''));
        if ($q !== '') {
            $where[] = "(LOWER(CONCAT_WS(' ', tp.display_name, tp.headline, tp.profile_description, tp.city, tp.area)) LIKE :q
                        OR EXISTS (SELECT 1 FROM tutor_subjects qts INNER JOIN subjects qs ON qs.id = qts.subject_id
                                   WHERE qts.tutor_profile_id = tp.id AND LOWER(qs.name) LIKE :q_subject))";
            $params['q'] = '%' . strtolower($q) . '%';
            $params['q_subject'] = '%' . strtolower($q) . '%';
        }
        $subject = trim((string) ($filters['subject'] ?? ''));
        if ($subject !== '') {
            $where[] = 'EXISTS (SELECT 1 FROM tutor_subjects sts INNER JOIN subjects ss ON ss.id = sts.subject_id
                                WHERE sts.tutor_profile_id = tp.id AND (ss.slug = :subject_slug OR LOWER(ss.name) = :subject_name))';
            $params['subject_slug'] = strtolower($subject);
            $params['subject_name'] = strtolower($subject);
        }
        $level = trim((string) ($filters['level'] ?? ''));
        if ($level !== '') {
            $where[] = 'EXISTS (SELECT 1 FROM tutor_subjects lts WHERE lts.tutor_profile_id = tp.id AND LOWER(lts.grade_or_level) = :level)';
            $params['level'] = strtolower($level);
        }
        $mode = strtolower(trim((string) ($filters['mode'] ?? '')));
        if ($mode === 'online') {
            $where[] = 'tp.offers_online = 1';
        } elseif (in_array($mode, ['in-person', 'in_person', 'inperson'], true)) {
            $where[] = 'tp.offers_in_person = 1';
        } elseif ($mode === 'both') {
            $where[] = 'tp.offers_online = 1 AND tp.offers_in_person = 1';
        }
        foreach (['minRate' => '>=', 'maxRate' => '<='] as $field => $operator) {
            if (isset($filters[$field]) && is_numeric($filters[$field])) {
                $where[] = 'tp.hourly_rate ' . $operator . ' :' . $field;
                $params[$field] = (float) $filters[$field];
            }
        }
        return [$where, $params];
    }

    /** @param list<array<string, mixed>> $profiles */
    private function attachSubjects(array &$profiles): void
    {
        if ($profiles === []) {
            return;
        }
        $ids = array_map(static fn (array $profile): int => (int) $profile['id'], $profiles);
        $placeholders = implode(',', array_fill(0, count($ids), '?'));
        $statement = $this->pdo->prepare(
            "SELECT ts.tutor_profile_id, s.id, s.name, s.slug, ts.grade_or_level
             FROM tutor_subjects ts INNER JOIN subjects s ON s.id = ts.subject_id
             WHERE ts.tutor_profile_id IN ($placeholders) ORDER BY s.name, ts.grade_or_level",
        );
        $statement->execute($ids);
        $byProfile = [];
        foreach ($statement->fetchAll() as $row) {
            $profileId = (int) $row['tutor_profile_id'];
            $subjectId = (int) $row['id'];
            $byProfile[$profileId][$subjectId] ??= [
                'id' => $subjectId, 'name' => $row['name'], 'slug' => $row['slug'], 'levels' => [],
            ];
            $byProfile[$profileId][$subjectId]['levels'][] = $row['grade_or_level'];
        }
        foreach ($profiles as &$profile) {
            $profile['subjects'] = array_values($byProfile[(int) $profile['id']] ?? []);
        }
    }

    /** @return list<array<string, mixed>> */
    private function qualifications(int $profileId, bool $publicOnly): array
    {
        $sql = 'SELECT id, qualification_name, institution_name, year_completed, verification_status, is_public
                FROM tutor_qualifications WHERE tutor_profile_id = :profile_id';
        if ($publicOnly) {
            $sql .= ' AND is_public = 1';
        }
        $sql .= ' ORDER BY COALESCE(year_completed, 0) DESC, qualification_name';
        $statement = $this->pdo->prepare($sql);
        $statement->execute(['profile_id' => $profileId]);
        return $statement->fetchAll();
    }

    /** @param array<string, mixed> $profile @return array<string, mixed> */
    private function hydratePrivateProfile(array $profile): array
    {
        $rows = [$profile];
        $this->attachSubjects($rows);
        $profile = $rows[0];
        $profile['qualifications'] = $this->qualifications((int) $profile['id'], false);
        return $profile;
    }

    private function ownedProfileId(int $userId): int
    {
        $statement = $this->pdo->prepare('SELECT id FROM tutor_profiles WHERE user_id = :user_id');
        $statement->execute(['user_id' => $userId]);
        $id = $statement->fetchColumn();
        if ($id === false) {
            throw new RuntimeException('Tutor profile was not found.');
        }
        return (int) $id;
    }

    private function markTutorContentChanged(int $profileId): void
    {
        $statement = $this->pdo->prepare(
            "UPDATE tutor_profiles SET
               is_published = IF(verification_status IN ('APPROVED', 'SUBMITTED'), 0, is_published),
               verification_status = IF(verification_status IN ('APPROVED', 'SUBMITTED'), 'DRAFT', verification_status),
               updated_at = NOW()
             WHERE id = :id",
        );
        $statement->execute(['id' => $profileId]);
    }
}
