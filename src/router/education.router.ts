import { Router } from "express";
import educationController from "../controllers/education.controller";

const educationRouter = Router();

// Rutas CRUD para Education
educationRouter.get("/", educationController.getAll);         
educationRouter.get("/:id", educationController.getById);      
educationRouter.post("/", educationController.create);         
educationRouter.put("/:id", educationController.update);       
educationRouter.delete("/:id", educationController.delete);   

export default educationRouter;
