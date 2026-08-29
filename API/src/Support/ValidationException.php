<?php

declare(strict_types=1);

namespace SecondChance\Api\Support;

use RuntimeException;

final class ValidationException extends RuntimeException
{
    /** @param array<string, string|list<string>> $errors */
    public function __construct(public readonly array $errors, string $message = 'Please correct the highlighted fields.')
    {
        parent::__construct($message);
    }
}
