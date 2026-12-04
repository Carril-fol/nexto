import * as z from "zod";
import { NO_CURRICULUM, NO_MODALITY, NO_PRIORITY } from "@/app/features/postulations/postulations.constants";

// Optional text: an empty input is sent as null. Max lengths mirror the backend
const optionalText = (max: number) =>
    z.string().trim().max(max, `Máximo ${max} caracteres`).default("").transform((value) => value || null);

export const PostulationSchema = z.object({
    position: z.string().trim().min(1, "Ingresá la posición"),
    company: z.string().trim().min(1, "Ingresá la empresa"),
    link: z.string().trim().min(1, "Ingresá el link"),
    status: z.enum(["applied", "interview", "offer", "rejected", "withdrawn"]).default("applied"),
    description: z.string().trim().optional(),
    salary: optionalText(100),
    modality: z.enum([NO_MODALITY, "remote", "hybrid", "onsite"]).default(NO_MODALITY).transform((value) => (value === NO_MODALITY ? null : value)),
    priority: z.enum([NO_PRIORITY, "favorite", "high", "medium", "low"]).default(NO_PRIORITY).transform((value) => (value === NO_PRIORITY ? null : value)),
    source: optionalText(100),
    recruiter: optionalText(200),
    curriculum_id: z.string().default(NO_CURRICULUM).transform((id) => (id === NO_CURRICULUM ? null : id)),
})

export type Postulation = Omit<CreatePostulationSchema, "company"> & {
    id: string;
    company: string | null;
    created_at: string;
    updated_at: string;
};

// One entry of GET /{id}/history, oldest first
export type PostulationStatusChange = {
    status: Postulation["status"];
    changed_at: string;
};

export type CreatePostulationSchema = z.infer<typeof PostulationSchema>;

export type UpdatePostulationSchema = z.infer<typeof PostulationSchema>;