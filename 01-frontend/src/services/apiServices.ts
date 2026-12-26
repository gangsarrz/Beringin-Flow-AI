import type {
    Category,
    CategoryFormValues,
    MenuFormValues,
    MenuItem,
    Order,
    OrderStatus,
    OwnerPeriod,
    PrinterConfig,
    UserRole,
} from '@/types';
import { api } from '@/utils/api';

export const authApi = {
    login: (payload: { username?: string; password?: string; role?: UserRole }) =>
        api.post<{ user: { role: UserRole; name?: string }; token?: string }>('/api/auth/login', payload),
    logout: () => api.post<{ message: string }>('/api/auth/logout'),
    me: () => api.get<{ user: { role: UserRole; name?: string } }>('/api/auth/me'),
};

export const ordersApi = {
    list: (params?: { status?: string; source?: string; search?: string }) =>
        api.get<Order[]>('/api/orders', params),
    create: (order: Omit<Order, 'id' | 'updatedAt' | 'revisionCount'>) =>
        api.post<Order>('/api/orders', order),
    revise: (id: string, changes: Partial<Order>) =>
        api.patch<Order>(`/api/orders/${id}`, changes),
    updateStatus: (id: string, status: OrderStatus) =>
        api.patch<Order>(`/api/orders/${id}/status`, { status }),
    markPaid: (
        id: string,
        payload: { paymentMethod: Order['paymentMethod']; amountPaid?: number; change?: number }
    ) => api.patch<Order>(`/api/orders/${id}/pay`, payload),
    remove: (id: string) => api.delete<{ message: string }>(`/api/orders/${id}`),
};

export const menusApi = {
    list: (params?: { categoryId?: string; available?: boolean }) =>
        api.get<MenuItem[]>('/api/menus', params),
    create: (values: MenuFormValues) => api.post<MenuItem>('/api/menus', values),
    update: (id: string, values: MenuFormValues) =>
        api.put<MenuItem>(`/api/menus/${id}`, values),
    toggleAvailability: (id: string, isAvailable: boolean) =>
        api.patch<MenuItem>(`/api/menus/${id}/availability`, { isAvailable }),
    remove: (id: string) => api.delete<{ message: string }>(`/api/menus/${id}`),
};

export const categoriesApi = {
    list: () => api.get<Category[]>('/api/categories'),
    create: (values: CategoryFormValues) =>
        api.post<Category>('/api/categories', values),
    update: (id: string, values: CategoryFormValues) =>
        api.put<Category>(`/api/categories/${id}`, values),
    remove: (id: string) => api.delete<{ message: string }>(`/api/categories/${id}`),
};

export const ownerApi = {
    summary: (period: OwnerPeriod) =>
        api.get<{ stats: unknown; trend: unknown; proportion: unknown; insights: unknown }>(
            '/api/owner/summary',
            { period }
        ),
};

export const receiptApi = {
    get: () => api.get<PrinterConfig>('/api/receipt-settings'),
    update: (config: PrinterConfig) =>
        api.put<PrinterConfig>('/api/receipt-settings', config),
};
