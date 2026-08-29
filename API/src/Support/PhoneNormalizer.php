<?php

declare(strict_types=1);

namespace SecondChance\Api\Support;

final class PhoneNormalizer
{
    public static function southAfrican(?string $number): ?string
    {
        if ($number === null || trim($number) === '') {
            return null;
        }

        $digits = preg_replace('/\D+/', '', $number) ?? '';
        if (str_starts_with($digits, '0') && strlen($digits) === 10) {
            $digits = '27' . substr($digits, 1);
        } elseif (str_starts_with($digits, '27') && strlen($digits) === 11) {
            // Already in international South African format.
        } else {
            return null;
        }

        return $digits;
    }

    public static function whatsappUrl(?string $number): ?string
    {
        $normalized = self::southAfrican($number);
        return $normalized === null ? null : 'https://wa.me/' . $normalized;
    }
}
