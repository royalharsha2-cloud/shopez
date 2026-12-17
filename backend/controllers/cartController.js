
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Get customer cart
exports.getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({
      user: req.user._id
    }).populate("items.product");

    if (!cart) {
      cart = await Cart.create({
        user: req.user._id,
        items: []
      });
    }

    res.json(cart);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add product to cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const qty = Number(quantity);

    if (!productId || !Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        message: "Valid product and quantity are required"
      });
    }

    const product = await Product.findOne({
      _id: productId,
      isActive: true
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (qty > product.stock) {
      return res.status(400).json({
        message: "Insufficient stock"
      });
    }

    let cart = await Cart.findOne({
      user: req.user._id
    });

    if (!cart) {
      cart = new Cart({
        user: req.user._id,
        items: []
      });
    }

    const item = cart.items.find(
      item => item.product.toString() === productId
    );

    if (item) {
      if (item.quantity + qty > product.stock) {
        return res.status(400).json({
          message: "Quantity exceeds available stock"
        });
      }

      item.quantity += qty;
    } else {
      cart.items.push({
        product: productId,
        quantity: qty
      });
    }

    await cart.save();
    await cart.populate("items.product");

    res.json({
      message: "Product added to cart",
      cart
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Remove product from cart
exports.removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.user._id
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    cart.items = cart.items.filter(
      item => item.product.toString() !== req.params.productId
    );

    await cart.save();

    res.json({
      message: "Product removed from cart",
      cart
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Clear cart
exports.clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.user._id
    });

    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.json({ message: "Cart cleared" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
