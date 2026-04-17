import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const auth = req.headers["authorization"];

  if (!auth) {
    return res.status(401).json({ msg: "No autorizado" });
  }

  const token = auth.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();

  } catch {
    res.status(401).json({ msg: "Token inválido" });
  }
};
