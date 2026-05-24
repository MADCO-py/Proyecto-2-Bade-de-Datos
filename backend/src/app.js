const express = require("express");
const cors = require("cors");
const session = require("express-session");
require("dotenv").config();

const pool         = require("./db");
const reportRoutes = require("./routes/reportRoutes");
const authRoutes   = require("./routes/authRoutes");
const productRoutes= require("./routes/productRoutes");
const customerRoutes = require("./routes/customerRoutes");
const ventaRoutes  = require("./routes/ventaRoutes");
const saleService  = require("./services/saleService");

const app = express();

// CORS con credenciales para que las cookies de sesión funcionen
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET || "cambia_este_secreto",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,  // cambiar a true si se usa HTTPS
    maxAge: 8 * 60 * 60 * 1000, // 8 horas
  },
}));

// Health check (sin auth)
app.get("/", (req, res) => res.send("API funcionando"));

// Auth (sin protección — son los endpoints de login/logout)
app.use("/api", authRoutes);

// Rutas protegidas con Sequelize
app.use("/api/products",  productRoutes);
app.use("/api/customers", customerRoutes);

// Rutas de ventas y reportes vía stored procedures
app.use("/api", ventaRoutes);

// Reportes SQL puro (del Proyecto 2, ahora protegidos)
app.use("/reports", reportRoutes);

// Transacción legada (Proyecto 2) — protegida
const { requireAuth } = require("./middleware/auth");
app.post("/sale", requireAuth(["admin", "vendedor"]), async (req, res) => {
  try {
    const result = await saleService.createSale(req.body);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.BACKEND_PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
