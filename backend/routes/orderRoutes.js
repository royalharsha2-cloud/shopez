const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  cancelOrder,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

// Public/Open order placement for authenticated or guest session
router.post("/", createOrder);

// Admin orders endpoint
router.get("/admin/all", getAllOrders);
router.put("/admin/:id/status", updateOrderStatus);

// Customer protected routes
router.use(protect);
router.get("/my-orders", getMyOrders);
router.put("/:id/cancel", cancelOrder);

module.exports = router;
