const mongoose = require("mongoose");
const Product = require("../models/Product");

const defaultProducts = [
  {
    _id: "65a000000000000000000001",
    name: "Apple iPhone 15 (128 GB) - Blue",
    category: "Electronics",
    brand: "Apple",
    companyName: "Apple Authorised Store",
    price: 65999,
    originalPrice: 79900,
    discount: 17,
    rating: 4.6,
    reviewsCount: 3840,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "📱",
    description: "Super Retina XDR display, Dynamic Island, A16 Bionic chip, 48MP main camera with 2x Telephoto lens and all-day battery life.",
    stock: 25
  },
  {
    _id: "65a000000000000000000002",
    name: "Sony WH-1000XM5 Noise Cancelling Headphones",
    category: "Electronics",
    brand: "Sony",
    companyName: "Sony Electronics Official",
    price: 24990,
    originalPrice: 34990,
    discount: 28,
    rating: 4.8,
    reviewsCount: 1920,
    badge: "Top Deal",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "🎧",
    description: "Industry-leading noise cancelling with two processors and 8 microphones. 30-hour battery life and ultra-comfortable design.",
    stock: 18
  },
  {
    _id: "65a000000000000000000003",
    name: "Apple Watch Series 9 GPS 45mm Starlight",
    category: "Accessories",
    brand: "Apple",
    companyName: "iStore India",
    price: 41900,
    originalPrice: 44900,
    discount: 7,
    rating: 4.7,
    reviewsCount: 890,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "⌚",
    description: "S9 SiP enables a super-bright display and magical double tap gesture control for effortless interaction.",
    stock: 14
  },
  {
    _id: "65a000000000000000000004",
    name: "MacBook Air M2 8GB/256GB SSD - Space Grey",
    category: "Electronics",
    brand: "Apple",
    companyName: "Apple Authorised Store",
    price: 89900,
    originalPrice: 114900,
    discount: 22,
    rating: 4.9,
    reviewsCount: 4200,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "💻",
    description: "Strikingly thin design, 13.6-inch Liquid Retina Display, up to 18 hours battery life.",
    stock: 8
  },
  {
    _id: "65a000000000000000000005",
    name: "Nike Air Max 270 Sport Running Shoes",
    category: "Fashion",
    brand: "Nike",
    companyName: "Nike Sportswear Flagship",
    price: 8495,
    originalPrice: 12995,
    discount: 35,
    rating: 4.5,
    reviewsCount: 1540,
    badge: "Special Price",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "👟",
    description: "Max Air unit delivers unmatched all-day comfort. Woven and synthetic fabric on upper provides lightweight fit.",
    stock: 30
  },
  {
    _id: "65a000000000000000000006",
    name: "Classic Premium Cotton Black T-Shirt",
    category: "Fashion",
    brand: "Levi's",
    companyName: "Levis Apparel Store",
    price: 799,
    originalPrice: 1499,
    discount: 47,
    rating: 4.3,
    reviewsCount: 650,
    badge: "Hot",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "👕",
    description: "100% Breathable Combed Cotton, Slim fit casual t-shirt for daily style and maximum comfort.",
    stock: 50
  },
  {
    _id: "65a000000000000000000007",
    name: "Waterproof Leather Travel Backpack 30L",
    category: "Fashion",
    brand: "Wildcraft",
    companyName: "Wildcraft Gear Official",
    price: 1899,
    originalPrice: 3999,
    discount: 52,
    rating: 4.4,
    reviewsCount: 920,
    badge: "52% OFF",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546938576-6e6a64f317cc?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "🎒",
    description: "Ergonomic padded shoulder straps, dedicated 15.6 inch laptop compartment and anti-theft pocket.",
    stock: 22
  },
  {
    _id: "65a000000000000000000008",
    name: "Modern Minimalist LED Desk Study Lamp",
    category: "Home",
    brand: "Philips",
    companyName: "Philips Lighting Hub",
    price: 1249,
    originalPrice: 2499,
    discount: 50,
    rating: 4.6,
    reviewsCount: 1100,
    badge: "Deal of Day",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "💡",
    description: "Touch control 3 color modes, dimmable brightness, eye-care technology with USB charging port.",
    stock: 40
  }
];

