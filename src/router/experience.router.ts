import { Router } from "express";
import experienceController from "../controllers/experience.controller";

const experienceRouter = Router();

// Rutas CRUD para experience
experienceRouter.get("/", experienceController.getAll);         // Listar todas las experiencias
experienceRouter.get("/:id", experienceController.getById);     // Obtener experiencia por ID
experienceRouter.post("/", experienceController.create);        // Crear nueva experiencia
experienceRouter.put("/:id", experienceController.update);      // Actualizar experiencia existente
experienceRouter.delete("/:id", experienceController.delete);   // Eliminar experiencia

export default experienceRouter;
