# Roles y Permisos — Proyecto 3

## Roles de Base de Datos

| Rol            | Descripción                                               |
|----------------|-----------------------------------------------------------|
| `rol_admin`    | ALL en todas las tablas                                   |
| `rol_gerente`  | SELECT en todas las tablas, INSERT/UPDATE en `products`   |
| `rol_vendedor` | SELECT en `products`/`customers`; INSERT/UPDATE en `sales`/`sale_details` |
| `rol_bodeguero`| SELECT en `products`; UPDATE solo columna `stock`         |
| `rol_cliente`  | SELECT en `products`; INSERT en `sales` propias           |

## Usuarios de Base de Datos

| Usuario        | Contraseña      | Rol asignado    |
|----------------|-----------------|-----------------|
| `proy3`        | `secret`        | `rol_admin`     |
| `usr_admin`    | `admin123`      | `rol_admin`     |
| `usr_gerente`  | `gerente123`    | `rol_gerente`   |
| `usr_vendedor` | `vendedor123`   | `rol_vendedor`  |
| `usr_bodeguero`| `bodeguero123`  | `rol_bodeguero` |
| `usr_cliente`  | `cliente123`    | `rol_cliente`   |

## Usuarios de Aplicación (tabla `users`)

| Username    | Contraseña    | Rol       |
|-------------|---------------|-----------|
| `admin`     | `password123` | admin     |
| `gerente`   | `password123` | gerente   |
| `vendedor`  | `password123` | vendedor  |
| `bodeguero` | `password123` | bodeguero |
| `cliente`   | `password123` | cliente   |

## Permisos Detallados

### rol_admin
- `ALL` en: `categories`, `suppliers`, `products`, `customers`, `employees`, `sales`, `sale_details`, `users`
- `USAGE, SELECT` en todas las secuencias

### rol_gerente
- `SELECT` en todas las tablas
- `INSERT, UPDATE` en `products`

### rol_vendedor
- `SELECT` en `products`, `customers`
- `INSERT, UPDATE` en `sales`, `sale_details`

### rol_bodeguero
- `SELECT` en `products`
- `UPDATE (stock)` en `products` — columna específica únicamente

### rol_cliente
- `SELECT` en `products`
- `INSERT` en `sales`

## Archivos SQL

| Archivo             | Contenido                                              |
|---------------------|--------------------------------------------------------|
| `01_schema.sql`     | Definición de tablas                                   |
| `02_seed.sql`       | Datos de prueba + creación de usuarios DB              |
| `03_extra.sql`      | Índices y vista `sales_summary`                        |
| `04_roles.sql`      | Tabla `users`, roles, permisos GRANT/REVOKE, usuarios  |
| `05_procedures.sql` | Stored procedures y funciones almacenadas              |
