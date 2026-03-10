# ── Stage 1: Build ────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

RUN corepack enable && corepack prepare pnpm@10.20.0 --activate

WORKDIR /repo

# Copy workspace manifests for better layer caching
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./

COPY apps/web-SAP/package.json      apps/web-SAP/package.json
COPY apps/admin-portal/package.json apps/admin-portal/package.json
COPY apps/mobile-SAP/package.json   apps/mobile-SAP/package.json
COPY libs/config/package.json       libs/config/package.json
COPY libs/hooks/package.json        libs/hooks/package.json
COPY libs/types/package.json        libs/types/package.json
COPY libs/ui/package.json           libs/ui/package.json
COPY libs/utils/package.json        libs/utils/package.json

RUN pnpm install --frozen-lockfile

COPY . .

# Build admin-portal and its shared-lib dependencies
RUN pnpm exec nx build admin-portal

# ── Stage 2: Serve ─────────────────────────────────────────────────────────────
FROM nginx:stable-alpine

COPY apps/admin-portal/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /repo/apps/admin-portal/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
