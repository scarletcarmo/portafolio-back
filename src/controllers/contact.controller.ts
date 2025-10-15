import { Request, Response } from "express";
import { created, noContent, notFound, ok } from "../utils/resHelpers";
import contactService from "../service/contact.service";

class ContactController {
    private service = contactService;

    // GET /educationes
    async getAll(req: Request, res: Response) {
        try {
            const educationes = await this.service.getAllContacts();
            ok(res, educationes, "Listado de contactos recuperado con éxito.");
        } catch (error: any) {
            error(res, `Error al recuperar los contactos: ${error.message}`);
        }
    }

    // GET /educationes/:id
    async getById(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            const project = await this.service.getContactById(id);
            ok(res, project, "Proyecto recuperado correctamente.");
        } catch (error: any) {
            notFound(res, `No se encontró el contacto con ID ${id}.`);
        }
    }

    // POST /educationes
    async create(req: Request, res: Response) {
        const data = req.body;
        try {
            const newContact = await this.service.createContact(data);
            created(res, newContact, "Contacto creado exitosamente en el sistema.");
        } catch (error: any) {
            error(res, `No se pudo crear el Contacto: ${error.message}`, 400);
        }
    }

    // PUT /educationes/:id
    async update(req: Request, res: Response) {
        const id = Number(req.params.id);
        const data = req.body;
        try {
            const updatedContact = await this.service.updateContact(id, data);
            ok(res, updatedContact, "Proyecto actualizado satisfactoriamente.");
        } catch (error: any) {
            error(res, `Error al actualizar el contacto: ${error.message}`, 400);
        }
    }

    // DELETE /educationes/:id
    async delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            await this.service.deleteContact(id);
            noContent(res); // 204: sin contenido
        } catch (error: any) {
            error(res, `Error al eliminar la educationia: ${error.message}`, 400);
        }
    }
}

export default new ContactController();
