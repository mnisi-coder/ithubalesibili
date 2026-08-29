<?php

declare(strict_types=1);

namespace SecondChance\Api\Tests\Support;

use PHPUnit\Framework\TestCase;
use SecondChance\Api\Support\PhoneNormalizer;

final class PhoneNormalizerTest extends TestCase
{
    public function testLocalSouthAfricanNumberBecomesInternationalWhatsappUrl(): void
    {
        self::assertSame('https://wa.me/27821234567', PhoneNormalizer::whatsappUrl('082 123 4567'));
    }

    public function testInvalidNumberIsRejected(): void
    {
        self::assertNull(PhoneNormalizer::southAfrican('12345'));
    }

    public function testAlreadyNormalizedNumberIsPreserved(): void
    {
        self::assertSame('27821234567', PhoneNormalizer::southAfrican('+27 82 123 4567'));
    }
}
