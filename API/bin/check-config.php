<?php

declare(strict_types=1);

use Dotenv\Dotenv;
use SecondChance\Api\Config\ConfigurationValidator;
use SecondChance\Api\Config\Settings;
use SecondChance\Api\Support\Database;

require dirname(__DIR__) . '/vendor/autoload.php';

$projectRoot = dirname(__DIR__);
if (!is_file($projectRoot . '/config.local.php')) {
    Dotenv::createImmutable($projectRoot)->safeLoad();
}

try {
    $settings = Settings::load();
    ConfigurationValidator::validate($settings);
    fwrite(STDOUT, "Configuration valid.\n");
    fwrite(STDOUT, 'Environment: ' . $settings['app']['env'] . "\n");
    fwrite(STDOUT, 'API URL: ' . ($settings['app']['url'] ?: '[not set outside production]') . "\n");
    fwrite(STDOUT, 'Public origin: ' . ($settings['app']['public_site_url'] ?: '[not set outside production]') . "\n");
    fwrite(STDOUT, 'Dashboard origin: ' . ($settings['app']['dash_url'] ?: '[not set outside production]') . "\n");
    fwrite(STDOUT, 'Database target: ' . $settings['db']['host'] . ':' . $settings['db']['port'] . '/' . $settings['db']['database'] . "\n");
    fwrite(STDOUT, 'Database password: ' . ((string) $settings['db']['password'] === '' ? '[missing]' : '[set]') . "\n");
    fwrite(STDOUT, 'Secure session cookie: ' . ($settings['session']['secure'] ? 'yes' : 'no') . "\n");

    if (in_array('--database', $argv, true)) {
        $pdo = Database::connect($settings['db']);
        $version = (string) $pdo->query('SELECT VERSION()')->fetchColumn();
        fwrite(STDOUT, "Database connection: successful ($version)\n");
    }
} catch (Throwable $exception) {
    fwrite(STDERR, 'Configuration check failed: ' . $exception->getMessage() . "\n");
    exit(1);
}
