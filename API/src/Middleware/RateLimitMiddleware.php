<?php

declare(strict_types=1);

namespace SecondChance\Api\Middleware;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface;
use SecondChance\Api\Repositories\RateLimitRepository;
use SecondChance\Api\Support\ApiResponse;
use Slim\Psr7\Response;

final class RateLimitMiddleware implements MiddlewareInterface
{
    public function __construct(
        private readonly RateLimitRepository $limits,
        private readonly string $scope,
        private readonly int $maximum,
        private readonly int $windowSeconds,
    ) {
    }

    public function process(ServerRequestInterface $request, RequestHandlerInterface $handler): ResponseInterface
    {
        $server = $request->getServerParams();
        $ip = (string) ($server['REMOTE_ADDR'] ?? 'unknown');
        if (!$this->limits->consume($this->scope . ':' . $ip, $this->maximum, $this->windowSeconds)) {
            return ApiResponse::error(new Response(), 'RATE_LIMITED', 'Too many requests. Please wait and try again.', 429)
                ->withHeader('Retry-After', (string) $this->windowSeconds);
        }
        return $handler->handle($request);
    }
}
