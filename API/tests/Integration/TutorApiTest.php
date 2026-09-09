<?php

declare(strict_types=1);

namespace SecondChance\Api\Tests\Integration;

final class TutorApiTest extends ApiIntegrationTestCase
{
    public function testHealthReadinessAndSecurityHeaders(): void
    {
        $base = $this->request('GET', '/API/v1');
        self::assertSame(200, $base->getStatusCode());
        self::assertSame('Second Chance API', $this->json($base)['data']['name']);
        $health = $this->request('GET', '/api/v1/health');
        self::assertSame(200, $health->getStatusCode());
        self::assertSame('nosniff', $health->getHeaderLine('X-Content-Type-Options'));
        $ready = $this->request('GET', '/api/v1/ready');
        self::assertSame(200, $ready->getStatusCode());
        self::assertSame('connected', $this->json($ready)['data']['database']);
    }

    public function testMutationBodyMustBeJson(): void
    {
        $request = (new \Slim\Psr7\Factory\ServerRequestFactory())
            ->createServerRequest('POST', '/api/v1/auth/login', ['REMOTE_ADDR' => '127.0.0.42'])
            ->withHeader('Content-Type', 'application/x-www-form-urlencoded');
        $request->getBody()->write('email=user%40example.test&password=password');
        $request->getBody()->rewind();
        $response = \SecondChance\Api\AppFactory::create()->handle($request);
        self::assertSame(415, $response->getStatusCode());
        self::assertSame('JSON_REQUIRED', $this->json($response)['error']['code']);
    }

    public function testConfiguredCorsOriginReceivesCredentialHeaders(): void
    {
        $request = (new \Slim\Psr7\Factory\ServerRequestFactory())
            ->createServerRequest('OPTIONS', '/api/v1/tutors')
            ->withHeader('Origin', 'http://localhost:4200');
        $response = \SecondChance\Api\AppFactory::create()->handle($request);
        self::assertSame(204, $response->getStatusCode());
        self::assertSame('http://localhost:4200', $response->getHeaderLine('Access-Control-Allow-Origin'));
        self::assertSame('true', $response->getHeaderLine('Access-Control-Allow-Credentials'));
    }

    public function testOnlyApprovedAndPublishedTutorsArePublic(): void
    {
        foreach ([
            ['approved', 'APPROVED', 1],
            ['draft', 'DRAFT', 1],
            ['submitted', 'SUBMITTED', 1],
            ['suspended', 'SUSPENDED', 1],
            ['unpublished', 'APPROVED', 0],
        ] as [$slug, $status, $published]) {
            $userId = $this->createUser($slug . '@example.test', ['TUTOR'], ucfirst($slug));
            $profileId = $this->createProfile($userId, $slug, ['verification_status' => $status, 'is_published' => $published]);
            $this->addSubject($profileId);
        }

        $response = $this->request('GET', '/api/v1/tutors');
        self::assertSame(200, $response->getStatusCode());
        $data = $this->json($response)['data'];
        self::assertSame(1, $data['total']);
        self::assertSame('approved', $data['items'][0]['slug']);
        self::assertSame(404, $this->request('GET', '/api/v1/tutors/draft')->getStatusCode());
    }

    public function testFiltersAndPaginationUseApprovedApiData(): void
    {
        $one = $this->createUser('math-one@example.test', ['TUTOR']);
        $oneProfile = $this->createProfile($one, 'math-soshanguve', ['verification_status' => 'APPROVED', 'is_published' => 1]);
        $this->addSubject($oneProfile, 'mathematics', 'Matric Rewrite');

        $two = $this->createUser('math-two@example.test', ['TUTOR']);
        $twoProfile = $this->createProfile($two, 'math-pretoria', ['verification_status' => 'APPROVED', 'is_published' => 1, 'city' => 'Pretoria', 'offers_in_person' => 0]);
        $this->addSubject($twoProfile, 'mathematics', 'Grade 12');

        $filtered = $this->json($this->request(
            'GET',
            '/api/v1/tutors?subject=mathematics&province=gauteng&city=soshanguve&mode=both&level=matric%20rewrite',
        ))['data'];
        self::assertSame(1, $filtered['total']);
        self::assertSame('math-soshanguve', $filtered['items'][0]['slug']);

        $paged = $this->json($this->request('GET', '/api/v1/tutors?subject=mathematics&page=2&pageSize=1'))['data'];
        self::assertSame(2, $paged['total']);
        self::assertSame(2, $paged['totalPages']);
        self::assertCount(1, $paged['items']);
    }

