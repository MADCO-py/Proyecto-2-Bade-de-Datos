const express = require("express");
const router = express.Router();
const controller = require("../controllers/reportController");
const { requireAuth } = require("../middleware/auth");

const canViewReports = requireAuth(["admin", "gerente"]);

router.get("/sales",          canViewReports, controller.getSales);
router.get("/products",       canViewReports, controller.getProducts);
router.get("/top-products",   canViewReports, controller.getTopProducts);
router.get("/expensive-sales",canViewReports, controller.getExpensiveSales);
router.get("/cte",            canViewReports, controller.getCTE);
router.get("/view",           canViewReports, controller.getView);

module.exports = router;
