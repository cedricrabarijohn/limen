# Build context = repo root (context: .. in docker/docker-compose.yml).
FROM node:22-alpine
WORKDIR /workspace

RUN corepack enable

# Manifests first, to benefit from layer caching.
COPY package.json pnpm-workspace.yaml ./
COPY app/package.json ./app/
COPY packages/ui/package.json ./packages/ui/
COPY packages/bricks/package.json ./packages/bricks/
RUN pnpm install || true

# Then the rest of the code.
COPY . .

EXPOSE 3000
CMD ["pnpm", "--filter", "app", "dev"]
