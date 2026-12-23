# --- Stage 1: Base ---
FROM oven/bun:1-slim AS base
WORKDIR /app

# --- Stage 2: Development (hot-reload) ---
FROM base AS dev
COPY package.json bun.lock* ./
RUN bun install
COPY . .
RUN mkdir -p /app/data
EXPOSE 3001
CMD ["bun", "--watch", "src/server.ts"]

# --- Stage 3: Production (ringan & non-root) ---
FROM base AS prod
ENV NODE_ENV=production
WORKDIR /app

RUN mkdir -p /app/data && chown -R bun:bun /app
USER bun

COPY --chown=bun:bun package.json bun.lock* ./
RUN bun install --production --frozen-lockfile

COPY --chown=bun:bun src ./src
COPY --chown=bun:bun tsconfig.json ./

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD ["bun", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 3001) + '/api/v1/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

CMD ["bun", "src/server.ts"]