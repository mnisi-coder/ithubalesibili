<?php

declare(strict_types=1);

use Dotenv\Dotenv;
use SecondChance\Api\AppFactory;

require dirname(__DIR__) . '/vendor/autoload.php';

Dotenv::createImmutable(dirname(__DIR__))->safeLoad();

try {
    $app = AppFactory::create();
    $app->run();
} catch (Throwable $exception) {
    error_log('Second Chance API bootstrap failure: ' . $exception->getMessage());
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo '{"error":{"code":"SERVICE_UNAVAILABLE","message":"The API is temporarily unavailable."}}';
}
