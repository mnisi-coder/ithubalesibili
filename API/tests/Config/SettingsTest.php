<?php

declare(strict_types=1);

namespace SecondChance\Api\Tests\Config;

use PHPUnit\Framework\TestCase;
use SecondChance\Api\Config\Settings;

final class SettingsTest extends TestCase
{
    public function testIgnoredPhpConfigurationFileIsSupportedWithoutDotenv(): void
    {
        $path = tempnam(sys_get_temp_dir(), 'second-chance-config-');
        self::assertNotFalse($path);
        file_put_contents($path, "<?php return ['DB_PORT' => 4406, 'APP_ENV' => 'testing'];");
        $original = getenv('DB_PORT');
        $originalEnv = $_ENV['DB_PORT'] ?? null;
        putenv('DB_PORT');
        unset($_ENV['DB_PORT']);
        try {
            $settings = Settings::load($path);
            self::assertSame(4406, $settings['db']['port']);
            self::assertSame('testing', $settings['app']['env']);
        } finally {
            unlink($path);
            if ($original === false) {
                putenv('DB_PORT');
            } else {
                putenv('DB_PORT=' . $original);
            }
            if ($originalEnv === null) {
                unset($_ENV['DB_PORT']);
            } else {
                $_ENV['DB_PORT'] = $originalEnv;
            }
        }
    }

    public function testProcessEnvironmentVariablesAreSupported(): void
    {
        $original = getenv('DB_PORT');
        $originalEnv = $_ENV['DB_PORT'] ?? null;
        $_ENV['DB_PORT'] = '3306';
        putenv('DB_PORT=33306');
        try {
            self::assertSame(33306, Settings::load()['db']['port']);
        } finally {
            if ($original === false) {
                putenv('DB_PORT');
            } else {
                putenv('DB_PORT=' . $original);
            }
            if ($originalEnv === null) {
                unset($_ENV['DB_PORT']);
            } else {
                $_ENV['DB_PORT'] = $originalEnv;
            }
        }
    }
}
