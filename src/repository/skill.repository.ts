import { prismaClient } from "../prisma";

class SkillRepositoy {
    async findAll() {
        return await prismaClient.skill.findMany();
    }

    async findById(id: number) {
        return await prismaClient.skill.findUnique({ where: { id } });
    }

    async create(data: {
        name: string,
        level: string,
        category?: string,
    }) {
        return await prismaClient.skill.create({
            data: {
                ...data
            }
        });
    }

    async update(id: number, data: {
        name: string,
        level: string,
        category?: string,
    }) {
        return await prismaClient.skill.update({
            where: { id },
            data: {
                ...data
            }
        });
    }

    async delete(id: number) {
        return await prismaClient.skill.delete({ where: { id } });

    }
}

export default new SkillRepositoy;