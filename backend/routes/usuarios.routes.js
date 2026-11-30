import { Router } from "express";
import { listarUsuarios, modificarRol, borrarUsuario } from "../controllers/usuarios.controllers.js";

const router = Router();

router.get("/", listarUsuarios);

router.put("/:id/rol", modificarRol);

router.delete("/:id", borrarUsuario);

export default router;