// Helper to seed products into DB if connected & empty
const seedProductsIfEmpty = async () => {
  if (mongoose.connection.readyState !== 1) return;
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log("Seeding initial store products into MongoDB...");
      await Product.insertMany(defaultProducts.map(p => {
        const { _id, ...rest } = p;
        return rest;
      }));
    }
  } catch (err) {
    console.error("Product seeding check failed:", err.message);
  }
};

// Get all products
exports.getProducts = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      await seedProductsIfEmpty();
      const products = await Product.find({ isActive: true }).sort({ createdAt: -1 });

      if (products && products.length > 0) {
        return res.status(200).json({
          success: true,
          count: products.length,
          products: products
        });
      }
    }

    return res.status(200).json({
      success: true,
      count: defaultProducts.length,
      products: defaultProducts,
      fallback: true
    });

  } catch (error) {
    return res.status(200).json({
      success: true,
      count: defaultProducts.length,
      products: defaultProducts,
      fallback: true
    });
  }
};

// Get single product
exports.getProduct = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const product = await Product.findOne({
        _id: req.params.id,
        isActive: true
      });

      if (product) {
        return res.status(200).json({
          success: true,
          product
        });
      }
    }

    const fallbackProduct = defaultProducts.find(p => p._id === req.params.id);
    if (fallbackProduct) {
      return res.status(200).json({
        success: true,
        product: fallbackProduct
      });
    }

    return res.status(404).json({
      success: false,
      message: "Product not found"
    });

  } catch (error) {
    const fallbackProduct = defaultProducts.find(p => p._id === req.params.id);
    if (fallbackProduct) {
      return res.status(200).json({
        success: true,
        product: fallbackProduct
      });
    }
    return res.status(400).json({
      success: false,
      message: "Invalid product ID"
    });
  }
};

// Add product (Admin / Seller)
exports.addProduct = async (req, res) => {
  try {
    const { name, description, price, originalPrice, discount, image, images, icon, category, brand, companyName, badge, stock } = req.body;

    if (!name || price === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: "Name, price and category are required"
      });
    }

    const calculatedOriginalPrice = originalPrice || Math.round(Number(price) * 1.25);
    const calculatedDiscount = discount || Math.round(((calculatedOriginalPrice - Number(price)) / calculatedOriginalPrice) * 100);

    const primaryImage = image || (images && images.length > 0 ? images[0] : "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80");
    const imageList = images && images.length > 0 ? images : [primaryImage];

    const newProdData = {
      name,
      description: description || "Premium quality product with official warranty.",
      price: Number(price),
      originalPrice: Number(calculatedOriginalPrice),
      discount: Number(calculatedDiscount),
      image: primaryImage,
      images: imageList,
      icon: icon || "📦",
      category,
      brand: brand || "ShopEZ Brand",
      companyName: companyName || "ShopEZ Seller Store",
      badge: badge || "New Arrival",
      rating: 4.5,
      reviewsCount: Math.floor(Math.random() * 200) + 10,
      stock: stock !== undefined ? Number(stock) : 15
    };

    if (mongoose.connection.readyState === 1) {
      const product = await Product.create(newProdData);

      return res.status(201).json({
        success: true,
        message: "Product uploaded successfully!",
        product
      });
    } else {
      const newProduct = {
        _id: "temp_" + Date.now(),
        ...newProdData
      };
      defaultProducts.unshift(newProduct);

      return res.status(201).json({
        success: true,
        message: "Product uploaded successfully (Live Memory)",
        product: newProduct
      });
    }

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );

      if (product) {
        return res.status(200).json({
          success: true,
          message: "Product updated successfully",
          product
        });
      }
    }

    return res.status(404).json({
      success: false,
      message: "Product not found"
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        { isActive: false },
        { new: true }
      );

      if (product) {
        return res.status(200).json({
          success: true,
          message: "Product removed successfully"
        });
      }
    }

    // Memory fallback removal
    const idx = defaultProducts.findIndex(p => p._id === req.params.id);
    if (idx !== -1) {
      defaultProducts.splice(idx, 1);
      return res.status(200).json({
        success: true,
        message: "Product removed successfully"
      });
    }

    return res.status(404).json({
      success: false,
      message: "Product not found"
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
