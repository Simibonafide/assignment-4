const express = require("express");
const router = express.Router();
const validateProduct = require("../middlewares/validateProduct");
const logger = require("../middlewares/logger.middleware");
const productController = require("../controllers/productController");

router.get("/:id", logger, productController.getProduct);
router.post("/", logger, validateProduct, productController.createProduct);
router.patch("/:id", logger, productController.updateProduct);
router.delete("/:id", logger, productController.deleteProduct);

module.exports = router;
