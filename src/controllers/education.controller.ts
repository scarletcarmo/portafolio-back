import { Request, Response } from "express";
import { created, noContent, notFound, ok } from "../utils/resHelpers";
import educationService from "../service/education.service";

class EducationController {
    private service = educationService;

    // GET /educationes
    async getAll(req: Request, res: Response) {
        try {
            const educationes = await this.service.getAllEducations();
            ok(res, educationes, "Listado de proyectos recuperado con éxito.");
        } catch (error: any) {
            error(res, `Error al recuperar los proyectos: ${error.message}`);
        }
    }

    // GET /educationes/:id
    async getById(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            const project = await this.service.getEducationById(id);
            ok(res, project, "Proyecto recuperado correctamente.");
        } catch (error: any) {
            notFound(res, `No se encontró el proyecto con ID ${id}.`);
        }
    }

    // POST /educationes
    async create(req: Request, res: Response) {
        const data = req.body;
        try {
            const newEducation = await this.service.createEducation(data);
            created(res, newEducation, "Proyecto creado exitosamente en el sistema.");
        } catch (error: any) {
            error(res, `No se pudo crear el proyecto: ${error.message}`, 400);
        }
    }

    // PUT /educationes/:id
    async update(req: Request, res: Response) {
        const id = Number(req.params.id);
        const data = req.body;
        try {
            const updatedEducation = await this.service.updateEducation(id, data);
            ok(res, updatedEducation, "Proyecto actualizado satisfactoriamente.");
        } catch (error: any) {
            error(res, `Error al actualizar el proyecto: ${error.message}`, 400);
        }
    }

    // DELETE /educationes/:id
    async delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            await this.service.deleteEducation(id);
            noContent(res); // 204: sin contenido
        } catch (error: any) {
            error(res, `Error al eliminar la educationia: ${error.message}`, 400);
        }
    }
}

export default new EducationController();
