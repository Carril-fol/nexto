import * as z from "zod";

export const PostulationSchema = z.object({
    position: z.string().trim().min(1, "Ingresá la posición"),
    company: z.string().trim().min(1, "Ingresá la empresa"),
    link: z.string().trim().min(1, "Ingresá el link"),
    status: z.enum(["applied", "interview", "offer", "rejected", "withdrawn"]).default("applied"),
    description: z.string().trim().optional(),
})

export type Postulation = Omit<CreatePostulationSchema, "company"> & {
    id: string;
    company: string | null;
    created_at: string;
    updated_at: string;
};

export type CreatePostulationSchema = z.infer<typeof PostulationSchema>;

export type UpdatePostulationSchema = z.infer<typeof PostulationSchema>;