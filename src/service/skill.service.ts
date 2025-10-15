import skillRepository from "../repository/skill.repository";

class SkillService {
    private repository = skillRepository;

    async getAllSkills() {
        return await this.repository.findAll();
    }

    async getSkillById(id: number) {
        const skill = await this.repository.findById(id);
        if (!skill) throw new Error("Skill no encontrado");

        return skill;
    }

    async createSkill(data: {
        name: string,
        level: string,
        category?: string,
    }) {
        if (!data.name || !data.level) {
            throw new Error("Faltan campos obligatorios");
        }
        return this.repository.create(data);
    }

    async updateSkill(
        id: number,
        data: {
            name: string,
            level: string,
            category?: string,
        }
    ) {
        const exists = await this.repository.findById(id);
        if (!exists) throw new Error("Habilidad no encontrada");

        return this.repository.update(id, data);
    }

    async deleteSkill(id: number) {
        const exists = await this.repository.findById(id);
        if (!exists) throw new Error("Habilidad no encontrada");

        return this.repository.delete(id);
    }
}

export default new SkillService;