import * as z from "zod";

import { PasswordSchema } from "@/app/features/auth/auth.schema";

// Same limits as the backend
export const ProfileSchema = z.object({
    first_name: z.string().trim().min(1, "Ingresá tu nombre.").max(100, "Usá como máximo 100 caracteres."),
    last_name: z.string().trim().min(1, "Ingresá tu apellido.").max(100, "Usá como máximo 100 caracteres."),
});

export type ProfileInput = z.infer<typeof ProfileSchema>;

export const ChangePasswordSchema = z.object({
    current_password: z.string().min(1, "Ingresá tu contraseña actual."),
    new_password: PasswordSchema,
    confirm_password: z.string(),
}).refine((data) => data.new_password === data.confirm_password, {
    message: "Las contraseñas no coinciden.",
    path: ["confirm_password"],
});

export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>;

export const ChangeEmailSchema = z.object({
    new_email: z.string().trim().pipe(z.email("Ingresá un email válido.")),
    current_password: z.string().min(1, "Ingresá tu contraseña actual."),
});

export type ChangeEmailInput = z.infer<typeof ChangeEmailSchema>;
