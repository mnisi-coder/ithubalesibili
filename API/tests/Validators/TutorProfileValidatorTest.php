<?php

declare(strict_types=1);

namespace SecondChance\Api\Tests\Validators;

use PHPUnit\Framework\TestCase;
use SecondChance\Api\Support\ValidationException;
use SecondChance\Api\Validators\TutorProfileValidator;

final class TutorProfileValidatorTest extends TestCase
{
    public function testPublicContactRequiresExplicitConsent(): void
    {
        $this->expectException(ValidationException::class);
        (new TutorProfileValidator())->profile(['displayName' => 'Naledi Mokoena', 'publicWhatsapp' => '0821234567']);
    }

    public function testUnsafeHtmlIsRemovedFromBiography(): void
    {
        $profile = (new TutorProfileValidator())->profile([
            'displayName' => 'Naledi Mokoena',
            'profileDescription' => '<script>alert(1)</script>Patient maths tutor',
        ]);
        self::assertSame('alert(1)Patient maths tutor', $profile['profile_description']);
    }

    public function testOnlyStandardLearnerLevelsAreAccepted(): void
    {
        $this->expectException(ValidationException::class);
        (new TutorProfileValidator())->subjects([['subjectId' => 1, 'levels' => ['Whatever level']]]);
    }

    public function testValidSubjectSelectionIsNormalized(): void
    {
        $result = (new TutorProfileValidator())->subjects([['subjectId' => '4', 'levels' => ['Grade 12', 'Matric Rewrite']]]);
        self::assertSame([['subjectId' => 4, 'levels' => ['Grade 12', 'Matric Rewrite']]], $result);
    }
}
