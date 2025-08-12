import { Router } from "express";
import { pool } from "./conexion_db.js";

const router = Router();

// GET all users
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM usuarios");
    res.json({ status: "success", data: rows });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// GET user by id
router.get("/:id_usuario", async (req, res) => {
  try {
    const { id_usuario } = req.params;
    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE id_usuario = ?",
      [id_usuario]
    );

    if (rows.length === 0) {
      return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
    }

    res.json({ status: "success", data: rows[0] });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// CREATE user
router.post("/", async (req, res) => {
  try {
    const { nombre_completo, identificacion, correo, contrasena, telefono } = req.body;

    if (!nombre_completo || !identificacion || !correo || !contrasena) {
      return res.status(400).json({ status: "error", message: "Faltan campos obligatorios" });
    }

    const sql = `
      INSERT INTO usuarios (nombre_completo, identificacion, correo, contrasena, telefono)
      VALUES (?, ?, ?, ?, ?)
    `;
    await pool.query(sql, [nombre_completo, identificacion, correo, contrasena, telefono || null]);

    res.status(201).json({ status: "success", message: "Usuario creado exitosamente" });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// UPDATE user
router.put("/:id_usuario", async (req, res) => {
  try {
    const { id_usuario } = req.params;
    const { nombre_completo, identificacion, correo, contrasena, telefono } = req.body;

    const sql = `
      UPDATE usuarios
      SET nombre_completo = ?, identificacion = ?, correo = ?, contrasena = ?, telefono = ?
      WHERE id_usuario = ?
    `;

    const [result] = await pool.query(sql, [
      nombre_completo,
      identificacion,
      correo,
      contrasena,
      telefono,
      id_usuario
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
    }

    res.json({ status: "success", message: "Usuario actualizado correctamente" });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// DELETE user
router.delete("/:id_usuario", async (req, res) => {
  try {
    const { id_usuario } = req.params;
    const [result] = await pool.query("DELETE FROM usuarios WHERE id_usuario = ?", [id_usuario]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ status: "error", message: "Usuario no encontrado" });
    }

    res.json({ status: "success", message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { correo, contrasena } = req.body;

    if (!correo || !contrasena) {
      return res.status(400).json({ status: "error", message: "Correo y contraseña son obligatorios" });
    }

    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE correo = ? AND contrasena = ?",
      [correo, contrasena]
    );

    if (rows.length === 0) {
      return res.status(401).json({ status: "error", message: "Credenciales incorrectas" });
    }

    res.json({ status: "success", message: "Inicio de sesión exitoso", usuario: rows[0] });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

export default router;
