import { api, Page } from "@/app/lib/api";
import { CreatePostulationSchema, Postulation, PostulationStatusChange } from "@/app/features/postulations/postulations.schema"
import { POSTULATION_PREFIX, STATUS } from "@/app/features/postulations/postulations.constants";

import type { ExportPostulationsParams, GetPostulationsParams, UpdatePostulationParams } from "@/app/features/postulations/postulations.type";
export class PostulationError extends Error { }

export async function createPostulation(data: CreatePostulationSchema) {
    const response = await api.post(`${POSTULATION_PREFIX}/`, data);
    return response.data;
}

// An empty term lists everything: axios drops undefined params
export async function getPostulations({ limit, offset, q, status, priority, sort }: GetPostulationsParams): Promise<Page<Postulation>> {
    const response = await api.get(`${POSTULATION_PREFIX}/`, { params: { limit, offset, q: q || undefined, status, priority, sort } });
    return response.data;
}

export async function getPostulationHistory(id: string): Promise<PostulationStatusChange[]> {
    const response = await api.get(`${POSTULATION_PREFIX}/${id}/history`);
    return response.data;
}

export async function updatePostulations({ id, data }: UpdatePostulationParams) {
    const response = await api.patch(`${POSTULATION_PREFIX}/${id}`, data);
    return response.data;
}

export async function deletePostulations(id: string) {
    const response = await api.delete(`${POSTULATION_PREFIX}/${id}`);
    return response.data
}

export async function getCountOfPostulations(): Promise<Partial<Record<keyof typeof STATUS, number>>> {
    const response = await api.get(`${POSTULATION_PREFIX}/count`);
    return response.data;
}

// Excel file with every postulation matching the filters; dates come in the browser's timezone
export async function exportPostulations({ q, status, priority, sort }: ExportPostulationsParams): Promise<Blob> {
    const response = await api.get(`${POSTULATION_PREFIX}/export`, {
        params: { q: q || undefined, status, priority, sort, tz_offset: new Date().getTimezoneOffset() },
        responseType: "blob",
    });
    return response.data;
}
