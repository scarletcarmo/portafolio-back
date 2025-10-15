import { prismaClient } from "../prisma";

class ExperienceRepository {

    async findAll() {
        return await prismaClient.experience.findMany();
    }

    async findById(id: number) {
        return await prismaClient.experience.findUnique({
            where: { id }
        })
    }

    async create(data: {
        position: string,
        companay: string,
        description: string,
        start_date: Date,
        end_date?: Date,
        tech_used: string,
        location: string,
        type?: string,
    }) {
        return await prismaClient.experience.create({
            data: {
                ...data
            }
        })
    }

    async update(id: number, data: {
        position: string,
        companay: string,
        description: string,
        start_date: Date,
        end_date?: Date,
        tech_used: string,
        location: string,
        type?: string,
    }) {
        return await prismaClient.experience.update({
            where: { id },
            data: {
                ...data
            }
        })
    }

    async delete(id: number) {
        return await prismaClient.experience.delete({ where: { id } });

    }
}

export default new ExperienceRepository;