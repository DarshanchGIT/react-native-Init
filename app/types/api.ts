export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface RequestOptions {
    method?: HttpMethod;
    body?: any;
    headers?: Record<string, string>;
    token?: string;
    params?: Record<string, string | number | boolean>;
}