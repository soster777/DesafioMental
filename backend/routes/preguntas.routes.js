import { Router } from "express";
import {
    listarCategorias,
    listarPreguntas,
    registrarPregunta,
    modificarPregunta,
    borrarPregunta,
} from "../controllers/preguntas.controllers.js";

const router = Router();

router.get("/categorias", listarCategorias);

router.get("/", listarPreguntas);

router.post("/", registrarPregunta);

router.put("/:id", modificarPregunta);

router.delete("/:id", borrarPregunta);

export default router;
