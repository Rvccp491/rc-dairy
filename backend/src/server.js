const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const pool = require("./db");
const authenticateToken = require("./middleware/auth");

const app = express();

const JWT_SECRET =
    process.env.JWT_SECRET || "rc-dairy-secret-key";

app.use(cors());
app.use(express.json());


// ======================================================
// HEALTH CHECK
// ======================================================

app.get("/", (req, res) => {
    res.json({
        message: "RC Dairy Farm Backend is running"
    });
});


// ======================================================
// ADMIN LOGIN
// ======================================================

app.post("/api/admin/login", async (req, res) => {

    try {

        const { username, password } = req.body;


        // Validate request
        if (!username || !password) {

            return res.status(400).json({
                error: "Username and password are required"
            });

        }


        // Find admin by username
        const result = await pool.query(
            "SELECT id, username, password FROM admins WHERE username = $1",
            [username]
        );


        // Admin not found
        if (result.rows.length === 0) {

            return res.status(401).json({
                error: "Invalid username or password"
            });

        }


        const admin = result.rows[0];


        // Compare password with bcrypt hash
        const passwordMatch = await bcrypt.compare(
            password,
            admin.password
        );


        // Wrong password
        if (!passwordMatch) {

            return res.status(401).json({
                error: "Invalid username or password"
            });

        }


        // Create JWT token
        const token = jwt.sign(
            {
                id: admin.id,
                username: admin.username,
                role: "admin"
            },
            JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );


        // Login successful
        res.json({

            message: "Login successful",

            token: token,

            admin: {
                id: admin.id,
                username: admin.username,
                role: "admin"
            }

        });

    } catch (error) {

        console.error("Admin login error:", error);

        res.status(500).json({
            error: "Server error during admin login"
        });

    }

});


// ======================================================
// PRODUCTS
// ======================================================

app.get("/api/products", async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM products ORDER BY id DESC"
        );

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch products"
        });

    }

});


// ======================================================
// CUSTOMERS
// ======================================================

app.get("/api/customers", async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT id, name, email FROM customers ORDER BY id DESC"
        );

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch customers"
        });

    }

});


// ======================================================
// ORDERS
// ======================================================

app.get("/api/orders", async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM orders ORDER BY id DESC"
        );

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch orders"
        });

    }

});


// ======================================================
// DASHBOARD
// ======================================================

app.get("/api/dashboard", async (req, res) => {

    try {

        const products = await pool.query(
            "SELECT COUNT(*) FROM products"
        );

        const customers = await pool.query(
            "SELECT COUNT(*) FROM customers"
        );

        const orders = await pool.query(
            "SELECT COUNT(*) FROM orders"
        );

        const sales = await pool.query(
            "SELECT COALESCE(SUM(total_amount), 0) AS total FROM orders"
        );


        res.json({

            totalProducts:
                Number(products.rows[0].count),

            totalCustomers:
                Number(customers.rows[0].count),

            totalOrders:
                Number(orders.rows[0].count),

            totalSales:
                Number(sales.rows[0].total)

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch dashboard data"
        });

    }

});


// ======================================================
// PROTECTED ADMIN TEST API
// ======================================================

app.get(
    "/api/admin/profile",
    authenticateToken,
    async (req, res) => {

        res.json({
            message: "Admin authentication successful",
            user: req.user
        });

    }
);


// ======================================================
// START SERVER
// ======================================================

const PORT = 5000;

app.listen(PORT, () => {

    console.log(
        `Backend server running on port ${PORT}`
    );

});
