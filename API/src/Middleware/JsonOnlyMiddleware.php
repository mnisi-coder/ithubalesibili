<?php

declare(strict_types=1);

namespace SecondChance\Api\Middleware;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface;
use SecondChance\Api\Support\ApiResponse;
use Slim\Psr7\Response;

final class JsonOnlyMiddleware implements MiddlewareInterface
{
    public function process(ServerRequestInterface $request, RequestHandlerInterface $handler): ResponseInterface
    {
        if (in_array($request->getMethod(), ['POST', 'PUT', 'PATCH', 'DELETE'], true)) {
            $size = $request->getBody()->getSize();
            $hasBody = $size === null ? trim((string) $request->getBody()) !== '' : $size > 0;
            if ($hasBody && !str_starts_with(strtolower($request->getHeaderLine('Content-Type')), 'application/json')) {
                return ApiResponse::error(new Response(), 'JSON_REQUIRED', 'Requests with a body must use application/json.', 415);
            }
        }
        return $handler->handle($request);
    }
}
