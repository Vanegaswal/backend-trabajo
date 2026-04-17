import express from "express";
import {
  crearVacante,
  listarVacantes
} from "../controllers/vacante.controller.js";

import { verificarToken } from "../middlewares/middleware.auth.js";

const router = express.Router();

router.post("/", verificarToken, crearVacante);
router.get("/", listarVacantes);

export default router;
