const express = require("express");
const router = express.Router();
const validateUser = require("../middlewares/validateUser");
const logger = require("../middlewares/logger.middleware");
const userController = require("../controllers/userController");

router.get("/", logger, userController.getUser);
router.post("/:id", validateUser, logger, userController.createUser);
router.patch("/:id", logger, userController.updateUser);
router.delete("/:id", logger, userController.deleteUser);

module.exports = router;
