import { Router } from "express";
import contactController from "../controllers/contact.controller";

const contactRouter = Router();

contactRouter.get("/", contactController.getAll);               
contactRouter.get("/:id", contactController.getById);      
contactRouter.put("/:id", contactController.update);        
contactRouter.delete("/:id", contactController.delete);     


export default contactRouter;
