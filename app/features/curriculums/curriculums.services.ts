import { isAxiosError } from "axios";

import { api } from "@/app/lib/api";
import { CURRICULUM_PREFIX, MAX_SIZE } from "@/app/features/curriculums/curriculums.constants";

import type { UploadCurriculumParams } from "@/app/features/curriculums/curriculums.type";
export type Curriculum = {
    id: string;
    name: string;
    description: string;
    created_at: string;
    updated_at: string;
};

export class CurriculumError extends Error { }

// Same limits as the backend, checked here only to answer faster
export function validateCurriculumFile(file: File): string | null {
    if (file.type !== "application/pdf") return "El archivo tiene que ser un PDF.";
    if (file.size > MAX_SIZE) return "El archivo supera los 5 MB.";
    return null;
}

export const curriculumNameFromFile = (file: File) => file.name.replace(/\.pdf$/i, "").slice(0, 200);

export async function getCurriculums(): Promise<Curriculum[]> {
    const response = await api.get<Curriculum[]>(`${CURRICULUM_PREFIX}/`);
    return response.data;
}

export async function uploadCurriculum({ file, name }: UploadCurriculumParams): Promise<string> {
    const data = new FormData();
    data.append("file", file);
    data.append("name", name);
    try {
        // Override the instance's JSON header; axios then lets the browser set the multipart boundary
        const response = await api.post<{ id: string }>(`${CURRICULUM_PREFIX}/`, data, { headers: { "Content-Type": "multipart/form-data" } });
        return response.data.id;
    } catch (error) {
        if (isAxiosError(error)) {
            const status = error.response?.status;
            const detail = error.response?.data?.detail;
            if (status === 400 && typeof detail === "string") {
                if (detail.includes("too large")) throw new CurriculumError("El archivo supera los 5 MB.");
                throw new CurriculumError("El archivo tiene que ser un PDF válido.");
            }
            if (status === 422) throw new CurriculumError("Revisá el nombre y el archivo.");
            if (!error.response) throw new CurriculumError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new CurriculumError("No se pudo subir el curriculum. Volvé a intentar en unos minutos.");
    }
}

export async function getCurriculumDownloadUrl(id: string): Promise<string> {
    const response = await api.get<{ url: string }>(`${CURRICULUM_PREFIX}/${id}/download`);
    return response.data.url;
}

export async function deleteCurriculum(id: string): Promise<void> {
    await api.delete(`${CURRICULUM_PREFIX}/${id}`);
}
