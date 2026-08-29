<?php

declare(strict_types=1);

namespace SecondChance\Api\Controllers;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use SecondChance\Api\Services\AdminTutorService;
use SecondChance\Api\Support\ApiResponse;
use SecondChance\Api\Support\RequestData;

final class AdminTutorController
{
    public function __construct(private readonly AdminTutorService $service)
    {
    }

    public function index(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => $this->service->list($request->getQueryParams())]);
    }

    public function show(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => $this->service->get((int) $args['id'])]);
    }

    public function action(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        $body = RequestData::body($request);
        $user = $request->getAttribute('authUser');
        return ApiResponse::json($response, ['data' => $this->service->action(
            (int) $user['id'], (int) $args['id'], (string) $args['action'], isset($body['note']) ? (string) $body['note'] : null,
        )]);
    }
}
