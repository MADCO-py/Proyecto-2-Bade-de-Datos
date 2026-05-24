const express = require("express");
const router = express.Router();
const { Product, Category, Supplier } = require("../models");
const { requireAuth } = require("../middleware/auth");

// GET /api/products — listar con categoría y proveedor
router.get("/", requireAuth(["admin", "gerente", "vendedor", "bodeguero", "cliente"]), async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [
        { model: Category, as: "category", attributes: ["name"] },
        { model: Supplier, as: "supplier", attributes: ["name"] },
      ],
      order: [["product_id", "ASC"]],
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/products — crear producto
router.post("/", requireAuth(["admin", "gerente"]), async (req, res) => {
  try {
    const { name, description, price, stock, category_id, supplier_id } = req.body;
    const product = await Product.create({ name, description, price, stock, category_id, supplier_id });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/products/:id — actualizar producto
router.put("/:id", requireAuth(["admin", "gerente"]), async (req, res) => {
  try {
    const { name, description, price, stock, category_id, supplier_id } = req.body;
    const [updated] = await Product.update(
      { name, description, price, stock, category_id, supplier_id },
      { where: { product_id: req.params.id } }
    );
    if (!updated) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ message: "Producto actualizado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
