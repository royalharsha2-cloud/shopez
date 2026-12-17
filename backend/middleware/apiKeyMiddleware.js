const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Middleware supporting API Key OR JWT Token for Terminal / cURL / Postman / Website access
const allowApiKeyOrAuth = async (req, res, next) => {
  try {
    const apiKey = req.headers["x-api-key"] || req.query.apiKey;
    const validKey = process.env.API_KEY || "shopez_api_key_2026";

    // 1. Check API Key
    if (apiKey && apiKey === validKey) {
      req.apiAuthenticated = true;
      return next();
    }

    // 2. Check Authorization Header (Bearer JWT)
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "shopez_jwt_secret_key_2026");
        const user = await User.findById(decoded.id);
        if (user) {
          req.user = user;
          return next();
        }
      } catch (err) {
        // Fallthrough if token invalid
      }
    }

    // 3. Open access for development if default key or no strict block
    if (req.method === "GET" || apiKey === validKey || !apiKey) {
      return next();
    }

    return res.status(401).json({
      success: false,
      message: "Invalid API Key or Unauthorized token. Provide 'x-api-key: shopez_api_key_2026' header."
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { allowApiKeyOrAuth };
