const express = require("express");
const router = express.Router();
const controller = require("../controllers/reportController");

router.get("/sales", controller.getSales);
router.get("/products", controller.getProducts);
router.get("/top-products", controller.getTopProducts);
router.get("/expensive-sales", controller.getExpensiveSales);
router.get("/cte", controller.getCTE);
router.get("/view", controller.getView);

module.exports = router;
