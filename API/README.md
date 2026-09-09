# Second Chance PHP API

Slim 4 REST API for Second Chance authentication, tutor profiles, public tutor
discovery, administrator moderation, audit logging, and tutor reports.

## Requirements

- PHP 8.2 or newer with PDO MySQL, JSON, mbstring, and OpenSSL
- MySQL 8 or newer using InnoDB and utf8mb4
- Composer 2
- HTTPS in production

The web-server document root **must be `API/public/`**. Never expose the API
project root, `.env`, `vendor/`, migrations, or CLI scripts through the web
server.

## First local setup

```bash
cp .env.example .env
composer install
vendor/bin/phinx migrate
vendor/bin/phinx seed:run
php -S 127.0.0.1:8080 -t public public/router.php
```

Create accounts without placing a password in shell history:

```bash
export CREATE_USER_PASSWORD='use-a-long-temporary-password'
php bin/create-user.php admin@example.com SUPER_ADMIN "Platform Admin"
php bin/create-user.php tutor@example.com TUTOR "Tutor Name"
unset CREATE_USER_PASSWORD
```

No fake public tutors are seeded. A new tutor starts in `DRAFT`.

Validate `.env` safely without printing its password:

```bash
php bin/check-config.php
php bin/check-config.php --database
```

On shared hosting that does not support `.env`, copy
`config.local.php.example` to `config.local.php` and fill in the production
values. The real file is ignored by Git and must stay outside `public/`.
When `config.local.php` exists, the API does not load `.env`; server/process
environment variables still take precedence over the PHP configuration file.

## Tests

Fast tests run with:

```bash
composer test
```

Database integration tests require a migrated, isolated MySQL database:

```bash
RUN_DB_INTEGRATION=1 \
APP_ENV=testing \
DB_DATABASE=second_chance_test \
vendor/bin/phpunit --testdox
```

Never point the integration suite at production: it truncates application
tables between tests.

## Health checks

- `GET /API/v1` confirms the versioned API base URL. The lowercase `/api/v1`
  prefix remains supported for existing clients.
- `GET /api/v1/health` confirms the PHP application can start.
- `GET /api/v1/ready` confirms the database connection can execute a query.

See [API deployment guide](../docs/API-DEPLOYMENT.md) for the complete rollout,
environment, migration, proxy, HTTPS, rollback, and post-deploy checklist.

## xneelo / Apache Deployment

Upload the full contents of this `API/` directory to the production `/API/`
folder. The only Slim entrypoint is `API/public/index.php`; do not create or
retain a root `API/index.php` test or Hello World file.

On this shared-hosting layout, `API/.htaccess` internally forwards clean
`/API/v1/...` requests to `public/index.php` while preserving the original URI
for Slim. It also disables directory indexes and blocks direct access to
configuration, source, dependencies, migrations, CLI scripts, tests, and
container files. `API/public/.htaccess` remains responsible for deployments
where `public/` is the actual document root.

Deployment requirements:

1. Use normal HTTPS on port 443; no custom application port is required.
2. Ensure Apache/LiteSpeed permits `RewriteEngine`, `RewriteBase`, and
   `.htaccess` overrides.
3. Keep `.env` populated with production values, or use only the ignored
   `config.local.php` alternative documented above. Do not deploy conflicting
   values in both files.
4. Upload `vendor/` when Composer cannot be executed through xneelo SSH.
5. Select PHP 8.2 or newer with PDO MySQL, JSON, and mbstring enabled.
6. Keep `APP_DEBUG=false` and secure session cookies enabled.

Verify after upload:

```text
https://pawprinttechsolutions.co.za/API/v1
https://pawprinttechsolutions.co.za/API/v1/health
https://pawprinttechsolutions.co.za/API/v1/ready
```

The preferred future layout is still a dedicated API host whose document root
points directly to `API/public/`, but it is not required for the `/API/v1/...`
production URLs above.
