import express from "express";
import {
  registerCandidato,
  registerEmpresa,
  login
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register-candidato", registerCandidato);
router.post("/register-empresa", registerEmpresa);
router.post("/login", login);

export default router;
