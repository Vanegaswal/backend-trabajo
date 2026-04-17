import { pool } from "../config/db.js";
import bcrypt from "bcrypt";

export const registerCandidatoService = async (data) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const { email, password, nombre, apellido } = data;

    const existe = await client.query(
      "SELECT * FROM usuarios WHERE email=$1",
      [email]
    );

    if (existe.rows.length > 0) {
      throw new Error("Email ya registrado");
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await client.query(
      `INSERT INTO usuarios(email,password_hash,tipo_usuario)
       VALUES($1,$2,'candidato') RETURNING *`,
      [email, hash]
    );

    await client.query(
      `INSERT INTO candidatos(id_usuario,nombre,apellido)
       VALUES($1,$2,$3)`,
      [user.rows[0].id, nombre, apellido]
    );

    await client.query("COMMIT");

    return user.rows[0];

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};


export const loginService = async ({ email, password }) => {
  const result = await pool.query(
    "SELECT * FROM usuarios WHERE email=$1",
    [email]
  );

  if (result.rows.length === 0) {
    throw new Error("Usuario no existe");
  }

  const user = result.rows[0];

  const valid = await bcrypt.compare(password, user.password_hash);

  if (!valid) {
    throw new Error("Contraseña incorrecta");
  }

  return user;
};
