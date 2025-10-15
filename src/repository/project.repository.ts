import { prismaClient } from "../prisma";

export class ProjectRepository {
    async findAll() {
        return prismaClient.project.findMany();
    }

    async findById(id: number) {
        return prismaClient.project.findUnique({ where: { id } })
    }

    async create(data: {
        title: string;
        description: string;
        image_url?: string;
        github_url?: string;
        demo_url?: string;
        tech_stack: string;
        category?: string;
        status?: string;
        userId?: number;
    }) {

        const prismaData: any = {
            ...data
        };


        if (data.userId) {
            prismaData.User = { connect: { id: data.userId } };
        }

        return prismaClient.project.create({ data: prismaData });

    }

    async update(id: number, data: {
        title?: string;
        description?: string;
        image_url?: string;
        github_url?: string;
        demo_url?: string;
        tech_stack?: string;
        category?: string;
        status?: string;
        userId?: number;
    }) {
        const prismaData: any = { ...data };

        if (data.userId) {
            prismaData.User = { connect: { id: data.userId } };
            delete prismaData.userId; // eliminamos userId directo
        }

        return prismaClient.project.update({
            where: { id },
            data: prismaData,
        });
    }

    async delete(id: number) {
        return prismaClient.project.delete({ where: { id } });
    }
}