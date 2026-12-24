import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { User, UserRole } from "../types";
import { AppError } from "../utils/errors";

export interface JwtUserPayload {
  sub: string;
  username: string;
  role: UserRole;
  full_name: string;
}

export interface AuthenticatedRequest extends Request {
  user?: User & { full_name?: string };
  token?: string;
}

function getJwtSecret(): string {
  return process.env.JWT_SECRET ?? "beringin_flow_ai_sate_pak_mail_secret_2026_32chars";
}

export function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header) return null;
  const [scheme, token] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !token) return null;
  return token.trim();
}

export function authenticate(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction,
) {
  const token = extractBearerToken(req);
  if (!token) {
    next(new AppError("Token autentikasi tidak ditemukan", 401, "UNAUTHORIZED"));
    return;
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret()) as JwtUserPayload;
    req.user = {
      id: decoded.sub,
      username: decoded.username,
      name: decoded.full_name,
      full_name: decoded.full_name,
      role: decoded.role,
    };
    req.token = token;
    next();
  } catch {
    next(new AppError("Token tidak valid atau telah kedaluwarsa", 401, "UNAUTHORIZED"));
  }
}

export const requireAuth = authenticate;

function normalizeRole(role: string): string {
  const r = role.toUpperCase();
  if (r === "OWNER" || r === "PEMILIK") return "PEMILIK";
  if (r === "KASIR") return "KASIR";
  if (r === "DAPUR") return "DAPUR";
  return r;
}

export function authorize(...allowedRoles: string[]) {
  const normalizedAllowed = allowedRoles.map(normalizeRole);
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    if (!req.user) {
      next(new AppError("Autentikasi diperlukan", 401, "UNAUTHORIZED"));
      return;
    }

    if (!normalizedAllowed.includes(normalizeRole(req.user.role))) {
      next(new AppError("Akses ditolak: Anda tidak memiliki izin", 403, "FORBIDDEN"));
      return;
    }

    next();
  };
}
