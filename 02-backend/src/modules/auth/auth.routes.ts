import { Router, type Response } from "express";
import { z } from "zod";
import { getDb } from "../../db/database";
import {
  extractBearerToken,
  requireAuth,
  type AuthenticatedRequest,
} from "../../middlewares/auth";
import type { User, UserRole } from "../../types";
import { AppError } from "../../utils/errors";

export const authRouter = Router();

const loginSchema = z
  .object({
    username: z.string().min(1).optional(),
    password: z.string().min(1).optional(),
    role: z.enum(["KASIR", "DAPUR", "PEMILIK"]).optional(),
  })
  .refine(
    (data) => Boolean((data.username && data.password) || data.role),
    {
      message: "Harap isi username & password, atau pilih role",
    },
  );

interface UserRow extends User {
  password_hash: string;
}

authRouter.post("/login", (req, res: Response, next) => {
  try {
    const body = loginSchema.parse(req.body);
    const db = getDb();

    let userRow: UserRow | null = null;

    if (body.username && body.password) {
      const candidate = db
        .query<UserRow, [string]>(
          "SELECT id, username, password_hash, name, role FROM users WHERE username = ?",
        )
        .get(body.username);

      if (!candidate || !Bun.password.verifySync(body.password, candidate.password_hash)) {
        throw new AppError("Username atau password salah", 401, "INVALID_CREDENTIALS");
      }
      userRow = candidate;
    } else if (body.role) {
      const candidate = db
        .query<UserRow, [UserRole]>(
          "SELECT id, username, password_hash, name, role FROM users WHERE role = ? LIMIT 1",
        )
        .get(body.role);

      if (!candidate) {
        throw new AppError(`Akun dengan role ${body.role} tidak ditemukan`, 404, "USER_NOT_FOUND");
      }
      userRow = candidate;
    }

    if (!userRow) {
      throw new AppError("Gagal melakukan login", 401, "UNAUTHORIZED");
    }

    const token = crypto.randomUUID();
    db.prepare(
      "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
    ).run(token, userRow.id, new Date().toISOString());

    res.json({
      user: {
        id: userRow.id,
        username: userRow.username,
        name: userRow.name,
        role: userRow.role,
      },
      token,
    });
  } catch (err) {
    next(err);
  }
});

authRouter.post("/logout", (req: AuthenticatedRequest, res: Response) => {
  const token = extractBearerToken(req);
  if (token) {
    getDb().prepare("DELETE FROM sessions WHERE token = ?").run(token);
  }
  res.json({ message: "Logout berhasil" });
});

authRouter.get("/me", requireAuth, (req: AuthenticatedRequest, res: Response) => {
  res.json({ user: req.user });
});
