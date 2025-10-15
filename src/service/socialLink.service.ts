import socialLinkRepository from "../repository/socialLink.repository";

class SocialLinkService {
    private repository = socialLinkRepository;

    // Obtener todos los socialLinkos
    async getAllSocialLinks() {
        return await this.repository.findAll();
    }

    // Obtener un socialLinko por ID
    async getSocialLinkById(id: number) {
        const socialLink = await this.repository.findById(id);
        if (!socialLink) throw new Error("SocialLink not found");
        return socialLink;
    }

    // Crear un nuevo socialLinko
    async createSocialLink(data: {
        platforms: string;
        url: string;
        icon: string;
    }) {
        return await this.repository.create(data);
    }

    // Actualizar un socialLinko
    async updateSocialLink(
        id: number,
        data: {
            platforms: string;
            url: string;
            icon: string;
        }
    ) {
        return await this.repository.update(id, data);
    }

    // Eliminar un socialLinko
    async deleteSocialLink(id: number) {
        return await this.repository.delete(id);
    }
}

export default new SocialLinkService();
