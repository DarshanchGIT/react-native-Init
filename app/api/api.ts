import { RequestOptions } from "../types/api";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL as string;

async function request<T>(
    endpoint: string,
    options: RequestOptions = {}
): Promise<T> {
    const {
        method = "GET",
        body,
        headers = {},
        token,
        params,
    } = options;

    let url = `${BASE_URL}${endpoint}`;

    // Handle query params
    if (params) {
        const query = new URLSearchParams(
            Object.entries(params).reduce((acc, [key, value]) => {
                acc[key] = String(value);
                return acc;
            }, {} as Record<string, string>)
        ).toString();

        url += `?${query}`;
    }

    const response = await fetch(url, {
        method,
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
            ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || "Something went wrong");
    }

    return response.json();
}

// Public API methods
export const api = {
    get: <T>(endpoint: string, options?: RequestOptions) =>
        request<T>(endpoint, { ...options, method: "GET" }),

    post: <T>(endpoint: string, body: any, options?: RequestOptions) =>
        request<T>(endpoint, { ...options, method: "POST", body }),

    put: <T>(endpoint: string, body: any, options?: RequestOptions) =>
        request<T>(endpoint, { ...options, method: "PUT", body }),

    patch: <T>(endpoint: string, body: any, options?: RequestOptions) =>
        request<T>(endpoint, { ...options, method: "PATCH", body }),

    delete: <T>(endpoint: string, options?: RequestOptions) =>
        request<T>(endpoint, { ...options, method: "DELETE" }),
};
