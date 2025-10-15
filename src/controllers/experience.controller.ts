import { Request, Response } from "express";
import { created, noContent, notFound, ok } from "../utils/resHelpers";
import experienceService from "../service/experience.service";

class ExperienceController {
    private service = experienceService;

    // GET /experiences
    async getAll(req: Request, res: Response) {
        try {
            const experiences = await this.service.getAllExperiences();
            ok(res, experiences, "Listado de proyectos recuperado con éxito.");
        } catch (error: any) {
            error(res, `Error al recuperar los proyectos: ${error.message}`);
        }
    }

    // GET /experiences/:id
    async getById(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            const project = await this.service.getExperienceById(id);
            ok(res, project, "Proyecto recuperado correctamente.");
        } catch (error: any) {
            notFound(res, `No se encontró el proyecto con ID ${id}.`);
        }
    }

    // POST /experiences
    async create(req: Request, res: Response) {
        const data = req.body;
        try {
            const newExperience = await this.service.createExperience(data);
            created(res, newExperience, "Proyecto creado exitosamente en el sistema.");
        } catch (error: any) {
            error(res, `No se pudo crear el proyecto: ${error.message}`, 400);
        }
    }

    // PUT /experiences/:id
    async update(req: Request, res: Response) {
        const id = Number(req.params.id);
        const data = req.body;
        try {
            const updatedExperience = await this.service.updateExperience(id, data);
            ok(res, updatedExperience, "Proyecto actualizado satisfactoriamente.");
        } catch (error: any) {
            error(res, `Error al actualizar el proyecto: ${error.message}`, 400);
        }
    }

    // DELETE /experiences/:id
    async delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            await this.service.deleteExperience(id);
            noContent(res); // 204: sin contenido
        } catch (error: any) {
            error(res, `Error al eliminar la experiencia: ${error.message}`, 400);
        }
    }
}

export default new ExperienceController();
