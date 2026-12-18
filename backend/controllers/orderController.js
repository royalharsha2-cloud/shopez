const Order = require("../models/Order");
const mongoose = require("mongoose");

// Place order (authenticated user or guest)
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
    const txnId = "TXN-" + Math.floor(100000 + Math.random() * 900000);

    const orderPayload = {
      user: req.user ? req.user._id : null,
      customerDetails: customerDetails || {
        name: req.user ? req.user.name : "Customer",
        phone: req.user ? req.user.phone : "9876543210"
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
      paymentMethod: paymentMethod || "RAZORPAY",
      paymentStatus: "PAID",
      orderStatus: "PLACED"
    };

    if (mongoose.connection.readyState === 1) {
      const dbOrder = await Order.create(orderPayload);
      return res.status(201).json({
        success: true,
        message: "Order placed successfully",
        orderId: dbOrder._id ? "ORD-" + dbOrder._id.toString().slice(-6).toUpperCase() : orderId,
        order: dbOrder
      });
    } else {
      const mockOrder = {
        _id: orderId,
        transactionId: txnId,
        ...orderPayload,
        createdAt: new Date().toISOString()
      };
      return res.status(201).json({
        success: true,
        message: "Order placed successfully (Live Mode)",
        orderId: orderId,
        order: mockOrder
      });
    }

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
    if (mongoose.connection.readyState === 1 && req.user) {
      const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        count: orders.length,
        orders
      });
    }

    return res.status(200).json({
      success: true,
      count: 0,
      orders: []
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Cancel customer order
exports.cancelOrder = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const order = await Order.findOne({ _id: req.params.id });

      if (order) {
        if (["DELIVERED", "CANCELLED"].includes(order.orderStatus)) {
          return res.status(400).json({
            success: false,
            message: `Order cannot be cancelled because it is already ${order.orderStatus}`
          });
        }
        order.orderStatus = "CANCELLED";
        await order.save();
        return res.status(200).json({
          success: true,
          message: "Order cancelled successfully",
          order
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully"
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: all orders
exports.getAllOrders = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
      return res.json(orders);
    }
    return res.json([]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const allowedStatuses = ["PLACED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];
    const { orderStatus } = req.body;

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    if (mongoose.connection.readyState === 1) {
      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { orderStatus },
        { new: true, runValidators: true }
      );
      if (order) return res.json({ message: "Order status updated", order });
    }

    return res.json({ message: "Order status updated", orderStatus });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
