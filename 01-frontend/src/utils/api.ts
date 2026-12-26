export const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '') || 'https://api.sateberingin.my.id';

export class ApiError extends Error {
    status: number;
    data: unknown;

    constructor(message: string, status: number, data?: unknown) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.data = data;
    }
}

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
    body?: unknown;
    params?: Record<string, string | number | boolean | undefined | null>;
}

function buildUrl(
    endpoint: string,
    params?: Record<string, string | number | boolean | undefined | null>
): string {
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = new URL(`${API_BASE_URL}${normalizedEndpoint}`);

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                url.searchParams.set(key, String(value));
            }
        });
    }

    return url.toString();
}

export async function apiRequest<T>(
    endpoint: string,
    options: ApiRequestOptions = {}
): Promise<T> {
    const { body, params, headers, ...rest } = options;

    const token =
        typeof window !== 'undefined'
            ? localStorage.getItem('beringin_token') || localStorage.getItem('token')
            : null;

    const response = await fetch(buildUrl(endpoint, params), {
        ...rest,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...headers,
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
        ? await response.json().catch(() => null)
        : await response.text().catch(() => null);

    if (response.status === 401 && typeof window !== 'undefined') {
        localStorage.removeItem('beringin_token');
        localStorage.removeItem('token');
        if (window.location.pathname !== '/login') {
            window.location.href = '/login';
        }
    }

    if (!response.ok) {
        const message =
            (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string'
                ? data.message
                : null) || `Request failed with status ${response.status}`;
        throw new ApiError(message, response.status, data);
    }

    return data as T;
}

export const api = {
    get: <T>(endpoint: string, params?: ApiRequestOptions['params'], options?: Omit<ApiRequestOptions, 'params' | 'method'>) =>
        apiRequest<T>(endpoint, { ...options, params, method: 'GET' }),

    post: <T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, 'body' | 'method'>) =>
        apiRequest<T>(endpoint, { ...options, body, method: 'POST' }),

    put: <T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, 'body' | 'method'>) =>
        apiRequest<T>(endpoint, { ...options, body, method: 'PUT' }),

    patch: <T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, 'body' | 'method'>) =>
        apiRequest<T>(endpoint, { ...options, body, method: 'PATCH' }),

    delete: <T>(endpoint: string, options?: Omit<ApiRequestOptions, 'method'>) =>
        apiRequest<T>(endpoint, { ...options, method: 'DELETE' }),
};
