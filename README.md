# ClickBeard

Aplicacao com frontend React/Vite, backend NestJS e banco PostgreSQL.

## Subir com Docker

Pre-requisito: Docker Desktop instalado e em execução.

Crie um arquivo `.env` na raiz (você pode copiar de `.env.example`) e ajuste os valores conforme necessário.

```bash
docker compose up --build
```

Servicos:

- Frontend: http://localhost:8080
- Backend: http://localhost:3000
- PostgreSQL: localhost:5432

## Desenvolvimento com Docker (hot reload)

Para desenvolver com atualização automática no frontend e backend, use o compose de desenvolvimento:

```bash
docker compose -f docker-compose.dev.yml up --build
```

Endpoints em modo desenvolvimento:

- Frontend (Vite): http://localhost:5173
- Backend (Nest): http://localhost:3000
- PostgreSQL: localhost:5432

Ao salvar arquivos em `client/src` ou `server/src`, os containers devem recarregar automaticamente.

Para parar os serviços de desenvolvimento:

```bash
docker compose -f docker-compose.dev.yml down
```

## Parar os containers

```bash
docker compose down
```

Para remover tambem o volume do banco:

```bash
docker compose down -v
```

## Observacoes

- O backend e o banco recebem variaveis de ambiente via arquivo `.env` (ou defaults definidos no `docker-compose.yml`).
- Em desenvolvimento, `docker-compose.dev.yml` usa Vite em modo watch no frontend e Nest em modo watch no backend.

## Primeiro acesso (seed admin)

Ao subir com Docker, o backend cria automaticamente as tabelas (via Sequelize com `synchronize: true`).

Tambem e criado um usuario admin inicial (seed), com a role `admin`, para facilitar os testes:

- Email: `admin@clickbeard.local`
- Senha: `admin123`

Voce pode alterar essas credenciais no arquivo `.env` usando:

- `SEED_ADMIN_ON_START`
- `SEED_ADMIN_NAME`
- `SEED_ADMIN_EMAIL`
- `SEED_ADMIN_PASSWORD`

## Modelo entidade e Relacionamento

![alt text](ERDiagram.png)
