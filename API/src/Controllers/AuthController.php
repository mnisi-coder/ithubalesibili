<?php

declare(strict_types=1);

namespace SecondChance\Api\Controllers;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use SecondChance\Api\Repositories\SessionRepository;
use SecondChance\Api\Services\AuthService;
use SecondChance\Api\Support\ApiResponse;
use SecondChance\Api\Support\RequestData;

final class AuthController
{
    /** @param array<string, mixed> $sessionSettings */
    public function __construct(
        private readonly AuthService $auth,
        private readonly SessionRepository $sessions,
        private readonly array $sessionSettings,
    ) {
    }

    public function login(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $body = RequestData::body($request);
        $email = strtolower(trim((string) ($body['email'] ?? '')));
        $password = (string) ($body['password'] ?? '');
        if (filter_var($email, FILTER_VALIDATE_EMAIL) === false || $password === '') {
            return ApiResponse::error($response, 'INVALID_CREDENTIALS', 'The email or password is incorrect.', 401);
        }
        $result = $this->auth->login($email, $password);
        if ($result === null) {
            return ApiResponse::error($response, 'INVALID_CREDENTIALS', 'The email or password is incorrect.', 401);
        }
        $response = ApiResponse::json($response, ['data' => [
            'user' => $result['user'],
            'csrfToken' => $result['session']['csrfToken'],
        ]], 200);
        return $this->withSessionCookies($response, $result['session']['token'], $result['session']['csrfToken'], (int) $this->sessionSettings['ttl']);
    }

    public function me(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ['data' => ['user' => $this->auth->publicUser($request->getAttribute('authUser'))]]);
    }

    public function logout(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        $session = $request->getAttribute('authSession');
        $this->sessions->revoke((int) $session['id']);
        $response = ApiResponse::json($response, ['data' => ['message' => 'Signed out successfully.']]);
        return $this->withSessionCookies($response, '', '', -3600);
    }

    private function withSessionCookies(ResponseInterface $response, string $token, string $csrf, int $maxAge): ResponseInterface
    {
        $secure = $this->sessionSettings['secure'] ? '; Secure' : '';
        $sameSite = '; SameSite=' . $this->sessionSettings['same_site'];
        $sessionCookie = sprintf('%s=%s; Path=/; Max-Age=%d; HttpOnly%s%s', $this->sessionSettings['cookie_name'], rawurlencode($token), $maxAge, $secure, $sameSite);
        $csrfCookie = sprintf('XSRF-TOKEN=%s; Path=/; Max-Age=%d%s%s', rawurlencode($csrf), $maxAge, $secure, $sameSite);
        return $response->withAddedHeader('Set-Cookie', $sessionCookie)->withAddedHeader('Set-Cookie', $csrfCookie);
    }
}
