<?php

declare(strict_types=1);

use Phinx\Seed\AbstractSeed;

final class SubjectSeeder extends AbstractSeed
{
    public function run(): void
    {
        $names = [
            'Accounting', 'Afrikaans First Additional Language', 'Afrikaans Home Language',
            'Agricultural Sciences', 'Business Studies', 'Computer Applications Technology',
            'Economics', 'English First Additional Language', 'English Home Language',
            'Geography', 'History', 'Information Technology', 'Life Sciences',
            'Mathematical Literacy', 'Mathematics', 'Physical Sciences', 'Tourism',
        ];

        $statement = $this->getAdapter()->getConnection()->prepare(
            'INSERT INTO subjects (name, slug, is_active, created_at, updated_at)
             VALUES (:name, :slug, 1, NOW(), NOW())
             ON DUPLICATE KEY UPDATE name = VALUES(name), is_active = 1, updated_at = NOW()',
        );
        foreach ($names as $name) {
            $slug = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $name) ?? '', '-'));
            $statement->execute(['name' => $name, 'slug' => $slug]);
        }
    }
}
