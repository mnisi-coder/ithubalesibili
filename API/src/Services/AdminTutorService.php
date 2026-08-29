<?php

declare(strict_types=1);

namespace SecondChance\Api\Services;

use RuntimeException;
use SecondChance\Api\Repositories\AuditLogRepository;
use SecondChance\Api\Repositories\TutorRepository;

final class AdminTutorService
{
    public function __construct(
        private readonly TutorRepository $tutors,
        private readonly TutorProfileService $profileMapper,
        private readonly AuditLogRepository $audit,
    ) {
    }

    /** @param array<string, mixed> $filters @return array<string, mixed> */
    public function list(array $filters): array
    {
        $result = $this->tutors->adminList($filters);
        $result['items'] = array_map(static function (array $profile): array {
            $levels = [];
            foreach ($profile['subjects'] ?? [] as $subject) {
                $levels = array_merge($levels, $subject['levels']);
            }
            $completionFields = [$profile['display_name'], $profile['province'], $profile['city'], $profile['subjects']];
            return [
                'id' => (int) $profile['id'], 'userId' => (int) $profile['user_id'], 'slug' => $profile['slug'],
                'displayName' => $profile['display_name'], 'accountEmail' => $profile['account_email'],
                'province' => $profile['province'], 'city' => $profile['city'], 'subjects' => $profile['subjects'],
                'levels' => array_values(array_unique($levels)), 'verificationStatus' => $profile['verification_status'],
                'isPublished' => (bool) $profile['is_published'], 'submittedAt' => $profile['submitted_at'],
                'profileCompletion' => (int) round(count(array_filter($completionFields)) / count($completionFields) * 100),
            ];
        }, $result['items']);
        return $result;
    }

    /** @return array<string, mixed> */
    public function get(int $profileId): array
    {
        $profile = $this->tutors->findByIdForAdmin($profileId);
        if ($profile === null) {
            throw new RuntimeException('Tutor profile was not found.');
        }
        return $this->mapAdmin($profile);
    }

    /** @return array<string, mixed> */
    public function action(int $actorUserId, int $profileId, string $action, ?string $note): array
    {
        $profile = $this->tutors->findByIdForAdmin($profileId);
        if ($profile === null) {
            throw new RuntimeException('Tutor profile was not found.');
        }
        if ((int) $profile['user_id'] === $actorUserId) {
            throw new RuntimeException('Administrators cannot moderate their own tutor profile.');
        }
        $status = (string) $profile['verification_status'];
        $note = trim(strip_tags($note ?? ''));
        $changes = [];
        switch ($action) {
            case 'approve':
                $this->requireStatus($status, ['SUBMITTED']);
                $changes = ['verification_status' => 'APPROVED', 'approved_at' => date('Y-m-d H:i:s'), 'approved_by_user_id' => $actorUserId, 'review_feedback' => null];
                break;
            case 'request-changes':
                $this->requireStatus($status, ['SUBMITTED']);
                if ($note === '') {
                    throw new RuntimeException('A tutor-facing explanation is required when requesting changes.');
                }
                $changes = ['verification_status' => 'NEEDS_CHANGES', 'is_published' => 0, 'review_feedback' => $note];
                break;
            case 'reject':
                $this->requireStatus($status, ['SUBMITTED', 'NEEDS_CHANGES']);
                if ($note === '') {
                    throw new RuntimeException('A reason is required when rejecting a tutor.');
                }
                $changes = ['verification_status' => 'REJECTED', 'is_published' => 0, 'review_feedback' => $note];
                break;
            case 'suspend':
                $this->requireStatus($status, ['APPROVED']);
                if ($note === '') {
                    throw new RuntimeException('An internal reason is required when suspending a profile.');
                }
                $changes = ['verification_status' => 'SUSPENDED', 'is_published' => 0, 'admin_notes' => $note];
                break;
            case 'publish':
                $this->requireStatus($status, ['APPROVED']);
                $changes = ['is_published' => 1];
                break;
            case 'unpublish':
                $changes = ['is_published' => 0];
                break;
            default:
                throw new RuntimeException('Unsupported moderation action.');
        }
        if ($note !== '' && !isset($changes['admin_notes']) && !in_array($action, ['request-changes', 'reject'], true)) {
            $changes['admin_notes'] = $note;
        }
        $this->tutors->moderate($profileId, $changes);
        $this->audit->record($actorUserId, 'ADMIN_TUTOR_' . strtoupper(str_replace('-', '_', $action)), 'tutor_profile', $profileId, ['fromStatus' => $status]);
        return $this->get($profileId);
    }

    /** @param list<string> $allowed */
    private function requireStatus(string $actual, array $allowed): void
    {
        if (!in_array($actual, $allowed, true)) {
            throw new RuntimeException('This action is not allowed while the profile is ' . $actual . '.');
        }
    }

    /** @param array<string, mixed> $profile @return array<string, mixed> */
    private function mapAdmin(array $profile): array
    {
        return [
            'id' => (int) $profile['id'], 'userId' => (int) $profile['user_id'], 'slug' => $profile['slug'],
            'displayName' => $profile['display_name'], 'accountEmail' => $profile['account_email'],
            'headline' => $profile['headline'], 'profileDescription' => $profile['profile_description'],
            'teachingApproach' => $profile['teaching_approach'], 'profileImagePath' => $profile['profile_image_path'],
            'yearsExperience' => $profile['years_experience'] === null ? null : (int) $profile['years_experience'],
            'province' => $profile['province'], 'city' => $profile['city'], 'area' => $profile['area'],
            'offersOnline' => (bool) $profile['offers_online'], 'offersInPerson' => (bool) $profile['offers_in_person'],
            'travelRadiusKm' => $profile['travel_radius_km'] === null ? null : (int) $profile['travel_radius_km'],
            'hourlyRate' => $profile['hourly_rate'] === null ? null : (float) $profile['hourly_rate'], 'rateNote' => $profile['rate_note'],
            'languages' => $this->decodeList($profile['languages']), 'availability' => $this->decodeList($profile['availability']),
            'publicWhatsapp' => $profile['public_whatsapp'], 'publicPhone' => $profile['public_phone'], 'publicEmail' => $profile['public_email'],
            'contactPreference' => $profile['contact_preference'], 'contactConsent' => $profile['contact_consent_at'] !== null,
            'verificationStatus' => $profile['verification_status'], 'isPublished' => (bool) $profile['is_published'],
            'adminNotes' => $profile['admin_notes'], 'reviewFeedback' => $profile['review_feedback'],
            'submittedAt' => $profile['submitted_at'], 'approvedAt' => $profile['approved_at'],
            'subjects' => array_values($profile['subjects'] ?? []),
            'qualifications' => array_map(static fn (array $q): array => [
                'id' => (int) $q['id'], 'qualificationName' => $q['qualification_name'], 'institutionName' => $q['institution_name'],
                'yearCompleted' => $q['year_completed'] === null ? null : (int) $q['year_completed'],
                'verificationStatus' => $q['verification_status'], 'isPublic' => (bool) $q['is_public'],
            ], $profile['qualifications'] ?? []),
        ];
    }

    /** @return list<string> */
    private function decodeList(mixed $value): array
    {
        $decoded = is_string($value) ? json_decode($value, true) : null;
        return is_array($decoded) ? array_values(array_filter($decoded, 'is_string')) : [];
    }
}
