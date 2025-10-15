import { Router } from "express";
import projectController from "../controllers/project.controller";

const projectRouter = Router();

projectRouter.get("/", projectController.getAll);
projectRouter.get("/:id", projectController.getById);
projectRouter.post("/", projectController.create);
projectRouter.put("/:id", projectController.update);
projectRouter.delete("/:id", projectController.delete);

export default projectRouter;
