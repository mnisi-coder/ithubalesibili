<?php

declare(strict_types=1);

namespace SecondChance\Api\Services;

use SecondChance\Api\Repositories\TutorRepository;
use SecondChance\Api\Support\PhoneNormalizer;

final class PublicTutorService
{
    public function __construct(private readonly TutorRepository $tutors)
    {
    }

    /** @param array<string, mixed> $filters @return array<string, mixed> */
    public function list(array $filters): array
    {
        $result = $this->tutors->publicList($filters);
        $result['items'] = array_map(fn (array $profile): array => $this->map($profile, false), $result['items']);
        $result['totalPages'] = (int) ceil($result['total'] / max(1, $result['pageSize']));
        return $result;
    }

    /** @return array<string, mixed>|null */
    public function profile(string $slug): ?array
    {
        $profile = $this->tutors->findPublicBySlug($slug);
        return $profile === null ? null : $this->map($profile, true);
    }

    /** @param array<string, mixed> $profile @return array<string, mixed> */
    private function map(array $profile, bool $detailed): array
    {
        $subjects = array_map(static fn (array $subject): array => [
            'id' => (int) $subject['id'], 'name' => $subject['name'], 'slug' => $subject['slug'],
            'levels' => array_values($subject['levels']),
        ], $profile['subjects'] ?? []);
        $levels = [];
        foreach ($subjects as $subject) {
            $levels = array_merge($levels, $subject['levels']);
        }
        $contact = [];
        if (!empty($profile['contact_consent_at'])) {
            if (!empty($profile['public_whatsapp'])) {
                $contact['whatsappUrl'] = PhoneNormalizer::whatsappUrl((string) $profile['public_whatsapp']);
            }
            if (!empty($profile['public_phone'])) {
                $contact['phone'] = $profile['public_phone'];
            }
            if (!empty($profile['public_email'])) {
                $contact['email'] = $profile['public_email'];
            }
            if (!empty($profile['contact_preference'])) {
                $contact['preference'] = $profile['contact_preference'];
            }
        }
        $result = [
            'id' => (int) $profile['id'],
            'slug' => $profile['slug'],
            'displayName' => $profile['display_name'],
            'headline' => $profile['headline'],
            'profileImageUrl' => $profile['profile_image_path'],
            'yearsExperience' => $profile['years_experience'] === null ? null : (int) $profile['years_experience'],
            'province' => $profile['province'],
            'city' => $profile['city'],
            'area' => $profile['area'],
            'offersOnline' => (bool) $profile['offers_online'],
            'offersInPerson' => (bool) $profile['offers_in_person'],
            'travelRadiusKm' => $profile['travel_radius_km'] === null ? null : (int) $profile['travel_radius_km'],
            'hourlyRate' => $profile['hourly_rate'] === null ? null : (float) $profile['hourly_rate'],
            'rateNote' => $profile['rate_note'],
            'subjects' => $subjects,
            'levels' => array_values(array_unique($levels)),
            'verifiedProfile' => $profile['verification_status'] === 'APPROVED',
            'contact' => (object) $contact,
        ];
        if ($detailed) {
            $result += [
                'profileDescription' => $profile['profile_description'],
                'teachingApproach' => $profile['teaching_approach'],
                'languages' => $this->decodeList($profile['languages'] ?? null),
                'availability' => $this->decodeList($profile['availability'] ?? null),
                'qualifications' => array_map(static fn (array $qualification): array => [
                    'id' => (int) $qualification['id'],
                    'qualificationName' => $qualification['qualification_name'],
                    'institutionName' => $qualification['institution_name'],
                    'yearCompleted' => $qualification['year_completed'] === null ? null : (int) $qualification['year_completed'],
                    'verified' => $qualification['verification_status'] === 'VERIFIED',
                ], $profile['qualifications'] ?? []),
            ];
        }
        return $result;
    }

    /** @return list<string> */
    private function decodeList(mixed $value): array
    {
        if (!is_string($value) || $value === '') {
            return [];
        }
        $decoded = json_decode($value, true);
        return is_array($decoded) ? array_values(array_filter($decoded, 'is_string')) : [];
    }
}
