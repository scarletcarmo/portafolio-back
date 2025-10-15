import { Router } from "express";
import skillController from "../controllers/skill.controller";

const skillRouter = Router();

skillRouter.get("/", skillController.getAll);
skillRouter.get("/:id", skillController.getById);
skillRouter.post("/", skillController.create);
skillRouter.put("/:id", skillController.update);
skillRouter.delete("/:id", skillController.delete);

export default skillRouter;
