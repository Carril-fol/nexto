import { isAxiosError } from "axios";

import { api } from "@/app/lib/api";
import { LoginInput, RegisterInput } from "@/app/features/auth/auth.schema";
import { AUTH_PREFIX, GOOGLE_PREFIX, RESET_PREFIX } from "@/app/features/auth/auth.constants";

import type { ResetPasswordParams } from "@/app/features/auth/auth.type";

type AuthResponse = {
    msg: string;
};

export class AuthError extends Error { }

// Right credentials, but the email isn't verified yet: the UI offers to resend the email
export class UnverifiedEmailError extends AuthError { }

export async function login(data: LoginInput): Promise<AuthResponse> {
    try {
        const response = await api.post<AuthResponse>(`${AUTH_PREFIX}/login`, data);
        return response.data;
    } catch (error) {
        if (isAxiosError(error)) {
            const status = error.response?.status;
            if (status === 400 && error.response?.data?.detail === "LOGIN_USER_NOT_VERIFIED") {
                throw new UnverifiedEmailError("Todavía no verificaste tu email. Revisá tu casilla o pedí un mail nuevo.");
            }
            // The backend answers 400 LOGIN_BAD_CREDENTIALS
            if (status === 400 || status === 401) throw new AuthError("El email o la contraseña no son correctos.");
            if (status === 422) throw new AuthError("Revisá el email y la contraseña.");
            if (status === 429) throw new AuthError("Hiciste muchos intentos seguidos. Esperá un minuto y volvé a probar.");
            if (!error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new AuthError("No se pudo iniciar sesión. Volvé a intentar en unos minutos.");
    }
}

// The backend answers 202 whether or not the email exists, so this never reveals accounts
export async function requestVerifyEmail(email: string): Promise<void> {
    try {
        await api.post(`${AUTH_PREFIX}/request-verify-token`, { email });
    } catch (error) {
        if (isAxiosError(error)) {
            if (error.response?.status === 429) throw new AuthError("Ya pediste varios mails. Esperá unos minutos y volvé a probar.");
            if (!error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new AuthError("No se pudo enviar el mail. Volvé a intentar en unos minutos.");
    }
}

export async function verifyEmail(token: string): Promise<void> {
    try {
        await api.get(`${AUTH_PREFIX}/verify-email`, { params: { token } });
    } catch (error) {
        if (isAxiosError(error)) {
            const detail = error.response?.data?.detail;
            // Clicked the link twice: the account is verified, which is what the user wanted
            if (detail === "VERIFY_USER_ALREADY_VERIFIED") return;
            if (detail === "VERIFY_USER_BAD_TOKEN") throw new AuthError("El link no es válido o ya venció. Iniciá sesión para pedir uno nuevo.");
            if (error.response?.status === 429) throw new AuthError("Hiciste muchos intentos seguidos. Esperá un minuto y volvé a probar.");
            if (!error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new AuthError("No se pudo verificar tu email. Volvé a intentar en unos minutos.");
    }
}

// The backend answers 202 whether or not the email exists, so this never reveals accounts
export async function forgotPassword(email: string): Promise<void> {
    try {
        await api.post(`${RESET_PREFIX}/forgot-password`, { email });
    } catch (error) {
        if (isAxiosError(error)) {
            if (error.response?.status === 429) throw new AuthError("Ya pediste varios mails. Esperá unos minutos y volvé a probar.");
            if (!error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new AuthError("No se pudo enviar el mail. Volvé a intentar en unos minutos.");
    }
}

export class ResetTokenError extends AuthError { }

export async function resetPassword({ token, password }: ResetPasswordParams): Promise<void> {
    try {
        await api.post(`${RESET_PREFIX}/reset-password`, { token, password });
    } catch (error) {
        if (isAxiosError(error)) {
            const status = error.response?.status;
            const detail = error.response?.data?.detail;
            if (status === 400 && detail === "RESET_PASSWORD_BAD_TOKEN") {
                throw new ResetTokenError("El link no es válido o ya venció. Pedí uno nuevo.");
            }
            if (status === 400 && detail?.code === "RESET_PASSWORD_INVALID_PASSWORD") {
                throw new AuthError("La contraseña no cumple los requisitos: 8 a 128 caracteres sin espacios, con una mayúscula, una minúscula, un número y un carácter especial.");
            }
            if (status === 429) throw new AuthError("Hiciste muchos intentos seguidos. Esperá unos minutos y volvé a probar.");
            if (!error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new AuthError("No se pudo cambiar la contraseña. Volvé a intentar en unos minutos.");
    }
}

// Deletes the session cookie on the backend
export async function logout(): Promise<void> {
    await api.post(`${AUTH_PREFIX}/logout`);
}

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

            if (status === 400 && detail === "REGISTER_USER_ALREADY_EXISTS") {
                throw new AuthError("Ya existe una cuenta con ese email. Iniciá sesión o usá otro.");
            }
            if (status === 400 && detail?.code === "REGISTER_INVALID_PASSWORD") {
                throw new AuthError("La contraseña no cumple los requisitos: 8 a 128 caracteres sin espacios, con una mayúscula, una minúscula, un número y un carácter especial.");
            }
            if (status === 422) throw new AuthError("Revisá los datos del formulario.");
            if (status === 429) throw new AuthError("Hiciste muchos intentos seguidos. Esperá un minuto y volvé a probar.");
            if (!error.response) throw new AuthError("No se pudo conectar con el servidor. Revisá tu conexión.");
        }
        throw new AuthError("No se pudo crear la cuenta. Volvé a intentar en unos minutos.");
    }
}
