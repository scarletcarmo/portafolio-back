import educationRepository from "../repository/education.repository";

class EducationService {
    private repository = educationRepository;

    async getAllEducations() {
        return await this.repository.findAll();
    }

    async getEducationById(id: number) {
        const education = await this.repository.findById(id);
        if (!education) throw new Error("Education not found");
        return education;
    }

    async createEducation(data: {
        institution: string;
        field?: string;
        degree: string;
        start_year: Date;
        end_year?: Date;
        description?: string;
    }) {
        return await this.repository.create(data);
    }

    async updateEducation(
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
        return await this.repository.update(id, data);
    }

    async deleteEducation(id: number) {
        return await this.repository.delete(id);
    }
}

export default new EducationService();
