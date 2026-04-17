import {
  registerCandidatoService,
  loginService
} from "../services/auth.services.js";

import { generarToken } from "../utils/jwt.js";

export const registerCandidato = async (req, res) => {
  try {
    const user = await registerCandidatoService(req.body);

    const token = generarToken(user);

    res.json({
      msg: "Usuario registrado",
      token
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const registerEmpresa = async (req, res) => {
  try {
    const user = await registerEmpresaService(req.body);
    const token = generarToken(user);

    res.json({
      msg: "Empresa registrada",
      token
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const user = await loginService(req.body);

    const token = generarToken(user);

    res.json({ token });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