    public function testPublicProfileHidesAccountAndUnconsentedPrivateInformation(): void
    {
        $userId = $this->createUser('private-account@example.test', ['TUTOR'], 'Privacy Tutor');
        $profileId = $this->createProfile($userId, 'privacy-tutor', [
            'verification_status' => 'APPROVED', 'is_published' => 1,
            'public_email' => 'not-consented@example.test', 'contact_consent_at' => null,
            'admin_notes' => 'Internal verification note that must never be public',
        ]);
        $this->addSubject($profileId);
        $qualification = $this->pdo->prepare(
            'INSERT INTO tutor_qualifications
             (tutor_profile_id, qualification_name, institution_name, verification_status, is_public, created_at, updated_at)
             VALUES (:profile_id, \'Private document\', \'Private institution\', \'UNVERIFIED\', 0, NOW(), NOW())',
        );
        $qualification->execute(['profile_id' => $profileId]);

        $response = $this->request('GET', '/api/v1/tutors/privacy-tutor');
        self::assertSame(200, $response->getStatusCode());
        $encoded = json_encode($this->json($response), JSON_THROW_ON_ERROR);
        self::assertStringNotContainsString('private-account@example.test', $encoded);
        self::assertStringNotContainsString('not-consented@example.test', $encoded);
        self::assertStringNotContainsString('Internal verification note', $encoded);
        self::assertStringNotContainsString('Private document', $encoded);
    }

    public function testTutorUpdatesOnlyTheirOwnProfile(): void
    {
        $owner = $this->createUser('owner@example.test', ['TUTOR'], 'Owner Tutor');
        $other = $this->createUser('other@example.test', ['TUTOR'], 'Other Tutor');
        $this->createProfile($owner, 'owner-tutor');
        $otherProfile = $this->createProfile($other, 'other-tutor', ['display_name' => 'Must Stay Unchanged']);
        $session = $this->createSession($owner);

        $response = $this->request('PUT', '/api/v1/tutor/profile', ['displayName' => 'Updated Owner'], $session);
        self::assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        $statement = $this->pdo->prepare('SELECT display_name FROM tutor_profiles WHERE id = :id');
        $statement->execute(['id' => $otherProfile]);
        self::assertSame('Must Stay Unchanged', $statement->fetchColumn());
    }

    public function testTutorCannotApproveThemselvesEvenWithAnAdminRole(): void
    {
        $userId = $this->createUser('dual-role@example.test', ['TUTOR', 'ADMIN'], 'Dual Role');
        $profileId = $this->createProfile($userId, 'dual-role', ['verification_status' => 'SUBMITTED']);
        $response = $this->request('POST', "/api/v1/admin/tutors/$profileId/approve", ['note' => ''], $this->createSession($userId));
        self::assertSame(403, $response->getStatusCode());
        self::assertSame('SUBMITTED', $this->pdo->query("SELECT verification_status FROM tutor_profiles WHERE id = $profileId")->fetchColumn());
    }

    public function testAdminApprovalAndPublicationAreSeparateAndAudited(): void
    {
        $adminId = $this->createUser('admin@example.test', ['ADMIN'], 'Administrator');
        $tutorId = $this->createUser('submitted@example.test', ['TUTOR'], 'Submitted Tutor');
        $profileId = $this->createProfile($tutorId, 'submitted-tutor', ['verification_status' => 'SUBMITTED', 'submitted_at' => date('Y-m-d H:i:s')]);
        $this->addSubject($profileId);
        $session = $this->createSession($adminId);

        $approve = $this->request('POST', "/api/v1/admin/tutors/$profileId/approve", ['note' => 'Reviewed'], $session);
        self::assertSame(200, $approve->getStatusCode(), (string) $approve->getBody());
        $approved = $this->json($approve)['data'];
        self::assertSame('APPROVED', $approved['verificationStatus']);
        self::assertFalse($approved['isPublished']);
        self::assertSame(0, $this->json($this->request('GET', '/api/v1/tutors'))['data']['total']);

        $publish = $this->request('POST', "/api/v1/admin/tutors/$profileId/publish", ['note' => 'Ready for directory'], $session);
        self::assertSame(200, $publish->getStatusCode(), (string) $publish->getBody());
        self::assertTrue($this->json($publish)['data']['isPublished']);
        self::assertSame(1, $this->json($this->request('GET', '/api/v1/tutors'))['data']['total']);
        self::assertSame(2, (int) $this->pdo->query("SELECT COUNT(*) FROM audit_logs WHERE actor_user_id = $adminId AND entity_id = $profileId")->fetchColumn());
    }

    public function testLoginUsesHttpOnlyCookieAndStoresOnlyHashedSessionToken(): void
    {
        $userId = $this->createUser('login@example.test', ['TUTOR'], 'Login Tutor', 'StrongPassword123!');
        $this->createProfile($userId, 'login-tutor');
        $response = $this->request('POST', '/api/v1/auth/login', ['email' => 'login@example.test', 'password' => 'StrongPassword123!']);
        self::assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        self::assertNotEmpty($this->json($response)['data']['csrfToken']);
        $cookies = $response->getHeader('Set-Cookie');
        self::assertStringContainsString('HttpOnly', $cookies[0]);
        self::assertStringContainsString('SameSite=Lax', $cookies[0]);
        preg_match('/sc_session=([^;]+)/', $cookies[0], $matches);
        $rawToken = urldecode($matches[1]);
        $stored = (string) $this->pdo->query('SELECT token_hash FROM sessions LIMIT 1')->fetchColumn();
        self::assertNotSame($rawToken, $stored);
        self::assertSame(hash('sha256', $rawToken), $stored);
        $me = $this->request('GET', '/api/v1/auth/me', null, ['token' => $rawToken, 'csrfToken' => 'not-needed-for-get']);
        self::assertSame(200, $me->getStatusCode());
        self::assertSame(['TUTOR'], $this->json($me)['data']['user']['roles']);
    }
}
