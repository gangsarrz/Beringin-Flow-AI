export type UserRole = 'KASIR' | 'DAPUR' | 'PEMILIK';

export type AppTab =
    | 'queue'
    | 'order-input'
    | 'menu-crud'
    | 'owner-summary'
    | 'receipt-settings'
    | 'users-crud';

export interface RoleOption {
    role: UserRole;
    title: string;
    subtitle: string;
    switcherLabel: string;
    iconKey: 'calculator' | 'flame' | 'chart';
}

export interface RolePermissions {
    canAccessOrderInput: boolean;
    canAccessMenuCrud: boolean;
    canAccessOwnerSummary: boolean;
    canAccessReceiptSettings: boolean;
    canEditOrPayOrder: boolean;
}

/**
 * Format string log yang digunakan langsung pada UI Jejak Audit prototipe.
 * Contoh: "14:15 — Status #ORD-101 diubah menjadi DIPROSES oleh Dapur."
 */
export type AuditLogMessage = string;

/**
 * Interface terstruktur untuk kebutuhan integrasi backend/API di tahap berikutnya.
 */
export interface AuditLogEntry {
    id: string;
    timestamp: string; // Format 'HH:mm'
    message: string;
    actor?: UserRole;
    orderId?: string;
}