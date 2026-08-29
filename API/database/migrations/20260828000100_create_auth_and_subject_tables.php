<?php

declare(strict_types=1);

use Phinx\Migration\AbstractMigration;

final class CreateAuthAndSubjectTables extends AbstractMigration
{
    public function change(): void
    {
        $this->table('users', ['id' => false, 'primary_key' => ['id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('id', 'biginteger', ['identity' => true, 'signed' => false])
            ->addColumn('email', 'string', ['limit' => 190])
            ->addColumn('password_hash', 'string', ['limit' => 255])
            ->addColumn('display_name', 'string', ['limit' => 120])
            ->addColumn('status', 'string', ['limit' => 30, 'default' => 'ACTIVE'])
            ->addColumn('last_login_at', 'datetime', ['null' => true])
            ->addTimestamps()
            ->addIndex(['email'], ['unique' => true])
            ->create();

        $this->table('roles', ['id' => false, 'primary_key' => ['id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('id', 'integer', ['identity' => true, 'signed' => false])
            ->addColumn('code', 'string', ['limit' => 40])
            ->addColumn('name', 'string', ['limit' => 80])
            ->addIndex(['code'], ['unique' => true])
            ->create();

        $this->table('user_roles', ['id' => false, 'primary_key' => ['user_id', 'role_id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('user_id', 'biginteger', ['signed' => false])
            ->addColumn('role_id', 'integer', ['signed' => false])
            ->addForeignKey('user_id', 'users', 'id', ['delete' => 'CASCADE', 'update' => 'NO_ACTION'])
            ->addForeignKey('role_id', 'roles', 'id', ['delete' => 'RESTRICT', 'update' => 'NO_ACTION'])
            ->create();

        $this->table('sessions', ['id' => false, 'primary_key' => ['id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('id', 'biginteger', ['identity' => true, 'signed' => false])
            ->addColumn('user_id', 'biginteger', ['signed' => false])
            ->addColumn('token_hash', 'char', ['limit' => 64])
            ->addColumn('csrf_token_hash', 'char', ['limit' => 64])
            ->addColumn('expires_at', 'datetime')
            ->addColumn('revoked_at', 'datetime', ['null' => true])
            ->addColumn('last_used_at', 'datetime', ['null' => true])
            ->addColumn('created_at', 'datetime', ['default' => 'CURRENT_TIMESTAMP'])
            ->addForeignKey('user_id', 'users', 'id', ['delete' => 'CASCADE', 'update' => 'NO_ACTION'])
            ->addIndex(['token_hash'], ['unique' => true])
            ->addIndex(['user_id', 'expires_at'])
            ->create();

        $this->table('subjects', ['id' => false, 'primary_key' => ['id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('id', 'integer', ['identity' => true, 'signed' => false])
            ->addColumn('name', 'string', ['limit' => 120])
            ->addColumn('slug', 'string', ['limit' => 140])
            ->addColumn('is_active', 'boolean', ['default' => true])
            ->addTimestamps()
            ->addIndex(['name'], ['unique' => true])
            ->addIndex(['slug'], ['unique' => true])
            ->create();

        $this->table('audit_logs', ['id' => false, 'primary_key' => ['id'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('id', 'biginteger', ['identity' => true, 'signed' => false])
            ->addColumn('actor_user_id', 'biginteger', ['signed' => false, 'null' => true])
            ->addColumn('action', 'string', ['limit' => 100])
            ->addColumn('entity_type', 'string', ['limit' => 80])
            ->addColumn('entity_id', 'biginteger', ['signed' => false, 'null' => true])
            ->addColumn('metadata', 'json', ['null' => true])
            ->addColumn('created_at', 'datetime', ['default' => 'CURRENT_TIMESTAMP'])
            ->addForeignKey('actor_user_id', 'users', 'id', ['delete' => 'SET_NULL', 'update' => 'NO_ACTION'])
            ->addIndex(['entity_type', 'entity_id'])
            ->addIndex(['created_at'])
            ->create();

        $this->table('api_rate_limits', ['id' => false, 'primary_key' => ['bucket_key'], 'engine' => 'InnoDB', 'collation' => 'utf8mb4_unicode_ci'])
            ->addColumn('bucket_key', 'char', ['limit' => 64])
            ->addColumn('hit_count', 'integer', ['signed' => false, 'default' => 0])
            ->addColumn('window_started_at', 'datetime')
            ->addColumn('expires_at', 'datetime')
            ->addIndex(['expires_at'])
            ->create();

        $this->execute("INSERT INTO roles (code, name) VALUES ('SUPER_ADMIN', 'Super administrator'), ('ADMIN', 'Administrator'), ('TUTOR', 'Tutor')");
    }
}
