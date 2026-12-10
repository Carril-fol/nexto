import axios, { isAxiosError } from "axios";

export const api = axios.create({
    // Same-origin proxy to the API (rewrites in next.config.ts), so the session cookie is first-party
    baseURL: "/backend",
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
});

// The proxy only checks that the session cookie exists, not that it's valid. A 401 means it
// expired or is fake: send the user to log in, and the proxy deletes the cookie on that URL.
// Auth endpoints are skipped so the login/register forms keep showing their own errors.
api.interceptors.response.use(undefined, (error) => {
    const isAuthEndpoint = error.config?.url?.startsWith("/auth/");
    if (isAxiosError(error) && error.response?.status === 401 && !isAuthEndpoint && typeof window !== "undefined") {
        // Full page load on purpose: the proxy must see the request to delete the cookie, and
        // there's no router outside React components
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/auth/login?session=expired");
    }
    return Promise.reject(error);
});

export type Page<T> = {
    items: T[];
    total: number;
    limit: number;
    offset: number;
};
