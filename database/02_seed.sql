-- =========================
-- CATEGORIES
-- =========================
INSERT INTO categories (name, description) VALUES
('Bebidas', 'Bebidas frías y calientes'),
('Snacks', 'Aperitivos'),
('Lácteos', 'Productos derivados de leche'),
('Panadería', 'Pan y repostería'),
('Carnes', 'Productos cárnicos');

-- =========================
-- SUPPLIERS
-- =========================
INSERT INTO suppliers (name, contact_name, phone, email) VALUES
('Distribuidora Central', 'Juan Pérez', '555-1111', 'central@mail.com'),
('Alimentos SA', 'María López', '555-2222', 'alimentos@mail.com'),
('Lácteos del Valle', 'Carlos Ruiz', '555-3333', 'lacteos@mail.com'),
('Pan Express', 'Ana Gómez', '555-4444', 'pan@mail.com'),
('Carnes Premium', 'Luis Díaz', '555-5555', 'carnes@mail.com');

-- =========================
-- PRODUCTS (25+)
-- =========================
INSERT INTO products (name, description, price, stock, category_id, supplier_id) VALUES
('Coca Cola', 'Bebida gaseosa', 1.50, 100, 1, 1),
('Pepsi', 'Bebida gaseosa', 1.40, 90, 1, 1),
('Jugo de naranja', 'Natural', 2.00, 50, 1, 2),
('Agua', 'Botella 500ml', 1.00, 200, 1, 1),
('Galletas', 'Chocolate', 1.20, 80, 2, 2),
('Papitas', 'Saladas', 1.30, 70, 2, 2),
('Queso', 'Queso fresco', 3.50, 40, 3, 3),
('Leche', 'Entera', 1.80, 60, 3, 3),
('Pan francés', 'Pan fresco', 0.50, 150, 4, 4),
('Pastel', 'Chocolate', 5.00, 20, 4, 4),
('Pollo', 'Carne blanca', 6.00, 30, 5, 5),
('Res', 'Carne roja', 8.00, 25, 5, 5),
('Yogurt', 'Fresa', 1.10, 90, 3, 3),
('Mantequilla', '250g', 2.50, 45, 3, 3),
('Refresco limón', 'Gaseosa', 1.20, 85, 1, 1),
('Chocolate', 'Barra', 1.50, 70, 2, 2),
('Pan integral', 'Saludable', 0.80, 60, 4, 4),
('Donas', 'Azucaradas', 1.00, 50, 4, 4),
('Jamón', 'Embutido', 2.80, 55, 5, 5),
('Salchicha', 'Paquete', 3.00, 65, 5, 5),
('Cereal', 'Desayuno', 4.00, 35, 2, 2),
('Té frío', 'Botella', 1.60, 75, 1, 1),
('Café', 'Molido', 3.20, 40, 1, 2),
('Helado', 'Vainilla', 2.50, 30, 3, 3),
('Gaseosa naranja', 'Refresco', 1.40, 90, 1, 1);

-- =========================
-- CUSTOMERS
-- =========================
INSERT INTO customers (name, email, phone) VALUES
('Carlos Méndez', 'carlos@mail.com', '555-0001'),
('Ana Torres', 'ana@mail.com', '555-0002'),
('Luis Herrera', 'luis@mail.com', '555-0003'),
('María Pérez', 'maria@mail.com', '555-0004'),
('José Ramírez', 'jose@mail.com', '555-0005');

-- =========================
-- EMPLOYEES
-- =========================
INSERT INTO employees (name, position) VALUES
('Pedro Gómez', 'Cajero'),
('Laura Díaz', 'Supervisor'),
('Miguel López', 'Cajero');

-- =========================
-- SALES
-- =========================
INSERT INTO sales (customer_id, employee_id, total) VALUES
(1,1,10.50),
(2,2,15.00),
(3,1,8.75),
(4,3,20.00),
(5,2,5.50);

-- =========================
-- SALE DETAILS
-- =========================
INSERT INTO sale_details (sale_id, product_id, quantity, price) VALUES
(1,1,2,1.50),
(1,5,3,1.20),
(2,7,2,3.50),
(2,10,1,5.00),
(3,3,2,2.00),
(4,12,2,8.00),
(4,9,4,0.50),
(5,4,5,1.00);

-- =========================
-- USUARIOS DE BASE DE DATOS
-- (los roles se asignan en 04_roles.sql)
-- =========================
DO $$
BEGIN
  CREATE USER usr_admin     WITH PASSWORD 'admin123';
  EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$
BEGIN
  CREATE USER usr_gerente   WITH PASSWORD 'gerente123';
  EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$
BEGIN
  CREATE USER usr_vendedor  WITH PASSWORD 'vendedor123';
  EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$
BEGIN
  CREATE USER usr_bodeguero WITH PASSWORD 'bodeguero123';
  EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$
BEGIN
  CREATE USER usr_cliente   WITH PASSWORD 'cliente123';
  EXCEPTION WHEN duplicate_object THEN NULL;
END $$;