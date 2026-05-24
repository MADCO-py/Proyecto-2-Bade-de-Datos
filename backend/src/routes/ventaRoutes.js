const express = require("express");
const router = express.Router();
const pool = require("../db");
const { requireAuth } = require("../middleware/auth");

// POST /api/ventas — llama sp_registrar_venta
router.post("/", requireAuth(["admin", "vendedor"]), async (req, res) => {
  const { cliente_id, empleado_id, productos } = req.body;

  if (!cliente_id || !empleado_id || !Array.isArray(productos) || productos.length === 0) {
    return res.status(400).json({ error: "Se requieren cliente_id, empleado_id y productos[]" });
  }

  try {
    const result = await pool.query(
      "CALL sp_registrar_venta($1, $2, $3::json, NULL, NULL)",
      [cliente_id, empleado_id, JSON.stringify(productos)]
    );
    const { p_venta_id, p_error } = result.rows[0];

    if (p_error) {
      return res.status(400).json({ error: p_error });
    }
    res.status(201).json({ message: "Venta registrada", venta_id: p_venta_id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/productos/:id/stock — llama sp_actualizar_stock
router.put("/productos/:id/stock", requireAuth(["admin", "bodeguero"]), async (req, res) => {
  const product_id = parseInt(req.params.id);
  const { cantidad } = req.body;

  if (cantidad === undefined || isNaN(parseInt(cantidad))) {
    return res.status(400).json({ error: "Se requiere campo 'cantidad' (entero)" });
  }

  try {
    const result = await pool.query(
      "CALL sp_actualizar_stock($1, $2, NULL, NULL)",
      [product_id, parseInt(cantidad)]
    );
    const { p_success, p_error } = result.rows[0];

    if (!p_success) {
      return res.status(400).json({ error: p_error });
    }
    res.json({ message: "Stock actualizado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/reportes/ventas?desde=YYYY-MM-DD&hasta=YYYY-MM-DD — sp_reporte_ventas
router.get("/reportes/ventas", requireAuth(["admin", "gerente"]), async (req, res) => {
  const { desde, hasta } = req.query;

  if (!desde || !hasta) {
    return res.status(400).json({ error: "Se requieren parámetros 'desde' y 'hasta' (YYYY-MM-DD)" });
  }

  try {
    const result = await pool.query(
      "SELECT * FROM sp_reporte_ventas($1::date, $2::date)",
      [desde, hasta]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/clientes/:id/historial — sp_historial_cliente
router.get("/clientes/:id/historial", requireAuth(["admin", "gerente", "vendedor"]), async (req, res) => {
  const cliente_id = parseInt(req.params.id);

  try {
    const result = await pool.query(
      "SELECT * FROM sp_historial_cliente($1)",
      [cliente_id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/reportes/top-productos?limite=10 — sp_productos_mas_vendidos
router.get("/reportes/top-productos", requireAuth(["admin", "gerente"]), async (req, res) => {
  const limite = parseInt(req.query.limite) || 10;

  try {
    const result = await pool.query(
      "SELECT * FROM sp_productos_mas_vendidos($1)",
      [limite]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
