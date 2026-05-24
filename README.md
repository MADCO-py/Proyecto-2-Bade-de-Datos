# VENTAS-LOS3TIEMPOS — Proyecto 3

Aplicación web de gestión de ventas con PostgreSQL, Express.js y React (Vite).

**Proyecto 3** extiende el Proyecto 2 añadiendo: roles granulares de BD, ORM con Sequelize, autenticación por sesión, y stored procedures.

---

## Requisitos

- Docker
- Docker Compose

---

## Levantar el proyecto

```bash
git clone <repositorio>
cd Proyecto-2-Bade-de-Datos

# Copiar variables de entorno
cp .env.example .env

# Construir e iniciar todos los servicios
docker compose up --build
```

Los servicios quedarán en:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **PostgreSQL**: localhost:5433

Para detener:
```bash
docker compose down
```

Para borrar datos (reset completo):
```bash
docker compose down -v
```

---

## Usuarios de prueba

Todos usan la contraseña: **`password123`**

| Usuario     | Contraseña    | Rol       | Acceso                                              |
|-------------|---------------|-----------|-----------------------------------------------------|
| `admin`     | `password123` | admin     | Todo — reportes, productos, ventas, stock           |
| `gerente`   | `password123` | gerente   | Todos los reportes, crear/editar productos          |
| `vendedor`  | `password123` | vendedor  | Registrar ventas, ver productos y clientes          |
| `bodeguero` | `password123` | bodeguero | Ver productos, ajustar stock                        |
| `cliente`   | `password123` | cliente   | Solo ver productos                                  |

---

## Roles de Base de Datos

| Rol DB          | Permisos                                                    |
|-----------------|-------------------------------------------------------------|
| `rol_admin`     | ALL en todas las tablas                                     |
| `rol_gerente`   | SELECT en todo; INSERT/UPDATE en `products`                 |
| `rol_vendedor`  | SELECT en `products`/`customers`; INSERT/UPDATE en `sales`/`sale_details` |
| `rol_bodeguero` | SELECT en `products`; UPDATE solo columna `stock`           |
| `rol_cliente`   | SELECT en `products`; INSERT en `sales`                     |

El usuario de conexión de la app es `proy3` (con `rol_admin`).

---

## Endpoints de la API

### Autenticación
| Método | Ruta        | Descripción           |
|--------|-------------|-----------------------|
| POST   | /api/login  | Iniciar sesión        |
| POST   | /api/logout | Cerrar sesión         |
| GET    | /api/me     | Datos de sesión activa|

### Productos (Sequelize)
| Método | Ruta               | Roles                   |
|--------|--------------------|-------------------------|
| GET    | /api/products      | Todos los roles         |
| POST   | /api/products      | admin, gerente          |
| PUT    | /api/products/:id  | admin, gerente          |

### Clientes (Sequelize)
| Método | Ruta            | Roles                        |
|--------|-----------------|------------------------------|
| GET    | /api/customers  | admin, gerente, vendedor     |

### Ventas y Stock (Stored Procedures)
| Método | Ruta                          | Roles               | Procedure             |
|--------|-------------------------------|---------------------|-----------------------|
| POST   | /api/ventas                   | admin, vendedor     | sp_registrar_venta    |
| PUT    | /api/productos/:id/stock      | admin, bodeguero    | sp_actualizar_stock   |
| GET    | /api/reportes/ventas          | admin, gerente      | sp_reporte_ventas     |
| GET    | /api/clientes/:id/historial   | admin, gerente, vendedor | sp_historial_cliente |
| GET    | /api/reportes/top-productos   | admin, gerente      | sp_productos_mas_vendidos |

---

## Stored Procedures

| Nombre                     | Tipo      | Descripción                                                         |
|----------------------------|-----------|---------------------------------------------------------------------|
| `sp_registrar_venta`       | PROCEDURE | Registra venta completa con validación de stock. ROLLBACK si stock insuficiente. |
| `sp_actualizar_stock`      | PROCEDURE | Ajusta stock (+/-) de un producto. Rechaza si queda negativo.       |
| `sp_reporte_ventas`        | FUNCTION  | Retorna ventas en un rango de fechas con cliente y empleado.        |
| `sp_historial_cliente`     | FUNCTION  | Retorna todas las compras de un cliente con detalle por producto.   |
| `sp_productos_mas_vendidos`| FUNCTION  | Ranking de productos por cantidad vendida, con ingresos totales.    |

---

## Archivos SQL

| Archivo              | Contenido                                               |
|----------------------|---------------------------------------------------------|
| `01_schema.sql`      | Definición de tablas + tabla `users`                    |
| `02_seed.sql`        | Datos de prueba + usuarios DB (`usr_admin`, etc.)       |
| `03_extra.sql`       | Índices y vista `sales_summary`                         |
| `04_roles.sql`       | Roles, permisos GRANT/REVOKE, usuario `proy3`, usuarios de aplicación |
| `05_procedures.sql`  | Los 5 stored procedures                                 |

---

## Estructura del proyecto

```
.
├── database/
│   ├── 01_schema.sql
│   ├── 02_seed.sql
│   ├── 03_extra.sql
│   ├── 04_roles.sql
│   └── 05_procedures.sql
├── backend/
│   └── src/
│       ├── app.js
│       ├── db.js
│       ├── middleware/auth.js
│       ├── models/           ← Sequelize (Category, Product, Sale, User, …)
│       ├── routes/           ← authRoutes, productRoutes, customerRoutes, ventaRoutes, reportRoutes
│       ├── controllers/
│       ├── services/
│       └── repositories/
├── frontend/
│   └── src/main.jsx          ← React con login + vistas por rol
├── docker-compose.yml
├── .env.example
└── roles.md
```
