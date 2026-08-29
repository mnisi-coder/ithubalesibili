<?php

declare(strict_types=1);

namespace SecondChance\Api\Controllers;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use SecondChance\Api\Repositories\TutorRepository;
use SecondChance\Api\Services\PublicTutorService;
use SecondChance\Api\Support\ApiResponse;

final class PublicTutorController
{
    public function __construct(private readonly PublicTutorService $service, private readonly TutorRepository $tutors)
    {
    }

    public function index(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => $this->service->list($request->getQueryParams())]);
    }

    public function show(ServerRequestInterface $request, ResponseInterface $response, array $args): ResponseInterface
    {
        $profile = $this->service->profile((string) ($args['slug'] ?? ''));
        return $profile === null
            ? ApiResponse::error($response, 'TUTOR_NOT_FOUND', 'This tutor profile is not available.', 404)
            : ApiResponse::json($response, ['data' => $profile]);
    }

    public function subjects(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $subjects = array_map(static fn (array $subject): array => [
            'id' => (int) $subject['id'], 'name' => $subject['name'], 'slug' => $subject['slug'],
        ], $this->tutors->subjects());
        return ApiResponse::json($response, ['data' => $subjects]);
    }
}
