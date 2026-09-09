<?php

declare(strict_types=1);

use Dotenv\Dotenv;
use SecondChance\Api\Config\Settings;
use SecondChance\Api\Support\Database;

require dirname(__DIR__) . '/vendor/autoload.php';
$projectRoot = dirname(__DIR__);
if (!is_file($projectRoot . '/config.local.php')) {
    Dotenv::createImmutable($projectRoot)->safeLoad();
}

$pdo = Database::connect(Settings::load()['db']);
$sessions = $pdo->exec('DELETE FROM sessions WHERE expires_at < NOW() OR revoked_at < DATE_SUB(NOW(), INTERVAL 7 DAY)');
$limits = $pdo->exec('DELETE FROM api_rate_limits WHERE expires_at < NOW()');
fwrite(STDOUT, "Removed $sessions expired sessions and $limits expired rate-limit buckets.\n");
