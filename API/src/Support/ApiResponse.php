<?php

declare(strict_types=1);

namespace SecondChance\Api\Support;

use Psr\Http\Message\ResponseInterface;

final class ApiResponse
{
    /** @param array<string, mixed>|list<mixed> $payload */
    public static function json(ResponseInterface $response, array $payload, int $status = 200): ResponseInterface
    {
        $response->getBody()->write((string) json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
        return $response->withStatus($status)->withHeader('Content-Type', 'application/json; charset=utf-8');
    }

    /** @param array<string, string|list<string>> $details */
    public static function error(ResponseInterface $response, string $code, string $message, int $status, array $details = []): ResponseInterface
    {
        $body = ['error' => ['code' => $code, 'message' => $message]];
        if ($details !== []) {
            $body['error']['details'] = $details;
        }
        return self::json($response, $body, $status);
    }
}
