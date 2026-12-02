import { isAxiosError } from "axios";

import { api } from "@/app/lib/api";
import { LoginInput, RegisterInput } from "@/app/features/auth/auth.schema";


type AuthResponse = {
    msg: string;
};

const AUTH_PREFIX = "/auth/api/v1";

export class AuthError extends Error { }

export async function login(data: LoginInput): Promise<AuthResponse> {
    try {
        const response = await api.post<AuthResponse>(`${AUTH_PREFIX}/login`, data);
        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            const status = error.response?.status;
            if (status === 401) throw new AuthError("El email o la contraseña no son correctos.");
            if (status === 422) throw new AuthError("Revisá el email y la contraseña.");
            if (status === 429) throw new AuthError("Hiciste muchos intentos seguidos. Esperá un minuto y volvé a probar.");
            if (!error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new AuthError("No se pudo iniciar sesión. Volvé a intentar en unos minutos.");
    }
}

const GOOGLE_PREFIX = "/auth/google/api/v1";

export async function getGoogleAuthorizationUrl(): Promise<string> {
    try {
        // Also sets the backend's OAuth CSRF cookie, checked again on the callback
        const response = await api.get<{ authorization_url: string }>(`${GOOGLE_PREFIX}/authorize`);
        return response.data.authorization_url;
    } catch (error) {
        if (isAxiosError(error) && !error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        throw new AuthError("No se pudo iniciar sesión con Google. Volvé a intentar en unos minutos.");
    }
}

// `search` is the query string Google sent back (?code=...&state=...)
export async function loginWithGoogleCallback(search: string): Promise<void> {
    try {
        await api.get(`${GOOGLE_PREFIX}/callback${search}`);
    } catch (error) {
        if (isAxiosError(error)) {
            const status = error.response?.status;
            if (status === 400) throw new AuthError("Google no pudo validar el inicio de sesión. Volvé a intentarlo desde el login.");
            if (!error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new AuthError("No se pudo iniciar sesión con Google. Volvé a intentar en unos minutos.");
    }
}

export async function register(data: RegisterInput): Promise<AuthResponse> {
    try {
        const response = await api.post<AuthResponse>(`${AUTH_PREFIX}/register`, data);
        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            const status = error.response?.status;
            const detail = error.response?.data?.detail;

            if (status === 409) {
                if (typeof detail === "string" && detail.includes("username")) {
                    throw new AuthError("Ese nombre de usuario ya está en uso. Probá con otro.");
                }
                throw new AuthError("Ya existe una cuenta con ese email. Iniciá sesión o usá otro.");
            }
            if (status === 422) throw new AuthError("Revisá los datos del formulario.");
            if (status === 429) throw new AuthError("Hiciste muchos intentos seguidos. Esperá un minuto y volvé a probar.");
            if (!error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new AuthError("No se pudo crear la cuenta. Volvé a intentar en unos minutos.");
    }
}
