const User = require("../models/User");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign(
    { id: id || "master_admin_id" },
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
    const isMasterAdminEmail = cleanEmail === "royalharsha2@gmail.com";
    const assignedRole = isMasterAdminEmail ? "admin" : (role && ["customer", "seller", "admin"].includes(role) ? role : "customer");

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
        companyName: isMasterAdminEmail ? "ShopEZ Master HQ" : (companyName || ""),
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
      // Memory fallback response
      const mockId = "user_" + Date.now();
      return res.status(201).json({
        message: "Registration successful (Live Mode)",
        token: generateToken(mockId),
        user: {
          id: mockId,
          name,
          email: cleanEmail,
          phone: phone || "",
          companyName: isMasterAdminEmail ? "ShopEZ Master HQ" : (companyName || ""),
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

// Customer, seller, and Master Admin login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    // Guaranteed Master Admin Direct Login Override: royalharsha2@gmail.com / 12345
    if (cleanEmail === "royalharsha2@gmail.com" && password === "12345") {
      let masterAdminId = "master_admin_8924";

      if (mongoose.connection.readyState === 1) {
        try {
          let dbAdmin = await User.findOne({ email: cleanEmail });
          if (!dbAdmin) {
            const hashedPassword = await bcrypt.hash("12345", 12);
            dbAdmin = await User.create({
              name: "Harsha Vardhan (Master Admin)",
              email: cleanEmail,
              password: hashedPassword,
              role: "admin",
              companyName: "ShopEZ Master HQ",
              phone: "9876543210"
            });
          }
          if (dbAdmin) masterAdminId = dbAdmin._id;
        } catch (dbErr) {
          console.warn("DB Master Admin sync note:", dbErr.message);
        }
      }

      return res.status(200).json({
        success: true,
        message: "Master Admin Login successful",
        token: generateToken(masterAdminId),
        user: {
          id: masterAdminId,
          name: "Harsha Vardhan (Master Admin)",
          email: "royalharsha2@gmail.com",
          phone: "9876543210",
          companyName: "ShopEZ Master HQ",
          address: "Headquarters",
          role: "admin"
        }
      });
    }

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
      const mockRole = (cleanEmail === "royalharsha2@gmail.com") ? "admin" : (cleanEmail.includes("seller") ? "seller" : "customer");
      return res.status(200).json({
        success: true,
        message: "Login successful (Live Mode)",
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

// Initial admin setup
exports.setupAdmin = async (req, res) => {
  try {
    if (!process.env.ADMIN_SETUP_KEY ||
        req.body.setupKey !== process.env.ADMIN_SETUP_KEY) {
      return res.status(403).json({
        message: "Invalid setup key"
      });
    }

    const { name, email, password } = req.body;

    if (!name || !email || !password || password.length < 5) {
      return res.status(400).json({
        message: "Name, email and password (minimum 5 characters) are required"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: "admin"
    });

    res.status(201).json({
      message: "Admin account created",
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Logged-in user profile
exports.getProfile = async (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      companyName: req.user.companyName,
      address: req.user.address,
      role: req.user.role
    }
  });
};
