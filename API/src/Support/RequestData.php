<?php

declare(strict_types=1);

namespace SecondChance\Api\Support;

use Psr\Http\Message\ServerRequestInterface;

final class RequestData
{
    /** @return array<string, mixed> */
    public static function body(ServerRequestInterface $request): array
    {
        $body = $request->getParsedBody();
        return is_array($body) ? $body : [];
    }
}
