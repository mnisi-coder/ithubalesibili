<?php

declare(strict_types=1);

namespace SecondChance\Api\Tests\Deployment;

use PHPUnit\Framework\TestCase;

final class ApacheDeploymentTest extends TestCase
{
    public function testRootHtaccessRoutesApiSubdirectoryToSlimAndBlocksInternals(): void
    {
        $apiRoot = dirname(__DIR__, 2);
        self::assertFileDoesNotExist($apiRoot . '/index.php');
        $rules = (string) file_get_contents($apiRoot . '/.htaccess');

        self::assertStringContainsString('Options -Indexes', $rules);
        self::assertStringContainsString('RewriteBase /API/', $rules);
        self::assertStringContainsString('RewriteRule ^ public/index.php [QSA,L]', $rules);
        foreach (['bin', 'database', 'docker', 'src', 'tests', 'vendor'] as $directory) {
            self::assertStringContainsString($directory, $rules);
        }
        foreach (['composer', 'config\\.local\\.php', 'phinx\\.php', 'phpunit\\.xml'] as $file) {
            self::assertStringContainsString($file, $rules);
        }
    }

    public function testPublicHtaccessKeepsPublicDocumentRootDeploymentsWorking(): void
    {
        $rules = (string) file_get_contents(dirname(__DIR__, 2) . '/public/.htaccess');
        self::assertStringContainsString('Options -Indexes', $rules);
        self::assertStringContainsString('RewriteRule ^ index.php [QSA,L]', $rules);
    }
}
