.PHONY: up down logs install importmap types penpot

# All Docker lives in docker/. We point at the compose file + the root .env
# (otherwise Compose would look for the .env inside docker/ for ${...} interpolation).
COMPOSE = docker compose --env-file .env -f docker/docker-compose.yml

up: ## Build + start the whole environment
	$(COMPOSE) up -d --build

down: ## Stop the environment
	$(COMPOSE) down

logs: ## Follow the logs
	$(COMPOSE) logs -f

install: ## Install dependencies inside the container
	$(COMPOSE) run --rm app pnpm install

importmap: ## (Re)generate the Payload admin import map
	$(COMPOSE) exec app pnpm --filter app generate:importmap

types: ## (Re)generate the Payload types
	$(COMPOSE) exec app pnpm --filter app generate:types

penpot: ## Start Penpot self-host (see official docs)
	@echo "Penpot self-host: https://help.penpot.app/technical-guide/getting-started/#install-with-docker"
