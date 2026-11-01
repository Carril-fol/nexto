import axios from "axios";

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000",
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
});

export type Page<T> = {
    items: T[];
    total: number;
    limit: number;
    offset: number;
};
