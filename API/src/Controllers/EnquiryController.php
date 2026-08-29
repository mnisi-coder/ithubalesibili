<?php

declare(strict_types=1);

namespace SecondChance\Api\Controllers;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use SecondChance\Api\Repositories\EnquiryRepository;
use SecondChance\Api\Repositories\TutorRepository;
use SecondChance\Api\Support\ApiResponse;
use SecondChance\Api\Support\RequestData;
use SecondChance\Api\Support\ValidationException;

final class EnquiryController
{
    public function __construct(private readonly EnquiryRepository $enquiries, private readonly TutorRepository $tutors)
    {
    }

    public function create(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $body = RequestData::body($request);
        if (($body['type'] ?? '') !== 'TUTOR_REPORT') {
            throw new ValidationException(['type' => 'Only tutor reports are supported by this endpoint in this sprint.']);
        }
        $profileId = filter_var($body['tutorProfileId'] ?? null, FILTER_VALIDATE_INT);
        $reason = trim(strip_tags((string) ($body['reason'] ?? '')));
        $message = trim(strip_tags((string) ($body['message'] ?? '')));
        $errors = [];
        if ($profileId === false || !$this->tutors->isPublicProfile((int) $profileId)) {
            $errors['tutorProfileId'] = 'Choose an available tutor profile.';
        }
        if (mb_strlen($reason) < 3 || mb_strlen($reason) > 120) {
            $errors['reason'] = 'Use between 3 and 120 characters.';
        }
        if (mb_strlen($message) < 10 || mb_strlen($message) > 4000) {
            $errors['message'] = 'Use between 10 and 4000 characters.';
        }
        $email = strtolower(trim((string) ($body['contactEmail'] ?? '')));
        if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            $errors['contactEmail'] = 'Enter a valid email address.';
        }
        if ($errors !== []) {
            throw new ValidationException($errors);
        }
        $id = $this->enquiries->createTutorReport([
            'tutorProfileId' => (int) $profileId,
            'reason' => $reason,
            'message' => $message,
            'contactName' => mb_substr(trim(strip_tags((string) ($body['contactName'] ?? ''))), 0, 120),
            'contactEmail' => $email,
            'contactPhone' => mb_substr(trim(strip_tags((string) ($body['contactPhone'] ?? ''))), 0, 30),
        ]);
        return ApiResponse::json($response, ['data' => ['id' => $id, 'message' => 'Thank you. The profile report has been received.']], 201);
    }
}
