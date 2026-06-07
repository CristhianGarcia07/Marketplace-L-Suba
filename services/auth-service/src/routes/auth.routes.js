import express from "express";
import jwt from "jsonwebtoken";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { pool } from "../config/db.js";
import bcrypt from "bcrypt";

const router = express.Router();

const SECRET = "secreto123";

// memoria temporal
//const users = []; Se usó cuando no teniamos DB para guardar archivos temporalmente

// 🔹 REGISTER
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  try {
    const userExists = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userExists.rows.length > 0) {
      return res.status(400).json({ message: "Usuario ya existe" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    await pool.query(
      "INSERT INTO users (email, password) VALUES ($1, $2)",
      [email, hashedPassword]
    );

    res.json({ message: "Usuario registrado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error en el servidor" });
  }
});

// 🔹 LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    // ✅ PRIMERO VALIDAS SI EXISTE
    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const user = result.rows[0];

    // ✅ LUEGO COMPARAS PASSWORD
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });

    res.json({ token });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error en el servidor" });
  }
});

// 🔥 PROFILE (protegida)
router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Acceso permitido",
    user: req.user
  });
});

export default router;