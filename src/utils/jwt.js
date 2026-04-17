import jwt from "jsonwebtoken";

export const generarToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      tipo: user.tipo_usuario
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};
