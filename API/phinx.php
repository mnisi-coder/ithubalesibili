<?php

declare(strict_types=1);

use Dotenv\Dotenv;
use SecondChance\Api\Config\Settings;

require __DIR__ . '/vendor/autoload.php';

if (!is_file(__DIR__ . '/config.local.php')) {
    Dotenv::createImmutable(__DIR__)->safeLoad();
}

$database = Settings::load()['db'];

return [
    'paths' => [
        'migrations' => __DIR__ . '/database/migrations',
        'seeds' => __DIR__ . '/database/seeds',
    ],
    'environments' => [
        'default_migration_table' => 'phinxlog',
        'default_environment' => 'default',
        'default' => [
            'adapter' => 'mysql',
            'host' => $database['host'],
            'port' => $database['port'],
            'name' => $database['database'],
            'user' => $database['username'],
            'pass' => $database['password'],
            'charset' => $database['charset'],
            'collation' => 'utf8mb4_unicode_ci',
        ],
    ],
    'version_order' => 'creation',
];
