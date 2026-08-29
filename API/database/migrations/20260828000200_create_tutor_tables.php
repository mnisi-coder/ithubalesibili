<?php

declare(strict_types=1);

use Phinx\Migration\AbstractMigration;

final class CreateTutorTables extends AbstractMigration
{
    public function change(): void
    {
        $this->table('tutor_profiles', ['id' => false, 'primary_key' => ['id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('id', 'biginteger', ['identity' => true, 'signed' => false])
            ->addColumn('user_id', 'biginteger', ['signed' => false])
            ->addColumn('slug', 'string', ['limit' => 180])
            ->addColumn('display_name', 'string', ['limit' => 120])
            ->addColumn('headline', 'string', ['limit' => 180, 'null' => true])
            ->addColumn('profile_description', 'text', ['null' => true])
            ->addColumn('teaching_approach', 'text', ['null' => true])
            ->addColumn('profile_image_path', 'string', ['limit' => 500, 'null' => true])
            ->addColumn('years_experience', 'integer', ['signed' => false, 'null' => true])
            ->addColumn('province', 'string', ['limit' => 100, 'null' => true])
            ->addColumn('city', 'string', ['limit' => 120, 'null' => true])
            ->addColumn('area', 'string', ['limit' => 120, 'null' => true])
            ->addColumn('offers_online', 'boolean', ['default' => false])
            ->addColumn('offers_in_person', 'boolean', ['default' => false])
            ->addColumn('travel_radius_km', 'integer', ['signed' => false, 'null' => true])
            ->addColumn('hourly_rate', 'decimal', ['precision' => 10, 'scale' => 2, 'null' => true])
            ->addColumn('rate_note', 'string', ['limit' => 255, 'null' => true])
            ->addColumn('languages', 'json', ['null' => true])
            ->addColumn('availability', 'json', ['null' => true])
            ->addColumn('public_whatsapp', 'string', ['limit' => 30, 'null' => true])
            ->addColumn('public_phone', 'string', ['limit' => 30, 'null' => true])
            ->addColumn('public_email', 'string', ['limit' => 190, 'null' => true])
            ->addColumn('contact_preference', 'string', ['limit' => 30, 'null' => true])
            ->addColumn('contact_consent_at', 'datetime', ['null' => true])
            ->addColumn('verification_status', 'string', ['limit' => 30, 'default' => 'DRAFT'])
            ->addColumn('admin_notes', 'text', ['null' => true])
            ->addColumn('review_feedback', 'text', ['null' => true])
            ->addColumn('submitted_at', 'datetime', ['null' => true])
            ->addColumn('approved_at', 'datetime', ['null' => true])
            ->addColumn('approved_by_user_id', 'biginteger', ['signed' => false, 'null' => true])
            ->addColumn('is_published', 'boolean', ['default' => false])
            ->addTimestamps()
            ->addForeignKey('user_id', 'users', 'id', ['delete' => 'CASCADE', 'update' => 'NO_ACTION'])
            ->addForeignKey('approved_by_user_id', 'users', 'id', ['delete' => 'SET_NULL', 'update' => 'NO_ACTION'])
            ->addIndex(['user_id'], ['unique' => true])
            ->addIndex(['slug'], ['unique' => true])
            ->addIndex(['verification_status', 'is_published'])
            ->addIndex(['province', 'city'])
            ->create();

        $this->table('tutor_subjects', ['id' => false, 'primary_key' => ['id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('id', 'biginteger', ['identity' => true, 'signed' => false])
            ->addColumn('tutor_profile_id', 'biginteger', ['signed' => false])
            ->addColumn('subject_id', 'integer', ['signed' => false])
            ->addColumn('grade_or_level', 'string', ['limit' => 80])
            ->addColumn('created_at', 'datetime', ['default' => 'CURRENT_TIMESTAMP'])
            ->addForeignKey('tutor_profile_id', 'tutor_profiles', 'id', ['delete' => 'CASCADE', 'update' => 'NO_ACTION'])
            ->addForeignKey('subject_id', 'subjects', 'id', ['delete' => 'RESTRICT', 'update' => 'NO_ACTION'])
            ->addIndex(['tutor_profile_id', 'subject_id', 'grade_or_level'], ['unique' => true, 'name' => 'uq_tutor_subject_level'])
            ->addIndex(['subject_id', 'grade_or_level'])
            ->create();

        $this->table('tutor_qualifications', ['id' => false, 'primary_key' => ['id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('id', 'biginteger', ['identity' => true, 'signed' => false])
            ->addColumn('tutor_profile_id', 'biginteger', ['signed' => false])
            ->addColumn('qualification_name', 'string', ['limit' => 180])
            ->addColumn('institution_name', 'string', ['limit' => 180])
            ->addColumn('year_completed', 'integer', ['signed' => false, 'null' => true])
            ->addColumn('verification_status', 'string', ['limit' => 30, 'default' => 'UNVERIFIED'])
            ->addColumn('is_public', 'boolean', ['default' => true])
            ->addTimestamps()
            ->addForeignKey('tutor_profile_id', 'tutor_profiles', 'id', ['delete' => 'CASCADE', 'update' => 'NO_ACTION'])
            ->addIndex(['tutor_profile_id'])
            ->create();

        $this->table('enquiries', ['id' => false, 'primary_key' => ['id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('id', 'biginteger', ['identity' => true, 'signed' => false])
            ->addColumn('type', 'string', ['limit' => 50])
            ->addColumn('tutor_profile_id', 'biginteger', ['signed' => false, 'null' => true])
            ->addColumn('reason', 'string', ['limit' => 120])
            ->addColumn('message', 'text')
            ->addColumn('contact_name', 'string', ['limit' => 120, 'null' => true])
            ->addColumn('contact_email', 'string', ['limit' => 190, 'null' => true])
            ->addColumn('contact_phone', 'string', ['limit' => 30, 'null' => true])
            ->addColumn('status', 'string', ['limit' => 30, 'default' => 'NEW'])
            ->addColumn('created_at', 'datetime', ['default' => 'CURRENT_TIMESTAMP'])
            ->addForeignKey('tutor_profile_id', 'tutor_profiles', 'id', ['delete' => 'SET_NULL', 'update' => 'NO_ACTION'])
            ->addIndex(['type', 'status'])
            ->create();
    }
}
