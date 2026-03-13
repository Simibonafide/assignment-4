const express = require("express");
const router = express.Router();
const validateProduct = require("../middlewares/validateProduct");
const logger = require("../middlewares/logger.middleware");
const productController = require("../controllers/productController");

router.get("/", logger, productController.getProduct);
router.post("/:id", validateProduct, logger, productController.createProduct);
router.patch("/:id", logger, productController.updateProduct);
router.delete("/:id", logger, productController.deleteProduct);

module.exports = router;
