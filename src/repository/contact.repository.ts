import { prismaClient } from "../prisma";

class ContactRepository {
    async findAll() {
        return await prismaClient.contact.findMany();
    }

    async findById(id: number) {
        return await prismaClient.contact.findUnique({ where: { id } });
    }

    async create(data: {
        name: string;
        email: string;
        message: string;
        phone?: string;
    }) {
        return await prismaClient.contact.create({ data });
    }

    async update(
        id: number,
        data: {
            name: string;
            email: string;
            message: string;
            phone?: string;
        }
    ) {
        return await prismaClient.contact.update({
            where: { id },
            data,
        });
    }

    async delete(id: number) {
        return await prismaClient.contact.delete({ where: { id } });
    }
}

export default new ContactRepository();
