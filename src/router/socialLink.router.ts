import { Router } from "express";
import socialLinkController from "../controllers/socialLink.controller";

const socialLinkRouter = Router();

socialLinkRouter.get("/", socialLinkController.getAll);             
socialLinkRouter.get("/:id", socialLinkController.getById);      
socialLinkRouter.post("/", socialLinkController.create);        
socialLinkRouter.put("/:id", socialLinkController.update);      
socialLinkRouter.delete("/:id", socialLinkController.delete);    

export default socialLinkRouter;
