-- =========================
-- STORED PROCEDURES Y FUNCIONES
-- Proyecto 3
-- =========================

-- -------------------------------------------------------
-- 1. sp_registrar_venta
--    Registra una venta completa con validación de stock.
--    Usa transacción explícita: COMMIT si ok, ROLLBACK si error.
-- -------------------------------------------------------
CREATE OR REPLACE PROCEDURE sp_registrar_venta(
    p_cliente_id  INT,
    p_empleado_id INT,
    p_productos   JSON,
    INOUT p_venta_id INT  DEFAULT NULL,
    INOUT p_error    TEXT DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_item       JSON;
    v_product_id INT;
    v_quantity   INT;
    v_price      NUMERIC(10,2);
    v_stock      INT;
    v_total      NUMERIC(10,2) := 0;
BEGIN
    p_error    := NULL;
    p_venta_id := NULL;

    -- Validar stock y calcular total antes de insertar
    FOR v_item IN SELECT * FROM json_array_elements(p_productos)
    LOOP
        v_product_id := (v_item->>'product_id')::INT;
        v_quantity   := (v_item->>'quantity')::INT;

        SELECT stock, price
          INTO v_stock, v_price
          FROM products
         WHERE product_id = v_product_id;

        IF NOT FOUND THEN
            p_error := 'Producto no encontrado: product_id=' || v_product_id;
            ROLLBACK;
            RETURN;
        END IF;

        IF v_stock < v_quantity THEN
            p_error := 'Stock insuficiente para product_id=' || v_product_id
                    || '. Disponible: ' || v_stock
                    || ', solicitado: ' || v_quantity;
            ROLLBACK;
            RETURN;
        END IF;

        v_total := v_total + (v_price * v_quantity);
    END LOOP;

    -- Insertar cabecera de venta
    INSERT INTO sales (customer_id, employee_id, total)
    VALUES (p_cliente_id, p_empleado_id, v_total)
    RETURNING sale_id INTO p_venta_id;

    -- Insertar detalles y descontar stock
    FOR v_item IN SELECT * FROM json_array_elements(p_productos)
    LOOP
        v_product_id := (v_item->>'product_id')::INT;
        v_quantity   := (v_item->>'quantity')::INT;

        SELECT price INTO v_price
          FROM products
         WHERE product_id = v_product_id;

        INSERT INTO sale_details (sale_id, product_id, quantity, price)
        VALUES (p_venta_id, v_product_id, v_quantity, v_price);

        UPDATE products
           SET stock = stock - v_quantity
         WHERE product_id = v_product_id;
    END LOOP;

    COMMIT;

EXCEPTION WHEN OTHERS THEN
    p_error    := SQLERRM;
    p_venta_id := NULL;
    ROLLBACK;
END;
$$;


-- -------------------------------------------------------
-- 2. sp_actualizar_stock
--    Ajusta el stock de un producto (positivo = entrada,
--    negativo = salida). Valida que no quede negativo.
-- -------------------------------------------------------
CREATE OR REPLACE PROCEDURE sp_actualizar_stock(
    p_producto_id INT,
    p_cantidad    INT,
    INOUT p_success BOOL DEFAULT NULL,
    INOUT p_error   TEXT DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_stock_actual INT;
BEGIN
    p_success := FALSE;
    p_error   := NULL;

    SELECT stock
      INTO v_stock_actual
      FROM products
     WHERE product_id = p_producto_id
     FOR UPDATE;

    IF NOT FOUND THEN
        p_error := 'Producto no encontrado: product_id=' || p_producto_id;
        RETURN;
    END IF;

    IF v_stock_actual + p_cantidad < 0 THEN
        p_error := 'Stock no puede quedar negativo. '
                || 'Stock actual: ' || v_stock_actual
                || ', ajuste: ' || p_cantidad;
        RETURN;
    END IF;

    UPDATE products
       SET stock = stock + p_cantidad
     WHERE product_id = p_producto_id;

    p_success := TRUE;
    COMMIT;

EXCEPTION WHEN OTHERS THEN
    p_error   := SQLERRM;
    p_success := FALSE;
    ROLLBACK;
END;
$$;


-- -------------------------------------------------------
-- 3. sp_reporte_ventas
--    Retorna ventas en un rango de fechas con totales.
-- -------------------------------------------------------
CREATE OR REPLACE FUNCTION sp_reporte_ventas(
    p_fecha_inicio DATE,
    p_fecha_fin    DATE
)
RETURNS TABLE(
    sale_id   INT,
    customer  VARCHAR,
    employee  VARCHAR,
    sale_date TIMESTAMP,
    total     NUMERIC
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT
        s.sale_id,
        c.name::VARCHAR  AS customer,
        e.name::VARCHAR  AS employee,
        s.sale_date,
        s.total
    FROM sales s
    JOIN customers c ON s.customer_id = c.customer_id
    JOIN employees e ON s.employee_id = e.employee_id
    WHERE s.sale_date::DATE BETWEEN p_fecha_inicio AND p_fecha_fin
    ORDER BY s.sale_date DESC;
END;
$$;


-- -------------------------------------------------------
-- 4. sp_historial_cliente
--    Retorna todas las compras de un cliente con detalle.
-- -------------------------------------------------------
CREATE OR REPLACE FUNCTION sp_historial_cliente(
    p_cliente_id INT
)
RETURNS TABLE(
    sale_id      INT,
    sale_date    TIMESTAMP,
    total        NUMERIC,
    product_name VARCHAR,
    quantity     INT,
    unit_price   NUMERIC,
    subtotal     NUMERIC
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT
        s.sale_id,
        s.sale_date,
        s.total,
        p.name::VARCHAR AS product_name,
        sd.quantity,
        sd.price        AS unit_price,
        (sd.quantity * sd.price)::NUMERIC AS subtotal
    FROM sales s
    JOIN sale_details sd ON s.sale_id = sd.sale_id
    JOIN products      p  ON sd.product_id = p.product_id
    WHERE s.customer_id = p_cliente_id
    ORDER BY s.sale_date DESC, s.sale_id, p.name;
END;
$$;


-- -------------------------------------------------------
-- 5. sp_productos_mas_vendidos
--    Retorna ranking de productos por cantidad vendida.
-- -------------------------------------------------------
CREATE OR REPLACE FUNCTION sp_productos_mas_vendidos(
    p_limite INT
)
RETURNS TABLE(
    rank         BIGINT,
    product_id   INT,
    product_name VARCHAR,
    category     VARCHAR,
    total_sold   BIGINT,
    total_revenue NUMERIC
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT
        ROW_NUMBER() OVER (ORDER BY SUM(sd.quantity) DESC) AS rank,
        p.product_id,
        p.name::VARCHAR        AS product_name,
        c.name::VARCHAR        AS category,
        SUM(sd.quantity)       AS total_sold,
        SUM(sd.quantity * sd.price)::NUMERIC AS total_revenue
    FROM sale_details sd
    JOIN products    p ON sd.product_id  = p.product_id
    JOIN categories  c ON p.category_id  = c.category_id
    GROUP BY p.product_id, p.name, c.name
    ORDER BY total_sold DESC
    LIMIT p_limite;
END;
$$;
