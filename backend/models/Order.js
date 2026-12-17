const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false
  },

  customerDetails: {
    name: String,
    phone: String,
    pincode: String,
    address: String,
    city: String
  },

  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: false
    },
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],

  totalAmount: {
    type: Number,
    required: true
  },

  shippingAddress: {
    type: String,
    required: true
  },

  paymentMethod: {
    type: String,
    enum: ["COD", "ONLINE", "UPI", "CARD", "NETBANKING"],
    default: "UPI"
  },

  paymentStatus: {
    type: String,
    enum: ["PENDING", "PAID", "FAILED"],
    default: "PAID"
  },

  orderStatus: {
    type: String,
    enum: ["PLACED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"],
    default: "PLACED"
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Order", orderSchema);
