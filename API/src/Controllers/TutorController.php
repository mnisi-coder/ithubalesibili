<?php

declare(strict_types=1);

namespace SecondChance\Api\Controllers;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use SecondChance\Api\Services\TutorProfileService;
use SecondChance\Api\Support\ApiResponse;
use SecondChance\Api\Support\RequestData;

final class TutorController
{
    public function __construct(private readonly TutorProfileService $service)
    {
    }

    public function profile(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => $this->service->get($this->userId($request))]);
    }

    public function updateProfile(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => $this->service->update($this->userId($request), RequestData::body($request))]);
    }

    public function updateSubjects(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $body = RequestData::body($request);
        return ApiResponse::json($response, ['data' => $this->service->replaceSubjects($this->userId($request), $body['subjects'] ?? null)]);
    }

    public function createQualification(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => $this->service->createQualification($this->userId($request), RequestData::body($request))], 201);
    }

    public function updateQualification(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => $this->service->updateQualification($this->userId($request), (int) $args['id'], RequestData::body($request))]);
    }

    public function deleteQualification(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => $this->service->deleteQualification($this->userId($request), (int) $args['id'])]);
    }

    public function submit(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => $this->service->submit($this->userId($request))]);
    }

    private function userId(ServerRequestInterface $request): int
    {
        return (int) $request->getAttribute('authUser')['id'];
    }
}
