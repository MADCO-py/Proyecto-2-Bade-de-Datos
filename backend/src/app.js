const express = require("express");
const cors = require("cors");
const pool = require("./db");

// IMPORTANTE
const reportRoutes = require("./routes/reportRoutes");
const saleService = require("./services/saleService");

const app = express();

app.use(cors());
app.use(express.json());

// TEST
app.get("/", (req, res) => {
  res.send("API funcionando");
});

// ROUTES
app.use("/reports", reportRoutes);

// TRANSACCIÓN
app.post("/sale", async (req, res) => {
  try {
    const result = await saleService.createSale(req.body);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// START
const PORT = process.env.BACKEND_PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});