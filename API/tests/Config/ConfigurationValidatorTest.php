<?php

declare(strict_types=1);

namespace SecondChance\Api\Tests\Config;

use PHPUnit\Framework\TestCase;
use RuntimeException;
use SecondChance\Api\Config\ConfigurationValidator;

final class ConfigurationValidatorTest extends TestCase
{
    public function testUnsafeProductionConfigurationFailsFast(): void
    {
        $this->expectException(RuntimeException::class);
        ConfigurationValidator::validate([
            'app' => ['env' => 'production', 'debug' => true, 'url' => 'http://api.test', 'public_site_url' => null, 'dash_url' => null],
            'db' => ['password' => ''],
            'session' => ['secure' => false, 'same_site' => 'Lax'],
        ]);
    }

    public function testValidProductionConfigurationPasses(): void
    {
        ConfigurationValidator::validate([
            'app' => [
                'env' => 'production', 'debug' => false, 'url' => 'https://secondchance.co.za/api',
                'public_site_url' => 'https://secondchance.co.za', 'dash_url' => 'https://manage.secondchance.co.za',
            ],
            'db' => ['password' => 'a-managed-secret'],
            'session' => ['secure' => true, 'same_site' => 'Lax'],
        ]);
        self::assertTrue(true);
    }
}
