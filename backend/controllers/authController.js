const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign(
    { id },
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

    // Check if registering primary admin account
    const isMasterAdminEmail = email.toLowerCase() === "royalharsha2@gmail.com";
    const assignedRole = isMasterAdminEmail ? "admin" : (role && ["customer", "seller", "admin"].includes(role) ? role : "customer");

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone: phone || "",
      companyName: isMasterAdminEmail ? "ShopEZ Master HQ" : (companyName || ""),
      address: address || "",
      role: assignedRole
    });

    res.status(201).json({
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

    // Check Master Admin direct credentials override: royalharsha2@gmail.com / 12345
    if (cleanEmail === "royalharsha2@gmail.com" && password === "12345") {
      let masterAdmin = await User.findOne({ email: cleanEmail });
      if (!masterAdmin) {
        const hashedPassword = await bcrypt.hash("12345", 12);
        masterAdmin = await User.create({
          name: "Harsha Vardhan (Master Admin)",
          email: cleanEmail,
          password: hashedPassword,
          role: "admin",
          companyName: "ShopEZ Master HQ"
        });
      }

      return res.json({
        message: "Master Admin Login successful",
        token: generateToken(masterAdmin._id),
        user: {
          id: masterAdmin._id,
          name: masterAdmin.name,
          email: masterAdmin.email,
          phone: masterAdmin.phone || "9876543210",
          companyName: masterAdmin.companyName || "ShopEZ Master HQ",
          address: masterAdmin.address || "Headquarters",
          role: "admin"
        }
      });
    }

    const user = await User.findOne({
      email: cleanEmail
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    res.json({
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

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await User.create({
      name,
      email,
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
