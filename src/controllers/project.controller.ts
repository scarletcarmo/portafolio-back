import { Request, Response } from "express";
import projectService from "../service/project.service";
import { created, noContent, notFound, ok } from "../utils/resHelpers";

class ProjectController {
    private service = projectService;

    // GET /projects
    async getAll(req: Request, res: Response) {
        try {
            const projects = await this.service.getAllProjects();
            ok(res, projects, "Listado de proyectos recuperado con éxito.");
        } catch (error: any) {
            error(res, `Error al recuperar los proyectos: ${error.message}`);
        }
    }

    // GET /projects/:id
    async getById(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            const project = await this.service.getProjectById(id);
            ok(res, project, "Proyecto recuperado correctamente.");
        } catch (error: any) {
            notFound(res, `No se encontró el proyecto con ID ${id}.`);
        }
    }

    // POST /projects
    async create(req: Request, res: Response) {
        const data = req.body;
        try {
            const newProject = await this.service.createProject(data);
            created(res, newProject, "Proyecto creado exitosamente en el sistema.");
        } catch (error: any) {
            error(res, `No se pudo crear el proyecto: ${error.message}`, 400);
        }
    }

    // PUT /projects/:id
    async update(req: Request, res: Response) {
        const id = Number(req.params.id);
        const data = req.body;
        try {
            const updatedProject = await this.service.updateProject(id, data);
            ok(res, updatedProject, "Proyecto actualizado satisfactoriamente.");
        } catch (error: any) {
            error(res, `Error al actualizar el proyecto: ${error.message}`, 400);
        }
    }

    // DELETE /projects/:id
    async delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            await this.service.deleteProject(id);
            noContent(res); // 204: sin contenido
        } catch (error: any) {
            error(res, `Error al eliminar el proyecto: ${error.message}`, 400);
        }
    }
}

export default new ProjectController();
