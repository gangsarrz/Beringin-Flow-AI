import { Router, type Response } from "express";
import bcrypt from "bcryptjs";
import Joi from "joi";
import jwt from "jsonwebtoken";
import { getDb } from "../../db/database";
import {
  authenticate,
  type AuthenticatedRequest,
} from "../../middlewares/auth";
import type { User } from "../../types";
import { AppError } from "../../utils/errors";

export const authRouter = Router();

const loginSchema = Joi.object({
  username: Joi.string().trim().required().messages({
    "string.empty": "Username wajib diisi",
    "any.required": "Username wajib diisi",
  }),
  password: Joi.string().required().messages({
    "string.empty": "Password wajib diisi",
    "any.required": "Password wajib diisi",
  }),
});

interface UserRow extends User {
  password_hash: string;
}

function getJwtSecret(): string {
  return process.env.JWT_SECRET ?? "beringin_flow_ai_sate_pak_mail_secret_2026_32chars";
}

function getJwtExpiresIn(): jwt.SignOptions["expiresIn"] {
  return (process.env.JWT_EXPIRES_IN ?? "12h") as jwt.SignOptions["expiresIn"];
}

authRouter.post("/login", async (req, res: Response, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body, { abortEarly: false });
    if (error) {
      throw new AppError(
        error.details.map((d) => d.message).join(", "),
        400,
        "VALIDATION_ERROR",
      );
    }

    const db = getDb();
    const candidate = db
      .query<UserRow, [string]>(
        "SELECT id, username, password_hash, name, role FROM users WHERE username = ? AND is_active = 1",
      )
      .get(value.username);

    if (!candidate) {
      throw new AppError("Username atau password salah", 401, "INVALID_CREDENTIALS");
    }

    const isMatch = await bcrypt.compare(value.password, candidate.password_hash);
    if (!isMatch) {
      throw new AppError("Username atau password salah", 401, "INVALID_CREDENTIALS");
    }

    const payload = {
      sub: candidate.id,
      username: candidate.username,
      role: candidate.role,
      full_name: candidate.name,
    };

    const token = jwt.sign(payload, getJwtSecret(), {
      expiresIn: getJwtExpiresIn(),
    });

    res.status(200).json({
      token,
      user: {
        id: candidate.id,
        username: candidate.username,
        full_name: candidate.name,
        name: candidate.name,
        role: candidate.role,
      },
    });
  } catch (err) {
    next(err);
  }
});

authRouter.post("/logout", (_req: AuthenticatedRequest, res: Response) => {
  res.json({ message: "Logout berhasil" });
});

authRouter.get("/me", authenticate, (req: AuthenticatedRequest, res: Response) => {
  res.json({ user: req.user });
});
