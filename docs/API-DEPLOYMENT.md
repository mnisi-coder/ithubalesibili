# Second Chance API deployment guide

This guide deploys the PHP Slim API only. The production data store must be
MySQL 8+; the API uses PDO prepared statements and does not require Node.js.

## 1. Required production environment

Copy `API/.env.example` only as a reference. Store real secrets in the hosting
platform's secret manager or in an `.env` file outside the public document root.

```text
APP_ENV=production
APP_DEBUG=false
APP_URL=https://pawprinttechsolutions.co.za/API
PUBLIC_SITE_URL=https://pawprinttechsolutions.co.za
DASH_URL=https://pawprinttechsolutions.co.za

DB_HOST=<managed-mysql-host>
DB_PORT=3306
DB_DATABASE=second_chance
DB_USERNAME=<least-privilege-user>
DB_PASSWORD=<long-random-secret>
DB_CHARSET=utf8mb4

SESSION_COOKIE_NAME=__Host-sc_session
SESSION_TTL_SECONDS=28800
SESSION_COOKIE_SECURE=true
SESSION_COOKIE_SAMESITE=Lax
```

Production startup deliberately fails when HTTPS URLs, a database password, or
secure cookies are missing, or when debug mode is enabled. `SameSite=None` is
rejected unless `Secure=true`.

PHP loads `API/.env` through `vlucas/phpdotenv`. Standard process/container
environment variables take precedence over `.env`, which makes the same build
safe for managed hosting and containers. If an `.env` value contains spaces,
`#`, or other special characters, quote it according to Dotenv syntax. Verify
the resolved names without revealing the password:

```bash
php bin/check-config.php
php bin/check-config.php --database
```

For shared hosting where `.env` is unavailable, copy
`API/config.local.php.example` to `API/config.local.php` and enter the same
settings as a PHP array. `config.local.php` is ignored by Git, must remain
outside `API/public/`, and is also used by Phinx migrations. The precedence is:
server/process variables, `.env`, `config.local.php`, then safe defaults.

The database user needs normal CRUD permissions plus schema-change permissions
during migrations. For stronger separation, run migrations with a temporary
migration credential and give the runtime user CRUD-only permissions.

## 2. Traditional Apache or LiteSpeed hosting

For the current xneelo shared-hosting layout:

1. Upload the complete API project as the case-sensitive `/API/` directory.
2. Delete any old `/API/index.php` Hello World or test entrypoint.
3. Run `composer install --no-dev --classmap-authoritative` in `API/`, or upload
   the locally installed `vendor/` directory when SSH/Composer is unavailable.
4. Ensure hidden files are included so both `.htaccess` files are deployed.
5. `API/.htaccess` routes `/API/v1/...` internally to
   `API/public/index.php` and blocks all non-public application files.
6. Configure production values in `.env` or `config.local.php`, but avoid
   conflicting copies because server variables and `.env` take precedence.
7. Select PHP 8.2+ with PDO MySQL, JSON, and mbstring, then use standard HTTPS
   on port 443.

The production health endpoint is:

```text
https://pawprinttechsolutions.co.za/API/v1/health
```

The recommended future layout is a dedicated API hostname whose document root
points directly to `API/public/`. The protected `/API/` layout above is the
supported configuration for the current production URL.

## 3. Container deployment

`API/Dockerfile` builds a PHP 8.3 Apache image with PDO MySQL and an authoritative
production autoloader. Build from the `API/` directory:

```bash
docker build -t second-chance-api:1.0.0 .
```

Inject the environment through the platform, attach the service to managed
MySQL 8, terminate TLS at the load balancer/reverse proxy, and expose container
port 80 only behind that proxy. The image health check calls `/api/v1/ready`.

`API/compose.yaml` is a local preview stack, not a production secrets file:

```bash
docker compose up -d mysql api
docker compose exec api vendor/bin/phinx migrate
docker compose exec api vendor/bin/phinx seed:run
```

The subject seed is idempotent and contains taxonomy only—no tutor listings.

## 4. Database rollout

Before every production migration:

1. Create and verify a database backup or managed snapshot.
2. Put the exact API image/source revision in the release record.
3. Run `vendor/bin/phinx status` and review pending migrations.
4. Run `vendor/bin/phinx migrate` once from a controlled release job.
5. Run `vendor/bin/phinx seed:run` to ensure standardized subjects exist.
6. Check `vendor/bin/phinx status` again.

Do not run migrations independently in every horizontally scaled API replica.

## 5. First accounts

Run account creation from a protected shell:

```bash
export CREATE_USER_PASSWORD='<long-one-time-password>'
php bin/create-user.php owner@secondchance.co.za SUPER_ADMIN "Platform Owner"
unset CREATE_USER_PASSWORD
```

Force the owner to receive the password through a secure channel. Tutors can be
provisioned with the same command using the `TUTOR` role. The script uses
Argon2id where available and never prints or stores the plaintext password.

## 6. Scheduled maintenance

Run at least daily from cron or the hosting scheduler:

```bash
php bin/cleanup-sessions.php
```

This removes expired/revoked sessions and expired rate-limit buckets.

## 7. Post-deploy checks

```bash
curl -fsS https://pawprinttechsolutions.co.za/API/v1
curl -fsS https://pawprinttechsolutions.co.za/API/v1/health
curl -fsS https://pawprinttechsolutions.co.za/API/v1/ready
```

Then verify in a browser:

1. Admin and tutor login set a Secure, HttpOnly, SameSite session cookie.
2. `/auth/me` returns the expected roles.
3. A tutor can edit only their own profile and submit it.
4. Approval does not publish automatically.
5. Publish makes the approved profile public; unpublish removes it.
6. Draft, submitted, rejected, suspended, and unpublished slugs return 404.
7. Account email, admin notes, unconsented contacts, and private qualifications
   never appear in public responses.
8. Audit rows exist for submit and moderation actions.

## 8. Rollback

Application rollback: redeploy the prior known-good image/source revision. Do
not automatically roll back a database migration after production writes.
Restore a verified snapshot only after reviewing data-loss impact. Phinx down
migrations should be exercised in a disposable copy before any production use.

## 9. Release gate

The API is ready to deploy only when all of these are true:

- `composer install --no-dev` succeeds from the lock file.
- PHP lint and PHPUnit pass.
- migrations and the subject seed pass on MySQL 8 staging.
- production environment validation passes.
- HTTPS, CORS origins, and Secure cookies match the actual domains.
- backup, monitoring, log retention, and the rollback owner are confirmed.
