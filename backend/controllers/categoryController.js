const mongoose = require("mongoose");
const Category = require("../models/Category");

const defaultCategories = [
  { _id: "cat1", name: "Electronics", description: "Gadgets and devices" },
  { _id: "cat2", name: "Fashion", description: "Clothing and apparel" },
  { _id: "cat3", name: "Home", description: "Home decor and appliances" },
  { _id: "cat4", name: "Accessories", description: "Watches, bags, and add-ons" }
];

const seedCategoriesIfEmpty = async () => {
  if (mongoose.connection.readyState !== 1) return;
  try {
    const count = await Category.countDocuments();
    if (count === 0) {
      console.log("Seeding default categories into MongoDB...");
      await Category.insertMany(defaultCategories.map(c => {
        const { _id, ...rest } = c;
        return rest;
      }));
    }
  } catch (err) {
    console.error("Category seeding check failed:", err.message);
  }
};

exports.getCategories = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      await seedCategoriesIfEmpty();
      const categories = await Category.find().sort({ name: 1 });
      if (categories && categories.length > 0) {
        return res.status(200).json({
          success: true,
          count: categories.length,
          categories
        });
      }
    }

    return res.status(200).json({
      success: true,
      count: defaultCategories.length,
      categories: defaultCategories,
      fallback: true
    });
  } catch (error) {
    return res.status(200).json({
      success: true,
      count: defaultCategories.length,
      categories: defaultCategories,
      fallback: true
    });
  }
};

exports.addCategory = async (req, res) => {
  try {
    const { name, description, image } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name is required"
      });
    }

    if (mongoose.connection.readyState === 1) {
      const category = await Category.create({
        name,
        description,
        image
      });

      return res.status(201).json({
        success: true,
        message: "Category added",
        category
      });
    } else {
      const newCat = { _id: "temp_cat_" + Date.now(), name, description, image };
      defaultCategories.push(newCat);
      return res.status(201).json({
        success: true,
        message: "Category added (in-memory)",
        category: newCat
      });
    }
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const category = await Category.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );

      if (category) {
        return res.status(200).json({ success: true, category });
      }
    }

    res.status(404).json({ success: false, message: "Category not found" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const category = await Category.findByIdAndDelete(
        req.params.id
      );

      if (category) {
        return res.status(200).json({ success: true, message: "Category deleted" });
      }
    }

    res.status(404).json({ success: false, message: "Category not found" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
