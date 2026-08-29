<?php

declare(strict_types=1);

namespace SecondChance\Api\Validators;

use DateTimeImmutable;
use SecondChance\Api\Support\PhoneNormalizer;
use SecondChance\Api\Support\ValidationException;

final class TutorProfileValidator
{
    public const LEVELS = [
        'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12',
        'Matric Rewrite', 'Matric Upgrade', 'Adult Education',
    ];

    /** @param array<string, mixed> $input @return array<string, mixed> */
    public function profile(array $input): array
    {
        $errors = [];
        $text = static fn (mixed $value): string => trim(strip_tags(is_string($value) ? $value : ''));
        $limited = static function (string $name, string $value, int $max, array &$errors, int $min = 0): string {
            $length = mb_strlen($value);
            if ($length < $min || $length > $max) {
                $errors[$name] = $min > 0 ? "Use between $min and $max characters." : "Use no more than $max characters.";
            }
            return $value;
        };

        $displayName = $limited('displayName', $text($input['displayName'] ?? ''), 120, $errors, 2);
        $headline = $limited('headline', $text($input['headline'] ?? ''), 180, $errors);
        $description = $limited('profileDescription', $text($input['profileDescription'] ?? ''), 4000, $errors);
        $approach = $limited('teachingApproach', $text($input['teachingApproach'] ?? ''), 4000, $errors);
        $province = $limited('province', $text($input['province'] ?? ''), 100, $errors);
        $city = $limited('city', $text($input['city'] ?? ''), 120, $errors);
        $area = $limited('area', $text($input['area'] ?? ''), 120, $errors);
        $rateNote = $limited('rateNote', $text($input['rateNote'] ?? ''), 255, $errors);
        $contactPreference = strtoupper($text($input['contactPreference'] ?? ''));
        if ($contactPreference !== '' && !in_array($contactPreference, ['WHATSAPP', 'PHONE', 'EMAIL'], true)) {
            $errors['contactPreference'] = 'Choose WhatsApp, phone or email.';
        }

        $imagePath = $text($input['profileImagePath'] ?? '');
        if ($imagePath !== '' && !str_starts_with($imagePath, '/') && filter_var($imagePath, FILTER_VALIDATE_URL) === false) {
            $errors['profileImagePath'] = 'Use a valid HTTPS image URL or site-relative image path.';
        }
        if ($imagePath !== '' && str_starts_with(strtolower($imagePath), 'http://')) {
            $errors['profileImagePath'] = 'Public profile images must use HTTPS.';
        }

        $years = $this->integerOrNull($input['yearsExperience'] ?? null, 0, 80, 'yearsExperience', $errors);
        $radius = $this->integerOrNull($input['travelRadiusKm'] ?? null, 0, 500, 'travelRadiusKm', $errors);
        $rate = $this->decimalOrNull($input['hourlyRate'] ?? null, 0, 10000, 'hourlyRate', $errors);
        $offersOnline = filter_var($input['offersOnline'] ?? false, FILTER_VALIDATE_BOOL);
        $offersInPerson = filter_var($input['offersInPerson'] ?? false, FILTER_VALIDATE_BOOL);

        $languages = $this->stringList($input['languages'] ?? [], 12, 40, 'languages', $errors);
        $availability = $this->stringList($input['availability'] ?? [], 30, 120, 'availability', $errors);

        $whatsappRaw = $text($input['publicWhatsapp'] ?? '');
        $phoneRaw = $text($input['publicPhone'] ?? '');
        $whatsapp = $whatsappRaw === '' ? null : PhoneNormalizer::southAfrican($whatsappRaw);
        $phone = $phoneRaw === '' ? null : PhoneNormalizer::southAfrican($phoneRaw);
        if ($whatsappRaw !== '' && $whatsapp === null) {
            $errors['publicWhatsapp'] = 'Enter a valid South African mobile number.';
        }
        if ($phoneRaw !== '' && $phone === null) {
            $errors['publicPhone'] = 'Enter a valid South African phone number.';
        }
        $email = strtolower($text($input['publicEmail'] ?? ''));
        if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            $errors['publicEmail'] = 'Enter a valid public email address.';
        }
        $hasPublicContact = $whatsapp !== null || $phone !== null || $email !== '';
        $consent = filter_var($input['contactConsent'] ?? false, FILTER_VALIDATE_BOOL);
        if ($hasPublicContact && !$consent) {
            $errors['contactConsent'] = 'Consent is required before contact details can be public.';
        }

        if ($errors !== []) {
            throw new ValidationException($errors);
        }

