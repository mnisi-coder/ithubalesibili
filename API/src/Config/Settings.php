<?php

declare(strict_types=1);

namespace SecondChance\Api\Config;

use RuntimeException;

final class Settings
{
    /** @return array<string, mixed> */
    public static function load(?string $configPath = null): array
    {
        $fileValues = self::loadFile($configPath ?? dirname(__DIR__, 2) . '/config.local.php');

        return [
            'app' => [
                'env' => self::env('APP_ENV', 'production', $fileValues),
                'debug' => filter_var(self::env('APP_DEBUG', false, $fileValues), FILTER_VALIDATE_BOOL),
                'url' => self::env('APP_URL', null, $fileValues),
                'public_site_url' => self::env('PUBLIC_SITE_URL', null, $fileValues),
                'dash_url' => self::env('DASH_URL', null, $fileValues),
                'allowed_origins' => array_values(array_filter([
                    self::env('PUBLIC_SITE_URL', null, $fileValues),
                    self::env('DASH_URL', null, $fileValues),
                ])),
            ],
            'db' => [
                'host' => self::env('DB_HOST', '127.0.0.1', $fileValues),
                'port' => (int) self::env('DB_PORT', 3306, $fileValues),
                'database' => self::env('DB_DATABASE', 'second_chance', $fileValues),
                'username' => self::env('DB_USERNAME', 'second_chance', $fileValues),
                'password' => self::env('DB_PASSWORD', '', $fileValues),
                'charset' => self::env('DB_CHARSET', 'utf8mb4', $fileValues),
            ],
            'session' => [
                'cookie_name' => self::env('SESSION_COOKIE_NAME', 'sc_session', $fileValues),
                'ttl' => max(900, (int) self::env('SESSION_TTL_SECONDS', 28800, $fileValues)),
                'secure' => filter_var(self::env('SESSION_COOKIE_SECURE', true, $fileValues), FILTER_VALIDATE_BOOL),
                'same_site' => in_array(self::env('SESSION_COOKIE_SAMESITE', 'Lax', $fileValues), ['Lax', 'Strict', 'None'], true)
                    ? self::env('SESSION_COOKIE_SAMESITE', 'Lax', $fileValues)
                    : 'Lax',
            ],
        ];
    }

    /** @param array<string, scalar|null> $fileValues */
    private static function env(string $name, mixed $default, array $fileValues): mixed
    {
        $value = getenv($name);
        if ($value !== false) {
            return $value;
        }
        if (array_key_exists($name, $_ENV)) {
            return $_ENV[$name];
        }
        return $fileValues[$name] ?? $default;
    }

    /** @return array<string, scalar|null> */
    private static function loadFile(string $path): array
    {
        if (!is_file($path)) {
            return [];
        }
        $values = require $path;
        if (!is_array($values)) {
            throw new RuntimeException('The local PHP configuration file must return an array.');
        }
        foreach ($values as $name => $value) {
            if (!is_string($name) || preg_match('/^[A-Z][A-Z0-9_]*$/', $name) !== 1 || (!is_scalar($value) && $value !== null)) {
                throw new RuntimeException('The local PHP configuration file contains an invalid setting.');
            }
        }
        return $values;
    }
}
