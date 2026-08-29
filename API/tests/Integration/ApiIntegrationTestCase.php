<?php

declare(strict_types=1);

namespace SecondChance\Api\Tests\Integration;

use PDO;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ResponseInterface;
use SecondChance\Api\AppFactory;
use SecondChance\Api\Config\Settings;
use SecondChance\Api\Repositories\SessionRepository;
use SecondChance\Api\Support\Database;
use Slim\Psr7\Factory\ServerRequestFactory;

abstract class ApiIntegrationTestCase extends TestCase
{
    protected PDO $pdo;

    protected function setUp(): void
    {
        parent::setUp();
        if (getenv('RUN_DB_INTEGRATION') !== '1') {
            self::markTestSkipped('Set RUN_DB_INTEGRATION=1 with an isolated migrated MySQL database.');
        }
        $this->pdo = Database::connect(Settings::load()['db']);
        $this->cleanDatabase();
    }

    protected function tearDown(): void
    {
        if (isset($this->pdo)) {
            $this->cleanDatabase();
        }
        parent::tearDown();
    }

    /** @param list<string> $roles */
    protected function createUser(string $email, array $roles, string $displayName = 'Test User', string $password = 'StrongPassword123!'): int
    {
        $statement = $this->pdo->prepare(
            'INSERT INTO users (email, password_hash, display_name, status, created_at, updated_at)
             VALUES (:email, :password_hash, :display_name, \'ACTIVE\', NOW(), NOW())',
        );
        $statement->execute([
            'email' => $email,
            'password_hash' => password_hash($password, PASSWORD_BCRYPT, ['cost' => 4]),
            'display_name' => $displayName,
        ]);
        $userId = (int) $this->pdo->lastInsertId();
        $roleStatement = $this->pdo->prepare(
            'INSERT INTO user_roles (user_id, role_id) SELECT :user_id, id FROM roles WHERE code = :role',
        );
        foreach ($roles as $role) {
            $roleStatement->execute(['user_id' => $userId, 'role' => $role]);
        }
        return $userId;
    }

    /** @param array<string, mixed> $overrides */
    protected function createProfile(int $userId, string $slug, array $overrides = []): int
    {
        $defaults = [
            'user_id' => $userId,
            'slug' => $slug,
            'display_name' => ucwords(str_replace('-', ' ', $slug)),
            'headline' => 'Tutor helping learners prepare with confidence',
            'profile_description' => 'A patient tutor focused on practical learner support and exam preparation.',
            'teaching_approach' => 'Lessons use clear explanations, practice questions and feedback.',
            'profile_image_path' => null,
            'years_experience' => 4,
            'province' => 'Gauteng',
            'city' => 'Soshanguve',
            'area' => 'Block L',
            'offers_online' => 1,
            'offers_in_person' => 1,
            'travel_radius_km' => 15,
            'hourly_rate' => 150,
            'rate_note' => null,
            'languages' => json_encode(['English', 'Sepedi']),
            'availability' => json_encode(['Weekdays after 16:00']),
            'public_whatsapp' => null,
            'public_phone' => null,
            'public_email' => null,
            'contact_preference' => null,
            'contact_consent_at' => null,
            'verification_status' => 'DRAFT',
            'admin_notes' => null,
            'review_feedback' => null,
            'submitted_at' => null,
            'approved_at' => null,
            'approved_by_user_id' => null,
            'is_published' => 0,
        ];
        $data = array_replace($defaults, $overrides);
        $columns = array_keys($data);
        $statement = $this->pdo->prepare(
            'INSERT INTO tutor_profiles (' . implode(', ', $columns) . ', created_at, updated_at)
             VALUES (:' . implode(', :', $columns) . ', NOW(), NOW())',
        );
        $statement->execute($data);
        return (int) $this->pdo->lastInsertId();
    }

    protected function addSubject(int $profileId, string $subjectSlug = 'mathematics', string $level = 'Grade 12'): void
    {
        $statement = $this->pdo->prepare(
            'INSERT INTO tutor_subjects (tutor_profile_id, subject_id, grade_or_level, created_at)
             SELECT :profile_id, id, :level, NOW() FROM subjects WHERE slug = :slug',
        );
        $statement->execute(['profile_id' => $profileId, 'level' => $level, 'slug' => $subjectSlug]);
        self::assertSame(1, $statement->rowCount(), 'The standardized subject seed is required for integration tests.');
    }

    /** @return array{token: string, csrfToken: string} */
    protected function createSession(int $userId): array
    {
        $session = (new SessionRepository($this->pdo))->create($userId, 3600);
        return ['token' => $session['token'], 'csrfToken' => $session['csrfToken']];
    }

    /** @param array<string, mixed>|null $body @param array{token: string, csrfToken: string}|null $session */
    protected function request(string $method, string $path, ?array $body = null, ?array $session = null): ResponseInterface
    {
        $request = (new ServerRequestFactory())->createServerRequest($method, $path, ['REMOTE_ADDR' => '127.0.0.42'])
            ->withHeader('Accept', 'application/json');
        if ($body !== null) {
            $request = $request->withHeader('Content-Type', 'application/json');
            $request->getBody()->write((string) json_encode($body, JSON_UNESCAPED_SLASHES));
            $request->getBody()->rewind();
        }
        if ($session !== null) {
            $request = $request->withCookieParams(['sc_session' => $session['token']])
                ->withHeader('X-CSRF-Token', $session['csrfToken']);
        }
        return AppFactory::create()->handle($request);
    }

    /** @return array<string, mixed> */
    protected function json(ResponseInterface $response): array
    {
        $response->getBody()->rewind();
        return json_decode((string) $response->getBody(), true, 512, JSON_THROW_ON_ERROR);
    }

    private function cleanDatabase(): void
    {
        $tables = [
            'enquiries', 'tutor_qualifications', 'tutor_subjects', 'sessions', 'audit_logs',
            'api_rate_limits', 'tutor_profiles', 'user_roles', 'users',
        ];
        $this->pdo->exec('SET FOREIGN_KEY_CHECKS = 0');
        foreach ($tables as $table) {
            $this->pdo->exec('TRUNCATE TABLE ' . $table);
        }
        $this->pdo->exec('SET FOREIGN_KEY_CHECKS = 1');
    }
}
