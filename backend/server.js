const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const os = require("os");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Absolute path to frontend directory
const frontendPath = path.resolve(__dirname, "../frontend");

// Serve static frontend assets (HTML, CSS, JS, images)
app.use(express.static(frontendPath));

// Main Root Homepage Route - serves Flipkart ShopEZ index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

// Health & Status check endpoints for Render / Cloud deployment
app.get("/healthz", (req, res) => res.status(200).send("OK"));
app.get("/health", (req, res) => res.status(200).send("OK"));

app.get("/api-status", (req, res) => {
    res.status(200).json({
        project: "Shop EZ",
        message: "ShopEZ E-Commerce Server is online and operational",
        status: "Success",
        apiKey: "shopez_api_key_2026",
        timestamp: new Date().toISOString()
    });
});

// API routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

// Catch-all route to serve frontend index.html for unknown non-API routes
app.use((req, res) => {
    if (req.path.startsWith("/api/")) {
        return res.status(404).json({
            success: false,
            message: "API route not found"
        });
    }
    res.sendFile(path.join(frontendPath, "index.html"));
});

// Helper function to detect local Wi-Fi / LAN IP address for phone sharing
function getLocalIpAddress() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === "IPv4" && !iface.internal) {
                return iface.address;
            }
        }
    }
    return "localhost";
}

// Port configuration
const PORT = process.env.PORT || 5000;
const localIp = getLocalIpAddress();

// Listen on '0.0.0.0' so ALL network devices (phones, tablets, laptops) can access
app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n=============================================================`);
    console.log(`🚀 ShopEZ Store is LIVE and connected to all devices!`);
    console.log(`💻 Local Computer:   http://localhost:${PORT}`);
    console.log(`📱 Mobile / Wi-Fi:  http://${localIp}:${PORT}`);
    console.log(`🔑 Terminal API Key: shopez_api_key_2026`);
    console.log(`=============================================================\n`);
    // Connect to database in the background without blocking server startup
    connectDB();
});
