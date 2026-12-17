const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProduct,
  addProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const { allowApiKeyOrAuth } = require("../middleware/apiKeyMiddleware");

// Public GET routes
router.get("/", getProducts);
router.get("/:id", getProduct);

// Terminal / API Key / Admin protected mutation routes
router.post("/", allowApiKeyOrAuth, addProduct);
router.put("/:id", allowApiKeyOrAuth, updateProduct);
router.delete("/:id", allowApiKeyOrAuth, deleteProduct);

module.exports = router;
