# nanimaut-frontend
Read AGENTS.md. Shared context lives in nanimaut-harness. See its docs/TEAM.md and docs/ORCA.md. The frontend bootstrap is at the repository root. See the local setup and checks below. No automatic milestone execution.

## Локальный запуск

Используйте Node.js 24.11.0 (см. `.node-version`) и Corepack (проверено на 0.34.0). Corepack запускает pnpm 10.34.9 из `packageManager` в `package.json`, поэтому отдельная установка pnpm не требуется. Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3 и Playwright 1.65.2 закреплены в манифесте и lockfile.

```sh
export NEXT_TELEMETRY_DISABLED=1
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Откройте `http://127.0.0.1:3000`. Все страницы используют локальные демонстрационные данные. Ответы и HTML содержат директиву `noindex`. Sitemap и canonical отсутствуют. Активные вакансии могут содержать демонстрационные ссылки на зарезервированный домен `.example.invalid`.

## Маршруты F1

| Маршрут | Назначение |
| --- | --- |
| `/` | Переход к поиску |
| `/vakansii` | Поиск по названию (`q`), профессии (`occupation`), формату работы (`format`) и номеру страницы (`page`) |
| `/vakansii/{occupation}` | Поиск внутри выбранной профессии, например `/vakansii/backend` |
| `/vakansiya/{id}-{slug}` | Вакансия или архивная карточка, например `/vakansiya/fixture-001-frontend` |
| `/kompanii`, `/kompanii/{slug}` | Каталог и страница работодателя с его вакансиями |

Поиск использует GET-форму и ссылки пагинации. Закрытые вакансии доступны в архиве работодателя. Вакансии с неподтверждённой актуальностью отображаются с пометкой и без ссылки на отклик. Статусы и даты заданы в локальных данных. Неизвестные адреса возвращают 404.

## Проверки

```sh
export NEXT_TELEMETRY_DISABLED=1
corepack pnpm install --frozen-lockfile
corepack pnpm exec playwright install chromium
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
corepack pnpm test:e2e
```

Для установки нужны публичный npm registry и загрузки браузеров Playwright. В Linux CI команда установки браузера использует `--with-deps` для системных библиотек. Сборка и проверки используют локальные данные и системные шрифты. Playwright запускает production-сборку на `127.0.0.1:3100`, проверяет HTML с отключённым JavaScript и блокирует внешние запросы страницы.

Для сценариев загрузки и восстановления Playwright собирает временную копию приложения на Webpack и запускает её на `127.0.0.1:3101`. Только в этой копии тестовая cookie управляет задержкой, сбоем чтения данных и ошибкой рендеринга. Тесты проверяют исчезновение индикатора загрузки, повтор запроса после предупреждения и восстановление после ошибки без потери фильтров. Скопированное приложение удаляется после остановки тестового сервера.
