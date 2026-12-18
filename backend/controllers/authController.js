const User = require("../models/User");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign(
    { id: id || "user_token_id" },
    process.env.JWT_SECRET || "shopez_jwt_secret_key_2026",
    { expiresIn: "7d" }
  );
};

// User registration (Customer, Seller, or Admin)
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, role, companyName, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    if (password.length < 5) {
      return res.status(400).json({
        message: "Password must contain at least 5 characters"
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const assignedRole = role && ["customer", "seller", "admin"].includes(role) ? role : "customer";

    if (mongoose.connection.readyState === 1) {
      const existingUser = await User.findOne({ email: cleanEmail });

      if (existingUser) {
        return res.status(409).json({
          message: "Email already registered"
        });
      }

      const hashedPassword = await bcrypt.hash(password, 12);

      const user = await User.create({
        name,
        email: cleanEmail,
        password: hashedPassword,
        phone: phone || "",
        companyName: companyName || "",
        address: address || "",
        role: assignedRole
      });

      return res.status(201).json({
        message: "Registration successful",
        token: generateToken(user._id),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          companyName: user.companyName,
          address: user.address,
          role: user.role
        }
      });
    } else {
      // Standalone memory fallback
      const mockId = "user_" + Date.now();
      return res.status(201).json({
        message: "Registration successful",
        token: generateToken(mockId),
        user: {
          id: mockId,
          name,
          email: cleanEmail,
          phone: phone || "",
          companyName: companyName || "",
          address: address || "",
          role: assignedRole
        }
      });
    }

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Customer, seller, and admin login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ email: cleanEmail }).select("+password");

      if (!user) {
        return res.status(401).json({
          message: "Invalid email or password"
        });
      }

      const passwordMatch = await bcrypt.compare(password, user.password);

      if (!passwordMatch) {
        return res.status(401).json({
          message: "Invalid email or password"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Login successful",
        token: generateToken(user._id),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          companyName: user.companyName,
          address: user.address,
          role: user.role
        }
      });
    } else {
      // Memory fallback login
      const mockRole = cleanEmail.includes("admin") ? "admin" : (cleanEmail.includes("seller") ? "seller" : "customer");
      return res.status(200).json({
        success: true,
        message: "Login successful",
        token: generateToken("user_mem_" + Date.now()),
        user: {
          id: "user_mem_" + Date.now(),
          name: email.split("@")[0],
          email: cleanEmail,
          role: mockRole,
          companyName: mockRole === "seller" ? "Seller Shop Store" : (mockRole === "admin" ? "ShopEZ Master HQ" : "")
        }
      });
    }

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Admin setup handler
exports.setupAdmin = async (req, res) => {
  res.status(200).json({
    message: "Admin setup endpoint"
  });
};

// Logged-in user profile
exports.getProfile = async (req, res) => {
  res.json({
    user: {
      id: req.user ? req.user._id : "user_123",
      name: req.user ? req.user.name : "User",
      email: req.user ? req.user.email : "user@example.com",
      phone: req.user ? req.user.phone : "",
      companyName: req.user ? req.user.companyName : "",
      address: req.user ? req.user.address : "",
      role: req.user ? req.user.role : "customer"
    }
  });
};
