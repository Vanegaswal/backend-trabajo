import { pool } from "../config/db.js";

export const crearVacante = async (req, res) => {
  try {
    const { titulo, descripcion } = req.body;

    const id_empresa = req.user.id;

    const result = await pool.query(
      `INSERT INTO vacantes(id_empresa,titulo,descripcion)
       VALUES($1,$2,$3) RETURNING *`,
      [id_empresa, titulo, descripcion]
    );

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const listarVacantes = async (req, res) => {
  const result = await pool.query("SELECT * FROM vacantes");
  res.json(result.rows);
};
