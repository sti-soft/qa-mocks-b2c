# QA Mocks — Azure AD B2C ROPC

Mock del endpoint ROPC (Resource Owner Password Credentials) de Azure AD B2C
usado por la PoC de migracion B2C → Auth0 (Custom Database con Import Mode).

## Endpoint

`POST /poc-auth-migration/B2C_1_ROPC/oauth2/v2.0/token`

- Request `Content-Type: application/x-www-form-urlencoded`
- Response `Content-Type: application/json`

Body params:

| campo        | uso                                      |
|--------------|------------------------------------------|
| `grant_type` | esperado `password` (no se valida)       |
| `client_id`  | cualquier valor (no se valida)           |
| `scope`      | cualquier valor (no se valida)           |
| `username`   | email del usuario                        |
| `password`   | password del usuario                     |

## Usuarios de prueba

| username           | password     | rol      | HTTP |
|--------------------|--------------|----------|------|
| `test1@yape.com`   | `Test1Pass!` | ADMIN    | 200  |
| `test2@yape.com`   | `Test2Pass!` | OPERATOR | 200  |
| `test3@yape.com`   | `Test3Pass!` | VIEWER   | 200  |
| cualquier otro     | —            | —        | 400 `invalid_grant` |

## Healthcheck

`GET /health` → `{ "status": "ok" }`

## Correr local

```bash
npm install
npm run dev
# escucha en http://localhost:3000
```

Probar:

```bash
curl -X POST http://localhost:3000/poc-auth-migration/B2C_1_ROPC/oauth2/v2.0/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=password&client_id=any&scope=openid&username=test1@yape.com&password=Test1Pass!"
```

## Despliegue en CapRover

El repo incluye `captain-definition` y `Dockerfile`. Desde la raiz del proyecto:

```bash
caprover deploy
```

CapRover construye la imagen Node 22-alpine, expone el contenedor en el puerto
`3000` y enruta el dominio configurado en CapRover hacia ese puerto.

## Notas

- Los `id_token` son JWT pre-generados con firma falsa. El script de Auth0 solo
  decodifica los claims; no verifica firma.
- El endpoint no requiere header `Authorization` (B2C ROPC tampoco).
