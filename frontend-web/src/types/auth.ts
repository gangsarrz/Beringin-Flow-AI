export type Role = "KASIR" | "DAPUR" | "PEMILIK";

export interface AuthUser {
    id: string;
    username: string;
    displayName: string;
    role: Role;
}

export interface LoginPayload {
    username: string;
    password: string;
}

export interface LoginResponse {
    user: AuthUser;
}