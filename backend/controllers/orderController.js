const Order = require("../models/Order");
const Product = require("../models/Product");

// Place order (authenticated user)
exports.createOrder = async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress, paymentMethod, customerDetails } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items are required"
      });
    }

    if (!shippingAddress || !shippingAddress.trim()) {
      return res.status(400).json({
        success: false,
        message: "Shipping address is required"
      });
    }

    const orderId = "ORD" + Math.floor(100000 + Math.random() * 900000);

    const order = await Order.create({
      user: req.user ? req.user._id : null,
      customerDetails: customerDetails || {
        name: req.user ? req.user.name : "Customer",
        phone: req.user ? req.user.phone : ""
      },
      items: items.map(item => ({
        product: item._id && item._id.length === 24 ? item._id : null,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image || item.icon || ""
      })),
      totalAmount: totalAmount || items.reduce((sum, i) => sum + (i.price * i.quantity), 0),
      shippingAddress,
      paymentMethod: paymentMethod || "UPI",
      paymentStatus: "PAID",
      orderStatus: "PLACED"
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      orderId: orderId,
      order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Customer order history
exports.getMyOrders = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Cancel customer order
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (["DELIVERED", "CANCELLED"].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: `Order cannot be cancelled because it is already ${order.orderStatus}`
      });
    }

    order.orderStatus = "CANCELLED";
    await order.save();

    res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const allowedStatuses = [
      "PLACED",
      "PROCESSING",
      "SHIPPED",
      "DELIVERED",
      "CANCELLED"
    ];

    const { orderStatus } = req.body;

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        message: "Invalid order status"
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json({
      message: "Order status updated",
      order
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
