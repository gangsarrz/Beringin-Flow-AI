import { NextResponse, type NextRequest } from "next/server";
import {
    APP_ROUTES,
    ROLE_ALLOWED_ROUTES,
    ROLE_DEFAULT_ROUTE,
    isRouteAllowed,
} from "@/lib/constants";
import type { Role } from "@/types/auth";

const SESSION_COOKIE_NAME = process.env.SESSION_COOKIE_NAME ?? "sate_session";

function isRole(value: unknown): value is Role {
    return typeof value === "string" && value in ROLE_ALLOWED_ROUTES;
}

/**
 * Hanya untuk guard UX navigasi; verifikasi signature kriptografis tetap
 * wajib dijalankan backend-web pada setiap request /api/v1/*.
 */
function parseRoleFromCookie(token: string | undefined): Role | null {
    if (!token) return null;

    const segments = token.split(".");
    if (segments.length !== 3) return null;

    try {
        const base64 = segments[1].replace(/-/g, "+").replace(/_/g, "/");
        const padded = base64.padEnd(
            base64.length + ((4 - (base64.length % 4)) % 4),
            "=",
        );
        const payload = JSON.parse(atob(padded)) as { role?: unknown; exp?: unknown };

        if (typeof payload.exp === "number" && payload.exp <= Date.now() / 1000) {
            return null;
        }

        return isRole(payload.role) ? payload.role : null;
    } catch {
        return null;
    }
}

function getSafeNextPath(rawNext: string | null, role: Role): string | null {
    if (!rawNext || !rawNext.startsWith("/") || rawNext.startsWith("//")) {
        return null;
    }
    return isRouteAllowed(role, rawNext) ? rawNext : null;
}

export function middleware(request: NextRequest) {
    const { pathname, searchParams } = request.nextUrl;
    const role = parseRoleFromCookie(
        request.cookies.get(SESSION_COOKIE_NAME)?.value,
    );

    // Halaman root "/" langsung diarahkan ke halaman sesuai status login
    if (pathname === "/") {
        const target = role ? ROLE_DEFAULT_ROUTE[role] : APP_ROUTES.LOGIN;
        return NextResponse.redirect(new URL(target, request.url));
    }

    // Halaman login: jika sesi masih valid, lempar ke dashboard default role
    if (pathname === APP_ROUTES.LOGIN) {
        if (!role) return NextResponse.next();

        const safeNext = getSafeNextPath(searchParams.get("next"), role);
        const target = safeNext ?? ROLE_DEFAULT_ROUTE[role];
        return NextResponse.redirect(new URL(target, request.url));
    }

    // Rute dashboard tanpa sesi valid -> redirect ke /login?next=...
    if (!role) {
        const loginUrl = new URL(APP_ROUTES.LOGIN, request.url);
        loginUrl.searchParams.set("next", pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Rute dashboard yang tidak diizinkan untuk role tersebut
    if (!isRouteAllowed(role, pathname)) {
        return NextResponse.redirect(new URL(ROLE_DEFAULT_ROUTE[role], request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|images|favicon.ico).*)"],
};