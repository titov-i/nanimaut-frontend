# nanimaut-frontend
Read AGENTS.md. Shared context lives in nanimaut-harness. See its docs/TEAM.md and docs/ORCA.md. The frontend bootstrap is at the repository root. See the local setup and checks below. No automatic milestone execution.

## Локальный запуск F0

Используйте Node.js 24.11.0 (см. `.node-version`) и Corepack (проверено на 0.34.0). Corepack запускает pnpm 10.34.9 из `packageManager` в `package.json`, поэтому отдельная установка pnpm не требуется. Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3 и Playwright 1.65.2 закреплены в манифесте и lockfile.

```sh
export NEXT_TELEMETRY_DISABLED=1
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Откройте `http://127.0.0.1:3000`. Главная страница включает явно помеченный демонстрационный пример из локального адаптера. Ответ и HTML содержат директиву `noindex, nofollow`. Для этого стенда sitemap и canonical отсутствуют.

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

Для установки нужны публичный npm registry и загрузки браузеров Playwright. В Linux CI команда установки браузера использует `--with-deps` для системных библиотек. Сборка и проверки используют локальные данные и системные шрифты. Browser smoke запускает production-сборку на `127.0.0.1:3100`, проверяет HTML с отключённым JavaScript и блокирует внешние запросы страницы.
