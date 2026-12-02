import * as z from "zod";

// Same limits as the backend
export const ProfileSchema = z.object({
    first_name: z.string().trim().min(1, "Ingresá tu nombre.").max(100, "Usá como máximo 100 caracteres."),
    last_name: z.string().trim().min(1, "Ingresá tu apellido.").max(100, "Usá como máximo 100 caracteres."),
});

export type ProfileInput = z.infer<typeof ProfileSchema>;
