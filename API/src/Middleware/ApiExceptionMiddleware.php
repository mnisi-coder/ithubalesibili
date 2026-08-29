<?php

declare(strict_types=1);

namespace SecondChance\Api\Middleware;

use PDOException;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface;
use RuntimeException;
use SecondChance\Api\Support\ApiResponse;
use SecondChance\Api\Support\ValidationException;
use Slim\Psr7\Response;
use Throwable;

final class ApiExceptionMiddleware implements MiddlewareInterface
{
    public function __construct(private readonly bool $debug)
    {
    }

    public function process(ServerRequestInterface $request, RequestHandlerInterface $handler): ResponseInterface
    {
        try {
            return $handler->handle($request);
        } catch (ValidationException $exception) {
            return ApiResponse::error(new Response(), 'VALIDATION_FAILED', $exception->getMessage(), 422, $exception->errors);
        } catch (RuntimeException $exception) {
            $message = $exception->getMessage();
            $status = str_contains(strtolower($message), 'not found') ? 404 : 409;
            if (str_contains(strtolower($message), 'cannot moderate their own')) {
                $status = 403;
            }
            return ApiResponse::error(new Response(), 'REQUEST_REJECTED', $message, $status);
        } catch (PDOException $exception) {
            $message = $this->debug ? $exception->getMessage() : 'The data service is temporarily unavailable.';
            return ApiResponse::error(new Response(), 'DATABASE_ERROR', $message, 503);
        } catch (Throwable $exception) {
            $message = $this->debug ? $exception->getMessage() : 'An unexpected error occurred.';
            return ApiResponse::error(new Response(), 'INTERNAL_ERROR', $message, 500);
        }
    }
}
