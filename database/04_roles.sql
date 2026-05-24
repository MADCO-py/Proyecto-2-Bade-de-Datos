-- =========================
-- TABLA DE USUARIOS (AUTH)
-- =========================
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
    user_id       SERIAL PRIMARY KEY,
    username      VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    rol           VARCHAR(50)  NOT NULL
                    CHECK (rol IN ('admin','gerente','vendedor','bodeguero','cliente')),
    customer_id   INTEGER REFERENCES customers(customer_id)
);

-- =========================
-- ROLES DE BASE DE DATOS
-- =========================
DO $$
BEGIN
  CREATE ROLE rol_admin;     EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$
BEGIN
  CREATE ROLE rol_gerente;   EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$
BEGIN
  CREATE ROLE rol_vendedor;  EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$
BEGIN
  CREATE ROLE rol_bodeguero; EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$
BEGIN
  CREATE ROLE rol_cliente;   EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- =========================
-- PERMISOS: rol_admin
-- ALL en todas las tablas
-- =========================
GRANT ALL ON TABLE categories   TO rol_admin;
GRANT ALL ON TABLE suppliers    TO rol_admin;
GRANT ALL ON TABLE products     TO rol_admin;
GRANT ALL ON TABLE customers    TO rol_admin;
GRANT ALL ON TABLE employees    TO rol_admin;
GRANT ALL ON TABLE sales        TO rol_admin;
GRANT ALL ON TABLE sale_details TO rol_admin;
GRANT ALL ON TABLE users        TO rol_admin;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO rol_admin;

-- =========================
-- PERMISOS: rol_gerente
-- SELECT en todas, INSERT/UPDATE en products
-- =========================
GRANT SELECT ON TABLE categories   TO rol_gerente;
GRANT SELECT ON TABLE suppliers    TO rol_gerente;
GRANT SELECT ON TABLE products     TO rol_gerente;
GRANT SELECT ON TABLE customers    TO rol_gerente;
GRANT SELECT ON TABLE employees    TO rol_gerente;
GRANT SELECT ON TABLE sales        TO rol_gerente;
GRANT SELECT ON TABLE sale_details TO rol_gerente;
GRANT SELECT ON TABLE users        TO rol_gerente;
GRANT INSERT, UPDATE ON TABLE products TO rol_gerente;
GRANT USAGE, SELECT ON SEQUENCE products_product_id_seq TO rol_gerente;

-- =========================
-- PERMISOS: rol_vendedor
-- SELECT en products/customers
-- INSERT/UPDATE en sales y sale_details
-- =========================
GRANT SELECT ON TABLE products     TO rol_vendedor;
GRANT SELECT ON TABLE customers    TO rol_vendedor;
GRANT INSERT, UPDATE ON TABLE sales        TO rol_vendedor;
GRANT INSERT, UPDATE ON TABLE sale_details TO rol_vendedor;
GRANT USAGE, SELECT ON SEQUENCE sales_sale_id_seq        TO rol_vendedor;
GRANT USAGE, SELECT ON SEQUENCE sale_details_detail_id_seq TO rol_vendedor;

-- =========================
-- PERMISOS: rol_bodeguero
-- SELECT en products
-- UPDATE solo columna stock de products
-- =========================
GRANT SELECT ON TABLE products TO rol_bodeguero;
GRANT UPDATE (stock) ON TABLE products TO rol_bodeguero;

-- =========================
-- PERMISOS: rol_cliente
-- SELECT en products
-- INSERT en sales (sus propias ventas)
-- =========================
GRANT SELECT ON TABLE products TO rol_cliente;
GRANT INSERT ON TABLE sales    TO rol_cliente;
GRANT USAGE, SELECT ON SEQUENCE sales_sale_id_seq TO rol_cliente;

-- =========================
-- USUARIO PRINCIPAL DE LA APP
-- proy3 con rol_admin para que el backend pueda todo
-- =========================
DO $$
BEGIN
  CREATE USER proy3 WITH PASSWORD 'secret';
  EXCEPTION WHEN duplicate_object THEN
    ALTER USER proy3 WITH PASSWORD 'secret';
END $$;
GRANT rol_admin TO proy3;

-- =========================
-- ASIGNAR ROLES A USUARIOS DB
-- (usuarios creados en 02_seed.sql)
-- =========================
GRANT rol_admin     TO usr_admin;
GRANT rol_gerente   TO usr_gerente;
GRANT rol_vendedor  TO usr_vendedor;
GRANT rol_bodeguero TO usr_bodeguero;
GRANT rol_cliente   TO usr_cliente;

-- =========================
-- USUARIOS DE APLICACIÓN (tabla users)
-- Contraseña "password123" hasheada con pgcrypto bcrypt
-- =========================
INSERT INTO users (username, password_hash, rol) VALUES
  ('admin',     crypt('password123', gen_salt('bf', 10)), 'admin'),
  ('gerente',   crypt('password123', gen_salt('bf', 10)), 'gerente'),
  ('vendedor',  crypt('password123', gen_salt('bf', 10)), 'vendedor'),
  ('bodeguero', crypt('password123', gen_salt('bf', 10)), 'bodeguero'),
  ('cliente',   crypt('password123', gen_salt('bf', 10)), 'cliente')
ON CONFLICT (username) DO NOTHING;
