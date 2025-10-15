import { prismaClient } from "../prisma";

class EducationRepository {
    async findAll() {
        return await prismaClient.education.findMany();
    }

    async findById(id: number) {
        return await prismaClient.education.findUnique({ where: { id } });
    }

    async create(data: {
        institution: string;
        field?: string;
        degree: string;
        start_year: Date;
        end_year?: Date;
        description?: string;
    }) {
        return await prismaClient.education.create({ data });
    }

    async update(
        id: number,
        data: {
            institution?: string;
            field?: string;
            degree?: string;
            start_year?: Date;
            end_year?: Date;
            description?: string;
        }
    ) {
        return await prismaClient.education.update({
            where: { id },
            data,
        });
    }

    async delete(id: number) {
        return await prismaClient.education.delete({ where: { id } });
    }
}

export default new EducationRepository();
