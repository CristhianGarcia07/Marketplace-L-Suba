import express from "express";
import { pool } from "../config/db.js";

const router = express.Router();

// Crear producto
router.post("/", async (req, res) => {
  const { name, price, user_email } = req.body;

  try {
    await pool.query(
      "INSERT INTO products (name, price, user_email) VALUES ($1, $2, $3)",
      [name, price, user_email]
    );

    res.json({ message: "Producto creado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error" });
  }
});

// Listar productos
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM products");
  res.json(result.rows);
});

export default router;