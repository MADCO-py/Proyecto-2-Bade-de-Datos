const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET productos (JOIN)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      JOIN categorias c ON p.categoria_id = c.id
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// POST producto
router.post('/', async (req, res) => {
  const { nombre, precio, stock, categoria_id } = req.body;

  try {
    await pool.query(
      'INSERT INTO productos(nombre, precio, stock, categoria_id) VALUES($1,$2,$3,$4)',
      [nombre, precio, stock, categoria_id]
    );
    res.send("Producto creado");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// DELETE producto
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM productos WHERE id = $1', [req.params.id]);
    res.send("Producto eliminado");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// UPDATE producto
router.put('/:id', async (req, res) => {
  const { nombre, precio, stock } = req.body;

  try {
    await pool.query(
      'UPDATE productos SET nombre=$1, precio=$2, stock=$3 WHERE id=$4',
      [nombre, precio, stock, req.params.id]
    );
    res.send("Producto actualizado");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;