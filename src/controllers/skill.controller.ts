import { Request, Response } from "express";
import skillService from "../service/skill.service";

class SkillController {
    private service = skillService;

    async getAll(res: Response) {
        try {
            const skills = await this.service.getAllSkills();
            res.json(skills);
        } catch (error: any) {
            res.status(500).json({ message: "Error al obtener skill", error: error.message });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const skill = await this.service.getSkillById(id);
            res.json(skill);
        } catch (error: any) {
            res.status(404).json({ message: error.message });
        }
    }

    async create(req: Request, res: Response) {
        try {
            const skill = await this.service.createSkill(req.body);
            res.status(201).json(skill);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const skill = await this.service.updateSkill(id, req.body);
            res.json(skill);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            await this.service.deleteSkill(id);
            res.status(204).send();
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }
}

export default new SkillController();
