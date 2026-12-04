import * as z from "zod";

export const LoginSchema = z.object({
    email: z.email({ error: "Ingresá un email válido." }).trim(),
    password: z.string().min(1, { error: "La contraseña es obligatoria." }),
});

// Same rules as the backend's PASSWORD_REGEX
export const PasswordSchema = z
    .string()
    .min(8, "Usá al menos 8 caracteres.")
    .max(128, "Usá como máximo 128 caracteres.")
    .regex(/^\S*$/, "No uses espacios.")
    .regex(/[a-z]/, "Incluí al menos una minúscula.")
    .regex(/[A-Z]/, "Incluí al menos una mayúscula.")
    .regex(/\d/, "Incluí al menos un número.")
    .regex(/[^A-Za-z0-9\s]/, "Incluí al menos un carácter especial, como - o !.");

const passwordsMatch = {
    message: "Las contraseñas no coinciden.",
    path: ["confirm_password"],
};

export const RegisterSchema = z.object({
    first_name: z.string().trim().min(1, "Ingresá tu nombre.").max(100, "Usá como máximo 100 caracteres."),
    last_name: z.string().trim().min(1, "Ingresá tu apellido.").max(100, "Usá como máximo 100 caracteres."),
    email: z.string().trim().pipe(z.email("Ingresá un email válido.")),
    password: PasswordSchema,
    confirm_password: z.string(),
}).refine((data) => data.password === data.confirm_password, passwordsMatch);

export const ForgotPasswordSchema = z.object({
    email: z.string().trim().pipe(z.email("Ingresá un email válido.")),
});

export const ResetPasswordSchema = z.object({
    password: PasswordSchema,
    confirm_password: z.string(),
}).refine((data) => data.password === data.confirm_password, passwordsMatch);

export type LoginInput = z.infer<typeof LoginSchema>;

export type RegisterInput = z.infer<typeof RegisterSchema>;

export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;

export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;

