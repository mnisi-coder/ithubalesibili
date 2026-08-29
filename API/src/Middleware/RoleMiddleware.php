<?php

declare(strict_types=1);

namespace SecondChance\Api\Middleware;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface;
use SecondChance\Api\Support\ApiResponse;
use Slim\Psr7\Response;

final class RoleMiddleware implements MiddlewareInterface
{
    /** @param list<string> $roles */
    public function __construct(private readonly array $roles)
    {
    }

    public function process(ServerRequestInterface $request, RequestHandlerInterface $handler): ResponseInterface
    {
        $user = $request->getAttribute('authUser');
        $actualRoles = is_array($user) && is_array($user['roles'] ?? null) ? $user['roles'] : [];
        if (array_intersect($this->roles, $actualRoles) === []) {
            return ApiResponse::error(new Response(), 'FORBIDDEN', 'You do not have permission to perform this action.', 403);
        }
        return $handler->handle($request);
    }
}
