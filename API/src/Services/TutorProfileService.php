<?php

declare(strict_types=1);

namespace SecondChance\Api\Services;

use RuntimeException;
use SecondChance\Api\Repositories\AuditLogRepository;
use SecondChance\Api\Repositories\TutorRepository;
use SecondChance\Api\Support\ValidationException;
use SecondChance\Api\Validators\TutorProfileValidator;

final class TutorProfileService
{
    public function __construct(
        private readonly TutorRepository $tutors,
        private readonly TutorProfileValidator $validator,
        private readonly AuditLogRepository $audit,
    ) {
    }

    /** @return array<string, mixed> */
    public function get(int $userId): array
    {
        $profile = $this->tutors->findByUser($userId);
        if ($profile === null) {
            throw new RuntimeException('Tutor profile was not found.');
        }
        return $this->map($profile);
    }

    /** @param array<string, mixed> $input @return array<string, mixed> */
    public function update(int $userId, array $input): array
    {
        $this->tutors->updateOwnedProfile($userId, $this->validator->profile($input));
        $profile = $this->get($userId);
        $this->audit->record($userId, 'TUTOR_PROFILE_UPDATED', 'tutor_profile', (int) $profile['id']);
        return $profile;
    }

    /** @param mixed $input @return array<string, mixed> */
    public function replaceSubjects(int $userId, mixed $input): array
    {
        $this->tutors->replaceOwnedSubjects($userId, $this->validator->subjects($input));
        $profile = $this->get($userId);
        $this->audit->record($userId, 'TUTOR_SUBJECTS_UPDATED', 'tutor_profile', (int) $profile['id']);
        return $profile;
    }

    /** @param array<string, mixed> $input @return array<string, mixed> */
    public function createQualification(int $userId, array $input): array
    {
        $id = $this->tutors->createQualification($userId, $this->validator->qualification($input));
        $profile = $this->get($userId);
        $this->audit->record($userId, 'TUTOR_QUALIFICATION_CREATED', 'tutor_qualification', $id);
        return $profile;
    }

    /** @param array<string, mixed> $input @return array<string, mixed> */
    public function updateQualification(int $userId, int $qualificationId, array $input): array
    {
        if (!$this->tutors->updateQualification($userId, $qualificationId, $this->validator->qualification($input))) {
            throw new RuntimeException('Qualification was not found.');
        }
        $this->audit->record($userId, 'TUTOR_QUALIFICATION_UPDATED', 'tutor_qualification', $qualificationId);
        return $this->get($userId);
    }

    /** @return array<string, mixed> */
    public function deleteQualification(int $userId, int $qualificationId): array
    {
        if (!$this->tutors->deleteQualification($userId, $qualificationId)) {
            throw new RuntimeException('Qualification was not found.');
        }
        $this->audit->record($userId, 'TUTOR_QUALIFICATION_DELETED', 'tutor_qualification', $qualificationId);
        return $this->get($userId);
    }

    /** @return array<string, mixed> */
    public function submit(int $userId): array
    {
        $profile = $this->get($userId);
        $errors = [];
        foreach (['displayName', 'headline', 'profileDescription', 'teachingApproach', 'province', 'city'] as $field) {
            if (empty($profile[$field])) {
                $errors[$field] = 'Complete this field before submitting.';
            }
        }
        if (!$profile['offersOnline'] && !$profile['offersInPerson']) {
            $errors['lessonOptions'] = 'Choose online lessons, in-person lessons or both.';
        }
        if ($profile['subjects'] === []) {
            $errors['subjects'] = 'Choose at least one subject and learner level.';
        }
        if ($errors !== []) {
            throw new ValidationException($errors, 'Complete your profile before submitting it for review.');
        }
        $this->tutors->submit($userId);
        $this->audit->record($userId, 'TUTOR_PROFILE_SUBMITTED', 'tutor_profile', (int) $profile['id']);
        return $this->get($userId);
    }

    /** @param array<string, mixed> $profile @return array<string, mixed> */
    private function map(array $profile): array
    {
        $data = [
            'id' => (int) $profile['id'], 'slug' => $profile['slug'],
            'displayName' => $profile['display_name'], 'headline' => $profile['headline'],
            'profileDescription' => $profile['profile_description'], 'teachingApproach' => $profile['teaching_approach'],
            'profileImagePath' => $profile['profile_image_path'],
            'yearsExperience' => $profile['years_experience'] === null ? null : (int) $profile['years_experience'],
            'province' => $profile['province'], 'city' => $profile['city'], 'area' => $profile['area'],
            'offersOnline' => (bool) $profile['offers_online'], 'offersInPerson' => (bool) $profile['offers_in_person'],
            'travelRadiusKm' => $profile['travel_radius_km'] === null ? null : (int) $profile['travel_radius_km'],
            'hourlyRate' => $profile['hourly_rate'] === null ? null : (float) $profile['hourly_rate'],
            'rateNote' => $profile['rate_note'],
            'languages' => $this->decodeList($profile['languages']), 'availability' => $this->decodeList($profile['availability']),
            'publicWhatsapp' => $profile['public_whatsapp'], 'publicPhone' => $profile['public_phone'],
            'publicEmail' => $profile['public_email'], 'contactPreference' => $profile['contact_preference'],
            'contactConsent' => $profile['contact_consent_at'] !== null,
            'verificationStatus' => $profile['verification_status'], 'reviewFeedback' => $profile['review_feedback'],
            'isPublished' => (bool) $profile['is_published'],
            'submittedAt' => $profile['submitted_at'], 'approvedAt' => $profile['approved_at'],
            'subjects' => array_values($profile['subjects'] ?? []),
            'qualifications' => array_map(static fn (array $qualification): array => [
                'id' => (int) $qualification['id'], 'qualificationName' => $qualification['qualification_name'],
                'institutionName' => $qualification['institution_name'],
                'yearCompleted' => $qualification['year_completed'] === null ? null : (int) $qualification['year_completed'],
                'verificationStatus' => $qualification['verification_status'], 'isPublic' => (bool) $qualification['is_public'],
            ], $profile['qualifications'] ?? []),
        ];
        $checks = [
            $data['profileImagePath'], $data['displayName'], $data['headline'], $data['profileDescription'],
            $data['teachingApproach'], $data['province'], $data['city'], $data['subjects'],
            $data['languages'], $data['offersOnline'] || $data['offersInPerson'],
            $data['publicWhatsapp'] || $data['publicPhone'] || $data['publicEmail'],
        ];
        $complete = count(array_filter($checks, static fn (mixed $item): bool => !empty($item)));
        $data['completionPercentage'] = (int) round(($complete / count($checks)) * 100);
        return $data;
    }

    /** @return list<string> */
    private function decodeList(mixed $value): array
    {
        $decoded = is_string($value) ? json_decode($value, true) : null;
        return is_array($decoded) ? array_values(array_filter($decoded, 'is_string')) : [];
    }
}
