import { api, Page } from "@/app/lib/api";
import { CreatePostulationSchema, UpdatePostulationSchema, Postulation } from "@/app/features/postulations/postulations.schema"
import { STATUS } from "@/app/features/postulations/postulations.constants";

export class PostulationError extends Error { }

const POSTULATION_PREFIX = "/applications/api/v1"

export async function createPostulation(data: CreatePostulationSchema) {
    const response = await api.post(`${POSTULATION_PREFIX}/`, data);
    return response.data;
}

export async function getPostulations(limit: number, offset: number): Promise<Page<Postulation>> {
    const response = await api.get(`${POSTULATION_PREFIX}/`, { params: { limit, offset } });
    return response.data;
}

export async function updatePostulations(data: UpdatePostulationSchema, id: string) {
    const response = await api.patch(`${POSTULATION_PREFIX}/${id}`, data);
    return response.data;
}

export async function deletePostulations(id: string) {
    const response = await api.delete(`${POSTULATION_PREFIX}/${id}`);
    return response.data
}

export async function searchPostulations(term: string, limit: number, offset: number): Promise<Page<Postulation>> {
    const response = await api.get(`${POSTULATION_PREFIX}/search/${encodeURIComponent(term)}`, { params: { limit, offset } });
    return response.data;
}

export async function getCountOfPostulations(): Promise<Partial<Record<keyof typeof STATUS, number>>> {
    const response = await api.get(`${POSTULATION_PREFIX}/count`);
    return response.data;
}