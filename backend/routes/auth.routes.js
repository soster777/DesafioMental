import { Router } from "express";
import { registrar, login, obtenerSesion, logout } from "../controllers/auth.controllers.js";

const router = Router();

router.post("/registro", registrar);

router.post("/login", login);

router.get("/yo", obtenerSesion);

router.post("/logout", logout);

export default router;
