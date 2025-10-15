import { ProjectRepository } from "../repository/project.repository";

class ProjectService {
    private repository = new ProjectRepository;

    async getAllProjects() {
        return this.repository.findAll();
    }

    async getProjectById(id: number) {
        const project = await this.repository.findById(id);
        if (!project) throw new Error("Proyecto no encontrado");
        return project;
    }

    async createProject(data: {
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
        if (!data.title || !data.description || !data.tech_stack) {
            throw new Error("Faltan campos obligatorios");
        }

        return this.repository.create(data);
    }

    async updateProject(
        id: number,
        data: {
            title?: string;
            description?: string;
            image_url?: string;
            github_url?: string;
            demo_url?: string;
            tech_stack?: string;
            category?: string;
            status?: string;
            userId?: number;
        }
    ) {
        const existingProject = await this.repository.findById(id);
        if (!existingProject) throw new Error("Proyecto no encontrado");

        return this.repository.update(id, data);
    }

    async deleteProject(id: number) {
        const existingProject = await this.repository.findById(id);
        if (!existingProject) throw new Error("Proyecto no encontrado");

        return this.repository.delete(id);
    }
}

export default new ProjectService();
