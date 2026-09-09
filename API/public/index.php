<?php

declare(strict_types=1);

use Dotenv\Dotenv;
use SecondChance\Api\AppFactory;

require dirname(__DIR__) . '/vendor/autoload.php';

Dotenv::createImmutable(dirname(__DIR__))->safeLoad();

error_log('[API DEBUG] ===============================');
error_log('[API DEBUG] Request started');
error_log('[API DEBUG] URI: ' . ($_SERVER['REQUEST_URI'] ?? 'UNKNOWN'));
error_log('[API DEBUG] PHP version: ' . PHP_VERSION);

try {
    error_log('[API DEBUG] About to create application');

    $app = AppFactory::create();

    error_log('[API DEBUG] Application created successfully');
    error_log('[API DEBUG] About to run application');

    $app->run();

    error_log('[API DEBUG] Request completed');

} catch (\Throwable $exception) {

    error_log('[API ERROR] Bootstrap failure');
    error_log('[API ERROR] Type: ' . get_class($exception));
    error_log('[API ERROR] Message: ' . $exception->getMessage());
    error_log('[API ERROR] File: ' . $exception->getFile());
    error_log('[API ERROR] Line: ' . $exception->getLine());
    error_log('[API ERROR] Trace: ' . $exception->getTraceAsString());

    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');

    echo json_encode([
        'error' => [
            'code' => 'SERVICE_UNAVAILABLE',
            'message' => 'The API is temporarily unavailable.'
        ]
    ]);
}