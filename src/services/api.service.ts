import axios from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api', 
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface Agricultor {
    id: string;
    razaoSocial: string;
    nomeFantasia: string;
    cnpjCpf: string;
    celular?: string;
    cidade: string;
    estado: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateAgricultorDto {
    razaoSocial: string;
    nomeFantasia: string;
    cnpjCpf: string;
    celular?: string;
    cidade: string;
    estado: string;
}

export const agricultorService = {
    getAll: async (): Promise<Agricultor[]> => {
        const response = await api.get('/agricultores');
        return response.data;
    },

    getById: async (id: string): Promise<Agricultor> => {
        const response = await api.get(`/agricultores/${id}`); // 🔥 CRASE (backtick)
        return response.data;
    },

    create: async (data: CreateAgricultorDto): Promise<Agricultor> => {
        const response = await api.post('/agricultores', data);
        return response.data;
    },

    update: async (id: string, data: Partial<CreateAgricultorDto>): Promise<Agricultor> => {
        const response = await api.patch(`/agricultores/${id}`, data); // 🔥 CRASE (backtick)
        return response.data;
    },

    delete: async (id: string): Promise<void> => {
        await api.delete(`/agricultores/${id}`); // 🔥 CRASE (backtick) + removido template literal errado
    },
};

export default api;