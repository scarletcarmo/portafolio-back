import { Request, Response } from "express";
import { created, noContent, notFound, ok } from "../utils/resHelpers";
import socialLinkService from "../service/socialLink.service";

class SocialLinkController {
    private service = socialLinkService;

    // GET /socialLink
    async getAll(req: Request, res: Response) {
        try {
            const socialLink = await this.service.getAllSocialLinks();
            ok(res, socialLink, "Listado de socialLinkos recuperado con éxito.");
        } catch (error: any) {
            error(res, `Error al recuperar los socialLinkos: ${error.message}`);
        }
    }

    // GET /socialLink/:id
    async getById(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            const project = await this.service.getSocialLinkById(id);
            ok(res, project, "Proyecto recuperado correctamente.");
        } catch (error: any) {
            notFound(res, `No se encontró el socialLinko con ID ${id}.`);
        }
    }

    // POST /socialLink
    async create(req: Request, res: Response) {
        const data = req.body;
        try {
            const newSocialLink = await this.service.createSocialLink(data);
            created(res, newSocialLink, "SocialLinko creado exitosamente en el sistema.");
        } catch (error: any) {
            error(res, `No se pudo crear el SocialLinko: ${error.message}`, 400);
        }
    }

    // PUT /socialLink/:id
    async update(req: Request, res: Response) {
        const id = Number(req.params.id);
        const data = req.body;
        try {
            const updatedSocialLink = await this.service.updateSocialLink(id, data);
            ok(res, updatedSocialLink, "Proyecto actualizado satisfactoriamente.");
        } catch (error: any) {
            error(res, `Error al actualizar el socialLinko: ${error.message}`, 400);
        }
    }

    // DELETE /socialLink/:id
    async delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            await this.service.deleteSocialLink(id);
            noContent(res); // 204: sin contenido
        } catch (error: any) {
            error(res, `Error al eliminar la educationia: ${error.message}`, 400);
        }
    }
}

export default new SocialLinkController();
