.PHONY: dev dev-backend dev-frontend docker-up docker-down docker-logs clean

# ── Local dev ──────────────────────────────────────────────────────
dev-backend:
	cd backend && ./mvnw spring-boot:run

dev-frontend:
	cd frontend && npm install && npm run dev

# Open two terminals and run both
dev:
	@echo "Run 'make dev-backend' in one terminal and 'make dev-frontend' in another."

# ── Docker full-stack ──────────────────────────────────────────────
docker-up:
	docker compose up --build

docker-up-d:
	docker compose up --build -d

docker-down:
	docker compose down

docker-logs:
	docker compose logs -f

docker-clean:
	docker compose down -v --rmi all

# ── Tests ──────────────────────────────────────────────────────────
test-backend:
	cd backend && ./mvnw test

test-frontend:
	cd frontend && npm test -- --watchAll=false

clean:
	cd backend && ./mvnw clean
	cd frontend && rm -rf node_modules dist
