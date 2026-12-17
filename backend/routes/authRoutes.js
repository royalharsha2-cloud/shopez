
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  setupAdmin,
  getProfile
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.post("/setup-admin", setupAdmin);
router.get("/profile", protect, getProfile);

module.exports = router;
