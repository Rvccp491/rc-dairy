const express = require("express");
const cors = require("cors");

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "RC Dairy Farm Backend is running"
    });
});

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
            totalProducts: Number(products.rows[0].count),
            totalCustomers: Number(customers.rows[0].count),
            totalOrders: Number(orders.rows[0].count),
            totalSales: Number(sales.rows[0].total)
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch dashboard data"
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});