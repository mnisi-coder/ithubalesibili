# Second Chance Directory

Second Chance Directory helps South African learners find community learning
centres, official Grade 12 examination resources, and approved tutors.

## Product ownership

Second Chance Directory is a product of **Paw Print Tech Solutions**. The
website was designed and built by Paw Print Tech Solutions.

This is an independent education directory. Examination resources link to the
official South African Department of Basic Education website, while learning
centre and tutor information should always be confirmed directly with the
listed provider.

## Applications

- `Angular/` — public Angular 19 website and tutor directory.
- `Dash/` — Angular dashboard for tutors and administrators.
- `API/` — PHP 8.2+ Slim REST API backed by MySQL 8.
- `docs/` — deployment and operational documentation.

## Local development

Public website:

```bash
cd Angular
npm install
npm start
```

Dashboard:

```bash
cd Dash
npm install
npm start
```

API:

```bash
cd API
cp .env.example .env
composer install
vendor/bin/phinx migrate
vendor/bin/phinx seed:run
php -S 127.0.0.1:8080 -t public public/router.php
```

Never commit a real `.env` file. PHP loads `API/.env` through Dotenv, while
hosting-platform and container environment variables take precedence.

## API deployment

Before deploying, run the safe configuration checker:

```bash
cd API
php bin/check-config.php --database
```

The web-server document root must be `API/public/`. Follow the complete
environment, migration, HTTPS, health-check, and rollback procedure in
[`docs/API-DEPLOYMENT.md`](docs/API-DEPLOYMENT.md).

## Tests

Run each application test suite from its own directory:

```bash
cd Angular && npm test -- --watch=false --browsers=ChromeHeadless
cd ../Dash && npm test -- --watch=false --browsers=ChromeHeadless
cd ../API && composer test
```
