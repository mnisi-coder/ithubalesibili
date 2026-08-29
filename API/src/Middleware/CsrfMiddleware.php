<?php

declare(strict_types=1);

namespace SecondChance\Api\Middleware;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface;
use SecondChance\Api\Support\ApiResponse;
use Slim\Psr7\Response;

final class CsrfMiddleware implements MiddlewareInterface
{
    public function process(ServerRequestInterface $request, RequestHandlerInterface $handler): ResponseInterface
    {
        if (in_array($request->getMethod(), ['GET', 'HEAD', 'OPTIONS'], true)) {
            return $handler->handle($request);
        }
        $session = $request->getAttribute('authSession');
        $token = $request->getHeaderLine('X-CSRF-Token');
        $expected = is_array($session) ? (string) ($session['csrf_token_hash'] ?? '') : '';
        if ($token === '' || $expected === '' || !hash_equals($expected, hash('sha256', $token))) {
            return ApiResponse::error(new Response(), 'INVALID_CSRF_TOKEN', 'The security token is missing or invalid.', 403);
        }
        return $handler->handle($request);
    }
}
