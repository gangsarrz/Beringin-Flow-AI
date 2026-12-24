import type { NextFunction, Request, Response } from "express";
import { getDb } from "../db/database";
import type { User } from "../types";
import { AppError } from "../utils/errors";

export interface AuthenticatedRequest extends Request {
  user?: User;
  token?: string;
}

export function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header) return null;
  const [scheme, token] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !token) return null;
  return token.trim();
}

export function requireAuth(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction,
) {
  const token = extractBearerToken(req);
  if (!token) {
    next(new AppError("Token autentikasi tidak ditemukan", 401, "UNAUTHORIZED"));
    return;
  }

  const db = getDb();
  const row = db
    .query<User, [string]>(
      `SELECT u.id, u.username, u.name, u.role
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token = ?`,
    )
    .get(token);

  if (!row) {
    next(new AppError("Sesi tidak valid atau telah berakhir", 401, "UNAUTHORIZED"));
    return;
  }

  req.user = row;
  req.token = token;
  next();
}
