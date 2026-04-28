-- =========================
-- ÍNDICES (REQUERIDOS)
-- =========================

-- Índice para búsquedas por nombre de producto
CREATE INDEX idx_products_name ON products(name);

-- Índice para consultas por fecha de venta
CREATE INDEX idx_sales_date ON sales(sale_date);

-- =========================
-- VIEW (REQUERIDA)
-- =========================

CREATE VIEW sales_summary AS
SELECT 
    s.sale_id,
    c.name AS customer,
    e.name AS employee,
    s.sale_date,
    s.total
FROM sales s
JOIN customers c ON s.customer_id = c.customer_id
JOIN employees e ON s.employee_id = e.employee_id;