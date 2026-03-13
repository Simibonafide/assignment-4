const express = require("express");
const router = express.Router();
const validateUser = require("../middlewares/validateUser");
const logger = require("../middlewares/logger.middleware");
const userController = require("../controllers/userController");

router.get("/:id", logger, userController.getUser);
router.post(
  "/",
  validateUser,
  logger,
  userController.createUser,
);
router.patch("/:id", logger, userController.updateUser);
router.delete("/:id", logger, userController.deleteUser);

module.exports = router;