const express = require("express");
const router = express.Router();
const productController = require("../controllers/products");

// INSERT PRODUCT
router.get("/products", productController.index);
// router.post("/product", productController.createProduct);

module.exports = router;