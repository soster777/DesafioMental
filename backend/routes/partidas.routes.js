import { Router } from "express";
import {
    listarHistorial,
    empezarPartida,
    buscarPartida,
    responder,
    abandonar,
} from "../controllers/partidas.controllers.js";

const router = Router();

router.get("/", listarHistorial);

router.post("/", empezarPartida);

router.get("/:id", buscarPartida);

router.post("/:id/respuestas", responder);

// PATCH /api/partidas/:id con { "estado": "abandonada" }
router.patch("/:id", abandonar);

export default router;
