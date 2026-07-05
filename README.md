# Enterprise UI Starter (Angular 17 + PrimeNG)

Base empresarial UI (Angular 17):
- Arquitectura por `core/shared/features`
- Layout principal `header + sidebar + footer + router-outlet`
- Routing con lazy loading
- JWT auth con `guards` + `interceptors`
- Consumo de API REST (ejemplo: `/health`)

## Ejecutar

- `npm start` (o `ng serve`) y abre `http://localhost:4200/`

## Credenciales (sin backend)

En desarrollo viene habilitado un mock API (interceptor) con:
- Usuario: `admin`
- Password: `Admin123!`

## Configuracion API

- `.\environment.development.ts` (`apiBaseUrl` para dev)
- `.\environment.ts` (`apiBaseUrl` para prod)

## Endpoints esperados

- `POST /auth/login` -> `{ accessToken, refreshToken? }`
- `GET /health` -> `{ status, time? }`

## Estructura

- `.\src\\app\\core` servicios, guards, interceptors, utils
- `.\src\\app\\shared` componentes reutilizables
- `.\src\\app\\features` funcionalidades con routes lazy (`auth`, `dashboard`)
- `.\src\\app\\layout` shell (header/sidebar/footer)

## Dark/Light Mode

- Servicio: `\src\\app\\core\\services\\theme.service.ts`
- Persistencia: `localStorage["theme.preference"]` (`system` | `light` | `dark`)
- Toggle: header (icono sol/luna)
- PrimeNG theme swap: `assets/primeng/themes/lara-light-blue/theme.css` y `assets/primeng/themes/lara-dark-blue/theme.css`
