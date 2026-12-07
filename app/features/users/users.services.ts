import { isAxiosError } from "axios";

import { api } from "@/app/lib/api";
import { ChangeEmailInput, ChangePasswordInput, ProfileInput } from "@/app/features/users/users.schema";
import { USERS_PREFIX } from "@/app/features/users/users.constants";

export type Me = {
    id: string;
    email: string;
    first_name: string | null;
    last_name: string | null;
};

export class UserError extends Error { }

export async function getMe(): Promise<Me> {
    const response = await api.get<Me>(`${USERS_PREFIX}/me`);
    return response.data;
}

export async function updateMe(data: ProfileInput): Promise<Me> {
    try {
        const response = await api.patch<Me>(`${USERS_PREFIX}/me`, data);
        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            if (error.response?.status === 422) throw new UserError("Revisá el nombre y el apellido.");
            if (!error.response) throw new UserError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new UserError("No se pudieron guardar los cambios. Volvé a intentar en unos minutos.");
    }
}

export async function changePassword(data: ChangePasswordInput): Promise<void> {
    try {
        await api.post(`${USERS_PREFIX}/me/password`, data);
    } catch (error) {
        if (isAxiosError(error)) {
            const status = error.response?.status;
            const detail = error.response?.data?.detail;
            if (status === 400 && detail === "CHANGE_PASSWORD_BAD_CURRENT") throw new UserError("La contraseña actual no es correcta.");
            if (status === 400 && detail?.code === "CHANGE_PASSWORD_INVALID_PASSWORD") {
                throw new UserError("La contraseña nueva no cumple los requisitos o contiene tu email.");
            }
            if (status === 429) throw new UserError("Hiciste muchos intentos seguidos. Esperá unos minutos y volvé a probar.");
            if (!error.response) throw new UserError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new UserError("No se pudo cambiar la contraseña. Volvé a intentar en unos minutos.");
    }
}

// Mails a confirmation link to the new email; it only changes once that link is opened
export async function requestEmailChange(data: ChangeEmailInput): Promise<void> {
    try {
        await api.post(`${USERS_PREFIX}/me/email`, data);
    } catch (error) {
        if (isAxiosError(error)) {
            const status = error.response?.status;
            const detail = error.response?.data?.detail;
            if (status === 400 && detail === "CHANGE_EMAIL_BAD_PASSWORD") throw new UserError("La contraseña no es correcta.");
            if (status === 400 && detail === "CHANGE_EMAIL_ALREADY_EXISTS") throw new UserError("Ese email ya está en uso o es el que tenés ahora.");
            if (status === 422) throw new UserError("Revisá el email.");
            if (status === 429) throw new UserError("Hiciste muchos intentos seguidos. Esperá unos minutos y volvé a probar.");
            if (!error.response) throw new UserError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new UserError("No se pudo enviar el mail. Volvé a intentar en unos minutos.");
    }
}

export async function confirmEmailChange(token: string): Promise<void> {
    try {
        await api.post(`${USERS_PREFIX}/me/email/confirm`, { token });
    } catch (error) {
        if (isAxiosError(error)) {
            const detail = error.response?.data?.detail;
            if (detail === "CHANGE_EMAIL_BAD_TOKEN") throw new UserError("El link no es válido, ya se usó o venció. Pedí el cambio de nuevo.");
            if (detail === "CHANGE_EMAIL_ALREADY_EXISTS") throw new UserError("Ese email ya está en uso por otra cuenta.");
            if (error.response?.status === 429) throw new UserError("Hiciste muchos intentos seguidos. Esperá unos minutos y volvé a probar.");
            if (!error.response) throw new UserError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new UserError("No se pudo cambiar el email. Volvé a intentar en unos minutos.");
    }
}

// Deletes the account with its postulations and curriculums; the backend also clears the session cookie
export async function deleteAccount(): Promise<void> {
    await api.delete(`${USERS_PREFIX}/me`);
}
