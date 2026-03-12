# Smart Attendance Portal

A monorepo managed with [Nx](https://nx.dev) and [pnpm workspaces](https://pnpm.io/workspaces).

## Workspace structure

```
smart-attendance-portal/
├── apps/
│   ├── web-SAP/          # Employee & HR web app (React 19, Vite, TanStack Router)
│   ├── admin-portal/     # Super-admin portal (React 18, Vite, ShadCN)
│   └── mobile-SAP/       # Mobile app (React Native 0.76)
└── libs/
    ├── config/           # @shared/config
    ├── hooks/            # @shared/hooks
    ├── types/            # @shared/types
    ├── ui/               # @shared/ui
    └── utils/            # @shared/utils
```

## Prerequisites

| Tool              | Version     | Notes                                                                         |
| ----------------- | ----------- | ----------------------------------------------------------------------------- |
| Node.js           | 18 or later |                                                                               |
| pnpm              | 10.20.0     | `npm install -g pnpm@10.20.0`                                                 |
| Nx CLI (optional) | 22.x        | `npm install -g nx` — enables running `nx` directly instead of `pnpm exec nx` |

For mobile development you also need:

- **iOS**: Xcode 14+, CocoaPods (`sudo gem install cocoapods`)
- **Android**: Android Studio, Java 17

## Setup

### 1. Install dependencies

```bash
pnpm install
```

This installs all dependencies for every app and shared library in a single command.

### 2. Run an app

```bash
# Employee/HR web app
pnpm dev:web

# Admin portal
pnpm dev:admin

# Start all web apps in parallel
pnpm dev:all

# React Native — Metro bundler
pnpm dev:mobile

# Then in a separate terminal
cd apps/mobile-SAP && pnpm ios     # iOS simulator
cd apps/mobile-SAP && pnpm android # Android emulator
```

### 3. iOS — install CocoaPods (first time only)

```bash
cd apps/mobile-SAP/ios && pod install
```

## Common Nx commands

```bash
# See the full project dependency graph in the browser
pnpm graph

# Build everything
pnpm build

# Build only projects affected by your changes (branch comparison against main)
pnpm build:affected

# Run all tests
pnpm test

# Run tests only for affected projects
pnpm test:affected

# Lint everything
pnpm lint

# Lint only affected projects
pnpm lint:affected

# Format all files
pnpm format

# Target a specific project directly
pnpm exec nx dev web-SAP
pnpm exec nx build admin-portal
pnpm exec nx test @shared/utils
```

## web-SAP extras

```bash
cd apps/web-SAP

# Storybook
pnpm storybook

# E2E tests (Playwright) — requires a running dev server
pnpm test:e2e

# Type coverage report
pnpm test:unit:coverage
```

## How Nx caching works

Nx caches the output of `build`, `test`, `lint`, and `typecheck` tasks locally in `.nx/cache`. On a cache hit the task is skipped entirely and replayed from disk, making subsequent runs much faster. The cache is keyed on source file content, so it is always safe to rely on.

To clear the local cache:

```bash
pnpm exec nx reset
```

## Shared libraries

The five packages under `libs/` are referenced as `workspace:*` dependencies by both web apps and the mobile app. They are plain TypeScript packages — add shared code to `libs/<name>/src/index.ts` and import it with `@shared/<name>`.

## Deploying to Render

Both web apps are deployed as Docker-based Web Services. The `render.yaml` Blueprint at the repo root defines both services so Render can configure them automatically.

### Option A — Blueprint (recommended)

1. Push your repo to GitHub / GitLab.
2. In the Render dashboard go to **New → Blueprint** and connect the repo.
3. Render reads `render.yaml` and creates `web-sap` and `admin-portal` services automatically.
4. Add any environment variables (API URLs, Firebase config, etc.) in the Render dashboard under each service's **Environment** tab.

### Option B — Manual (per service)

1. **New → Web Service** → connect the repo.
2. Set **Runtime** to **Docker**.
3. Set **Dockerfile Path** to `./apps/web-SAP/Dockerfile` (or `./apps/admin-portal/Dockerfile`).
4. Set **Docker Context** to `.` (the repo root — required so the build can reach `libs/`).
5. Set the **Health Check Path** to `/health`.
6. Deploy.

### How the Docker build works

Each Dockerfile is a two-stage build:

```
Stage 1 (node:20-alpine)
  └── pnpm install (whole workspace)
  └── nx build <app>          ← builds the app + its shared libs
      └── apps/<app>/dist/

Stage 2 (nginx:stable-alpine)
  └── copies dist/ into nginx html root
  └── uses apps/<app>/nginx.conf (gzip, SPA fallback, security headers)
```

The build context is always the **repo root** (`.`), which is why the `dockerContext: .` setting is critical — the Dockerfile needs access to `libs/` during the build.

## Troubleshooting

| Problem                                         | Fix                                                                                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `nx: command not found`                         | Use `pnpm exec nx` or install the global CLI: `npm i -g nx`                                                                         |
| Fresh install warns about ignored build scripts | Run `pnpm approve-builds` and select all, or the `pnpm.onlyBuiltDependencies` list in `package.json` already covers the common ones |
| iOS build fails after pulling                   | Run `pod install` again inside `apps/mobile-SAP/ios`                                                                                |
| Nx complains about outdated cache               | Run `pnpm exec nx reset`                                                                                                            |
