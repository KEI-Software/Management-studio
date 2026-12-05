# KEI Management Studio

Sistema interno de KEI Software para gestionar **clientes** (con su contacto), **proyectos** y **pagos**.
Lo usan solo 3 personas, cada una con su usuario y contraseña.

## Stack

- Next.js 16 (App Router, Server Actions) + TypeScript + Tailwind CSS 4
- Drizzle ORM + SQLite/libSQL (archivo local en desarrollo, [Turso](https://turso.tech) en producción)
- Login propio: contraseñas con bcrypt, sesión en cookie httpOnly firmada (JWT con `jose`)

## Primeros pasos

```bash
npm install
npm run setup     # crea .env.local con AUTH_SECRET y 3 usuarios con contraseñas aleatorias
npm run db:push   # crea las tablas en data/kei.db
npm run db:seed   # crea los 3 usuarios definidos en KEI_USERS
npm run dev       # http://localhost:3000
```

Las credenciales iniciales quedan en `.env.local` (variable `KEI_USERS`, formato `usuario|Nombre|contraseña`).
Ese archivo **no se sube a git**. Pasale a cada socio la suya por un canal privado; después cada uno
la cambia desde **Mi cuenta**.

Para cambiar los nombres de usuario, editá `KEI_USERS` **antes** de correr `db:seed`
(el seed solo crea los usuarios que no existen; no modifica los existentes).

## Funcionalidades

- **Resumen**: clientes, proyectos en curso, propuestas, cobrado del mes y saldo por cobrar (por moneda),
  pagos pendientes (vencidos en rojo) y últimos cobros.
- **Clientes**: datos de contacto (persona, email, teléfono con link a WhatsApp, web, ubicación, notas) y sus proyectos.
- **Proyectos**: estado (propuesta / en curso / pausado / terminado / cancelado), responsable, moneda (USD/ARS),
  presupuesto, fechas, alcance y avance de cobro.
- **Pagos**: se registran desde cada proyecto, como *cobrado* o *pendiente* (cuotas a cobrar). Listado general con filtros.

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` / `start` | Build y servidor de producción |
| `npm run db:push` | Aplica el esquema (`src/db/schema.ts`) a la base |
| `npm run db:seed` | Crea los usuarios de `KEI_USERS` |
| `npm run db:studio` | Abre Drizzle Studio para ver/editar la base |

## Estructura

```
src/
  app/login/            pantalla de login
  app/(app)/            páginas protegidas (resumen, clientes, proyectos, pagos, cuenta)
  components/           UI compartida
  db/schema.ts          tablas: users, clients, projects, payments
  lib/actions.ts        server actions (login, CRUD)
  lib/queries.ts        consultas
  lib/auth.ts           sesión y requireUser()
  proxy.ts              redirige a /login si no hay sesión
scripts/                setup de .env.local y seed de usuarios
```

## Producción

Desplegado en Vercel (proyecto `gestion-kei`) con una base Turso creada desde el Vercel Marketplace.
La integración define `TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN` (el código también acepta
`DATABASE_URL` / `DATABASE_AUTH_TOKEN`). Además hay que tener `AUTH_SECRET` y `KEI_USERS` en Vercel.

Para cambiar el esquema en producción: bajar las variables con
`vercel env pull .vercel/.env.production.local --environment production` y correr
`npx tsx --env-file=.vercel/.env.production.local node_modules/drizzle-kit/bin.cjs push`.
Borrar ese archivo después.
