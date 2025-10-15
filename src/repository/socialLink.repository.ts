import { prismaClient } from "../prisma";

class ContactRepository {
    async findAll() {
        return await prismaClient.socialLink.findMany();
    }

    async findById(id: number) {
        return await prismaClient.socialLink.findUnique({ where: { id } });
    }

    async create(data: {
        platforms: string;
        url: string;
        icon: string;
    }) {
        return await prismaClient.socialLink.create({ data });
    }

    async update(
        id: number,
        data: {
            platforms: string;
            url: string;
            icon: string;
        }
    ) {
        return await prismaClient.socialLink.update({
            where: { id },
            data,
        });
    }

    async delete(id: number) {
        return await prismaClient.socialLink.delete({ where: { id } });
    }
}

export default new ContactRepository();
