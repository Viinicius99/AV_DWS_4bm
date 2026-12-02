# Aurea Locadora de Luxo (Backend – AV1)

API para uma locadora de carros de luxo (DSW – AV1).

**Problema:** locadoras pequenas controlam reservas em papel ou planilha e acabam reservando o mesmo carro para dois clientes no mesmo período.
**Solução:** API com cadastro de frota, reservas com bloqueio de datas sobrepostas e controle de acesso por perfil.

## Tecnologias e versões

- Node.js e Express 5, arquitetura MVC (routes, controllers, services, middlewares)
- Prisma ORM: `prisma` e `@prisma/client` **7.10.0** (fixos), `@prisma/adapter-mariadb` 7.10.0
- Banco relacional: MySQL (XAMPP / MariaDB)
- Autenticação: JWT (`jsonwebtoken`) e hash de senha (`bcrypt`)

## Perfis e permissões

| Perfil | Pode |
|---|---|
| ADMIN | Criar, editar e excluir carros; ver e cancelar todas as reservas |
| CLIENTE | Ver carros; criar reservas; ver e cancelar somente as suas |

O cadastro público cria sempre um CLIENTE. O ADMIN é criado pelo seed.

## Regra de negócio

Não é possível reservar um carro cujo período se sobreponha a outra reserva **ativa** do mesmo carro (`inicioNovo < fimExistente` e `fimNovo > inicioExistente`). A API responde **409**. Código em `src/services/reservationService.js`.

## Como executar

1. Abra o **XAMPP Control Panel** e inicie o **MySQL** (botão Start).
2. Crie o banco `locadora` em `http://localhost/phpmyadmin` (aba Bancos de dados, nome `locadora`, agrupamento `utf8mb4_unicode_ci`).
3. No terminal, dentro da pasta `backend`:

```bash
npm install
cp .env.example .env        # no Windows: copy .env.example .env
npx prisma migrate deploy   # cria as tabelas
npx prisma generate
npm run seed                # cria o admin (admin@locadora.com / admin123)
npm run dev
```

Variáveis (`.env.example`): `DATABASE_URL`, `JWT_SECRET`, `PORT`, `FRONTEND_URL`.
Formato da URL: `mysql://USUARIO:SENHA@HOST:PORTA/BANCO`. No XAMPP padrão: `mysql://root:@localhost:3306/locadora`.

## Principais rotas

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/auth/register` | público | Cadastro de cliente |
| POST | `/auth/login` | público | Login, devolve o JWT |
| GET | `/cars` | logado | Lista carros |
| GET | `/cars/:id` | logado | Busca um carro |
| POST | `/cars` | ADMIN | Cria carro |
| PUT | `/cars/:id` | ADMIN | Atualiza carro |
| DELETE | `/cars/:id` | ADMIN | Exclui carro (409 se tiver reservas) |
| GET | `/reservations` | logado | Cliente: as suas. Admin: todas |
| POST | `/reservations` | logado | Cria reserva (aplica a regra) |
| DELETE | `/reservations/:id` | dono ou ADMIN | Cancela reserva (403 se for de outro) |

Rotas protegidas exigem o header `Authorization: Bearer <token>`.
Códigos usados: 200, 201, 204, 400, 401, 403, 404, 409, 500.

## Estrutura

```
prisma/   schema.prisma, migrations/, seed.js
src/      routes/, controllers/, services/, middlewares/, lib/prisma.js, app.js, server.js
```
