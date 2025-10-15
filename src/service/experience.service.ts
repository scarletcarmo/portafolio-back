import experienceRepository from "../repository/experience.repository";

class ExperienceService {
    private repository = experienceRepository;

    async getAllExperiences() {
        return await this.repository.findAll();
    }

    async getExperienceById(id: number) {
        const Experience = await this.repository.findById(id);
        if (!Experience) throw new Error("Experience no encontrado");

        return Experience;
    }

    async createExperience(data: {
        position: string,
        companay: string,
        description: string,
        start_date: Date,
        end_date?: Date,
        tech_used: string,
        location: string,
        type?: string,
    }) {
        if (!data.position || !data.companay || !data.description || !data.start_date || !data.tech_used || !data.location) {
            throw new Error("Faltan campos obligatorios");
        }
        return this.repository.create(data);
    }

    async updateExperience(
        id: number,
        data: {
            position: string,
            companay: string,
            description: string,
            start_date: Date,
            end_date?: Date,
            tech_used: string,
            location: string,
            type?: string,
        }
    ) {
        const exists = await this.repository.findById(id);
        if (!exists) throw new Error("Experiencia no encontrada");

        return this.repository.update(id, data);
    }

    async deleteExperience(id: number) {
        const exists = await this.repository.findById(id);
        if (!exists) throw new Error("Experiencia no encontrada");

        return this.repository.delete(id);
    }
}

export default new ExperienceService;