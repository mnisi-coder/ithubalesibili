<?php

declare(strict_types=1);

namespace SecondChance\Api;

use SecondChance\Api\Config\Settings;
use SecondChance\Api\Config\ConfigurationValidator;
use SecondChance\Api\Controllers\AdminTutorController;
use SecondChance\Api\Controllers\AuthController;
use SecondChance\Api\Controllers\EnquiryController;
use SecondChance\Api\Controllers\PublicTutorController;
use SecondChance\Api\Controllers\TutorController;
use SecondChance\Api\Middleware\ApiExceptionMiddleware;
use SecondChance\Api\Middleware\CorsMiddleware;
use SecondChance\Api\Middleware\CsrfMiddleware;
use SecondChance\Api\Middleware\JsonOnlyMiddleware;
use SecondChance\Api\Middleware\RateLimitMiddleware;
use SecondChance\Api\Middleware\RoleMiddleware;
use SecondChance\Api\Middleware\SessionAuthMiddleware;
use SecondChance\Api\Middleware\SecurityHeadersMiddleware;
use SecondChance\Api\Repositories\AuditLogRepository;
use SecondChance\Api\Repositories\EnquiryRepository;
use SecondChance\Api\Repositories\RateLimitRepository;
use SecondChance\Api\Repositories\SessionRepository;
use SecondChance\Api\Repositories\TutorRepository;
use SecondChance\Api\Repositories\UserRepository;
use SecondChance\Api\Services\AdminTutorService;
use SecondChance\Api\Services\AuthService;
use SecondChance\Api\Services\PublicTutorService;
use SecondChance\Api\Services\TutorProfileService;
use SecondChance\Api\Support\Database;
use SecondChance\Api\Validators\TutorProfileValidator;
use Slim\App;
use Slim\Factory\AppFactory as SlimAppFactory;
use Slim\Routing\RouteCollectorProxy;

final class AppFactory
{
    public static function create(): App
    {
        $settings = Settings::load();
        ConfigurationValidator::validate($settings);
        $pdo = Database::connect($settings['db']);
        $users = new UserRepository($pdo);
        $sessions = new SessionRepository($pdo);
        $tutors = new TutorRepository($pdo);
        $audit = new AuditLogRepository($pdo);
        $limits = new RateLimitRepository($pdo);
        $profileService = new TutorProfileService($tutors, new TutorProfileValidator(), $audit);

        $authController = new AuthController(
            new AuthService($users, $sessions, (int) $settings['session']['ttl']),
            $sessions,
            $settings['session'],
        );
        $publicTutors = new PublicTutorController(new PublicTutorService($tutors), $tutors);
        $tutorController = new TutorController($profileService);
        $adminController = new AdminTutorController(new AdminTutorService($tutors, $profileService, $audit));
        $enquiryController = new EnquiryController(new EnquiryRepository($pdo), $tutors);

        $auth = new SessionAuthMiddleware($sessions, $users, (string) $settings['session']['cookie_name']);
        $csrf = new CsrfMiddleware();
        $tutorRole = new RoleMiddleware(['TUTOR']);
        $adminRole = new RoleMiddleware(['ADMIN', 'SUPER_ADMIN']);

        $app = SlimAppFactory::create();
        $app->group('/{apiPrefix:api|API}/v1', function (RouteCollectorProxy $api) use (
            $authController, $publicTutors, $tutorController, $adminController, $enquiryController,
            $auth, $csrf, $tutorRole, $adminRole, $limits, $pdo,
        ): void {
            $api->get('', static function ($request, $response) {
                $response->getBody()->write('{"data":{"name":"Second Chance API","version":"v1","status":"ok"}}');
                return $response->withHeader('Content-Type', 'application/json');
            });
            $api->get('/health', static function ($request, $response) {
                $response->getBody()->write('{"data":{"status":"ok"}}');
                return $response->withHeader('Content-Type', 'application/json');
            });
            $api->get('/ready', static function ($request, $response) use ($pdo) {
                $pdo->query('SELECT 1')->fetchColumn();
                $response->getBody()->write('{"data":{"status":"ready","database":"connected"}}');
                return $response->withHeader('Content-Type', 'application/json');
            });

            $api->post('/auth/login', [$authController, 'login'])
                ->add(new RateLimitMiddleware($limits, 'auth-login', 10, 900));
            $api->get('/auth/me', [$authController, 'me'])->add($auth);
            $api->post('/auth/logout', [$authController, 'logout'])->add($csrf)->add($auth);

            $api->get('/subjects', [$publicTutors, 'subjects']);
            $api->get('/tutors', [$publicTutors, 'index']);
            $api->get('/tutors/{slug:[a-z0-9-]+}', [$publicTutors, 'show']);
            $api->post('/enquiries', [$enquiryController, 'create'])
                ->add(new RateLimitMiddleware($limits, 'public-enquiry', 8, 3600));

            $api->group('/tutor', function (RouteCollectorProxy $tutor) use ($tutorController): void {
                $tutor->get('/profile', [$tutorController, 'profile']);
                $tutor->put('/profile', [$tutorController, 'updateProfile']);
                $tutor->put('/subjects', [$tutorController, 'updateSubjects']);
                $tutor->post('/qualifications', [$tutorController, 'createQualification']);
                $tutor->put('/qualifications/{id:[0-9]+}', [$tutorController, 'updateQualification']);
                $tutor->delete('/qualifications/{id:[0-9]+}', [$tutorController, 'deleteQualification']);
                $tutor->post('/profile/submit', [$tutorController, 'submit']);
            })->add($csrf)->add($tutorRole)->add($auth);

            $api->group('/admin/tutors', function (RouteCollectorProxy $admin) use ($adminController): void {
                $admin->get('', [$adminController, 'index']);
                $admin->get('/{id:[0-9]+}', [$adminController, 'show']);
                $admin->post('/{id:[0-9]+}/{action:approve|request-changes|reject|suspend|publish|unpublish}', [$adminController, 'action']);
            })->add($csrf)->add($adminRole)->add($auth);
        });

        $app->addRoutingMiddleware();
        $app->addBodyParsingMiddleware();
        $app->add(new JsonOnlyMiddleware());
        $app->add(new ApiExceptionMiddleware((bool) $settings['app']['debug']));
        $app->add(new SecurityHeadersMiddleware());
        $app->add(new CorsMiddleware($settings['app']['allowed_origins']));
        return $app;
    }
}
