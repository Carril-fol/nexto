import { isAxiosError } from "axios";

import { api } from "@/app/lib/api";
import { ProfileInput } from "@/app/features/users/users.schema";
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

// Deletes the account with its postulations and curriculums; the backend also clears the session cookie
export async function deleteAccount(): Promise<void> {
    await api.delete(`${USERS_PREFIX}/me`);
}
