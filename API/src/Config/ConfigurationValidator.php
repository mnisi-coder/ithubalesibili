<?php

declare(strict_types=1);

namespace SecondChance\Api\Config;

use RuntimeException;

final class ConfigurationValidator
{
    /** @param array<string, mixed> $settings */
    public static function validate(array $settings): void
    {
        if ($settings['session']['same_site'] === 'None' && !$settings['session']['secure']) {
            throw new RuntimeException('SESSION_COOKIE_SAMESITE=None requires SESSION_COOKIE_SECURE=true.');
        }
        if ($settings['app']['env'] !== 'production') {
            return;
        }

        $errors = [];
        if ($settings['app']['debug']) {
            $errors[] = 'APP_DEBUG must be false';
        }
        foreach (['url' => 'APP_URL', 'public_site_url' => 'PUBLIC_SITE_URL', 'dash_url' => 'DASH_URL'] as $key => $name) {
            $value = $settings['app'][$key];
            if (!is_string($value) || filter_var($value, FILTER_VALIDATE_URL) === false || !str_starts_with($value, 'https://')) {
                $errors[] = "$name must be a valid HTTPS URL";
            }
        }
        if ((string) $settings['db']['password'] === '') {
            $errors[] = 'DB_PASSWORD must not be empty';
        }
        if (!$settings['session']['secure']) {
            $errors[] = 'SESSION_COOKIE_SECURE must be true';
        }
        if ($errors !== []) {
            throw new RuntimeException('Invalid production configuration: ' . implode('; ', $errors) . '.');
        }
    }
}