        return [
            'display_name' => $displayName,
            'headline' => $headline ?: null,
            'profile_description' => $description ?: null,
            'teaching_approach' => $approach ?: null,
            'profile_image_path' => $imagePath ?: null,
            'years_experience' => $years,
            'province' => $province ?: null,
            'city' => $city ?: null,
            'area' => $area ?: null,
            'offers_online' => $offersOnline ? 1 : 0,
            'offers_in_person' => $offersInPerson ? 1 : 0,
            'travel_radius_km' => $offersInPerson ? $radius : null,
            'hourly_rate' => $rate,
            'rate_note' => $rateNote ?: null,
            'languages' => $languages === [] ? null : json_encode($languages, JSON_UNESCAPED_UNICODE),
            'availability' => $availability === [] ? null : json_encode($availability, JSON_UNESCAPED_UNICODE),
            'public_whatsapp' => $whatsapp,
            'public_phone' => $phone,
            'public_email' => $email ?: null,
            'contact_preference' => $contactPreference ?: null,
            'contact_consent_at' => $hasPublicContact && $consent ? (new DateTimeImmutable())->format('Y-m-d H:i:s') : null,
        ];
    }

    /** @param mixed $input @return list<array{subjectId: int, levels: list<string>}> */
    public function subjects(mixed $input): array
    {
        if (!is_array($input)) {
            throw new ValidationException(['subjects' => 'Subjects must be a list.']);
        }
        $result = [];
        $errors = [];
        foreach ($input as $index => $selection) {
            if (!is_array($selection) || !isset($selection['subjectId']) || !is_numeric($selection['subjectId'])) {
                $errors["subjects.$index"] = 'Choose a valid subject.';
                continue;
            }
            $levels = is_array($selection['levels'] ?? null) ? array_values(array_unique($selection['levels'])) : [];
            $levels = array_values(array_filter($levels, static fn (mixed $level): bool => is_string($level) && in_array($level, self::LEVELS, true)));
            if ($levels === []) {
                $errors["subjects.$index.levels"] = 'Choose at least one supported level.';
                continue;
            }
            $result[] = ['subjectId' => (int) $selection['subjectId'], 'levels' => $levels];
        }
        if ($errors !== []) {
            throw new ValidationException($errors);
        }
        return $result;
    }

    /** @param array<string, mixed> $input @return array<string, mixed> */
    public function qualification(array $input): array
    {
        $name = trim(strip_tags((string) ($input['qualificationName'] ?? '')));
        $institution = trim(strip_tags((string) ($input['institutionName'] ?? '')));
        $errors = [];
        if (mb_strlen($name) < 2 || mb_strlen($name) > 180) {
            $errors['qualificationName'] = 'Use between 2 and 180 characters.';
        }
        if (mb_strlen($institution) < 2 || mb_strlen($institution) > 180) {
            $errors['institutionName'] = 'Use between 2 and 180 characters.';
        }
        $year = $this->integerOrNull($input['yearCompleted'] ?? null, 1950, (int) date('Y') + 1, 'yearCompleted', $errors);
        if ($errors !== []) {
            throw new ValidationException($errors);
        }
        return [
            'qualificationName' => $name,
            'institutionName' => $institution,
            'yearCompleted' => $year,
            'isPublic' => filter_var($input['isPublic'] ?? true, FILTER_VALIDATE_BOOL),
        ];
    }

    /** @param array<string, string|list<string>> $errors */
    private function integerOrNull(mixed $value, int $min, int $max, string $field, array &$errors): ?int
    {
        if ($value === null || $value === '') {
            return null;
        }
        if (filter_var($value, FILTER_VALIDATE_INT) === false || (int) $value < $min || (int) $value > $max) {
            $errors[$field] = "Enter a whole number between $min and $max.";
            return null;
        }
        return (int) $value;
    }

    /** @param array<string, string|list<string>> $errors */
    private function decimalOrNull(mixed $value, float $min, float $max, string $field, array &$errors): ?float
    {
        if ($value === null || $value === '') {
            return null;
        }
        if (!is_numeric($value) || (float) $value < $min || (float) $value > $max) {
            $errors[$field] = "Enter an amount between $min and $max.";
            return null;
        }
        return round((float) $value, 2);
    }

    /** @param array<string, string|list<string>> $errors @return list<string> */
    private function stringList(mixed $value, int $maxItems, int $maxLength, string $field, array &$errors): array
    {
        if ($value === null || $value === '') {
            return [];
        }
        if (!is_array($value) || count($value) > $maxItems) {
            $errors[$field] = "Provide no more than $maxItems items.";
            return [];
        }
        $result = [];
        foreach ($value as $item) {
            $item = trim(strip_tags(is_string($item) ? $item : ''));
            if ($item === '' || mb_strlen($item) > $maxLength) {
                $errors[$field] = "Each item must be between 1 and $maxLength characters.";
                return [];
            }
            $result[] = $item;
        }
        return array_values(array_unique($result));
    }
}
