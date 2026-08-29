<?php

declare(strict_types=1);

namespace SecondChance\Api\Middleware;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface;
use SecondChance\Api\Repositories\SessionRepository;
use SecondChance\Api\Repositories\UserRepository;
use SecondChance\Api\Support\ApiResponse;
use Slim\Psr7\Response;

final class SessionAuthMiddleware implements MiddlewareInterface
{
    public function __construct(
        private readonly SessionRepository $sessions,
        private readonly UserRepository $users,
        private readonly string $cookieName,
    ) {
    }

    public function process(ServerRequestInterface $request, RequestHandlerInterface $handler): ResponseInterface
    {
        $token = $request->getCookieParams()[$this->cookieName] ?? null;
        if (!is_string($token) || $token === '') {
            return ApiResponse::error(new Response(), 'AUTHENTICATION_REQUIRED', 'Please sign in to continue.', 401);
        }
        $session = $this->sessions->findActive($token);
        if ($session === null) {
            return ApiResponse::error(new Response(), 'SESSION_EXPIRED', 'Your session has expired. Please sign in again.', 401);
        }
        $user = $this->users->findById((int) $session['user_id']);
        if ($user === null || $user['status'] !== 'ACTIVE') {
            return ApiResponse::error(new Response(), 'ACCOUNT_UNAVAILABLE', 'This account is not available.', 401);
        }
        return $handler->handle($request->withAttribute('authUser', $user)->withAttribute('authSession', $session));
    }
}
