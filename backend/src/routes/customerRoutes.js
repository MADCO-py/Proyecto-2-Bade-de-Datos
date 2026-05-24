const express = require("express");
const router = express.Router();
const { Customer } = require("../models");
const { requireAuth } = require("../middleware/auth");

// GET /api/customers — listar clientes
router.get("/", requireAuth(["admin", "gerente", "vendedor"]), async (req, res) => {
  try {
    const customers = await Customer.findAll({ order: [["customer_id", "ASC"]] });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
