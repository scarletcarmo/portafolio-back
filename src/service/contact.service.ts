import contactRepository from "../repository/contact.repository";

class ContactService {
    private repository = contactRepository;

    // Obtener todos los contactos
    async getAllContacts() {
        return await this.repository.findAll();
    }

    // Obtener un contacto por ID
    async getContactById(id: number) {
        const contact = await this.repository.findById(id);
        if (!contact) throw new Error("Contact not found");
        return contact;
    }

    // Crear un nuevo contacto
    async createContact(data: {
        name: string;
        email: string;
        message: string;
        phone?: string;
    }) {
        return await this.repository.create(data);
    }

    // Actualizar un contacto
    async updateContact(
        id: number,
        data: {
            name: string;
            email: string;
            message: string;
            phone?: string;
        }
    ) {
        return await this.repository.update(id, data);
    }

    // Eliminar un contacto
    async deleteContact(id: number) {
        return await this.repository.delete(id);
    }
}

export default new ContactService();
