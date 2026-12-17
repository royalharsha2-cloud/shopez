const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required"],
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        price: {
            type: Number,
            required: [true, "Product price is required"],
            min: 0
        },

        originalPrice: {
            type: Number,
            default: 0
        },

        discount: {
            type: Number,
            default: 0
        },

        category: {
            type: String,
            required: true,
            trim: true
        },

        brand: {
            type: String,
            default: "ShopEZ"
        },

        sellerId: {
            type: String,
            default: "seller_default"
        },

        companyName: {
            type: String,
            default: "ShopEZ Official Store"
        },

        image: {
            type: String,
            default: ""
        },

        images: {
            type: [String],
            default: []
        },

        icon: {
            type: String,
            default: ""
        },

        rating: {
            type: Number,
            default: 4.5
        },

        reviewsCount: {
            type: Number,
            default: 128
        },

        badge: {
            type: String,
            default: ""
        },

        stock: {
            type: Number,
            default: 10,
            min: 0
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Product", productSchema);
