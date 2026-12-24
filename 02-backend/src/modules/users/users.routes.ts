import { Router, type Response } from "express";
import bcrypt from "bcryptjs";
import Joi from "joi";
import { getDb } from "../../db/database";
import {
  authenticate,
  authorize,
  type AuthenticatedRequest,
} from "../../middlewares/auth";
import { AppError } from "../../utils/errors";

export const usersRouter = Router();

usersRouter.use(authenticate, authorize("owner"));

interface DbUserRow {
  id: string;
  username: string;
  name: string;
  role: string;
  is_active: number;
  created_at: string;
}

function formatUser(row: DbUserRow) {
  return {
    id: row.id,
    username: row.username,
    name: row.name,
    role: row.role,
    isActive: Boolean(row.is_active),
    is_active: row.is_active,
    createdAt: row.created_at,
  };
}

const createUserSchema = Joi.object({
  username: Joi.string().trim().min(3).max(50).required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().trim().min(1).max(100).required(),
  role: Joi.string().valid("owner", "kasir", "dapur").required(),
});

const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(1).max(100).required(),
  role: Joi.string().valid("owner", "kasir", "dapur").required(),
  isActive: Joi.boolean().optional(),
  password: Joi.string().min(6).allow("", null).optional(),
});

const statusSchema = Joi.object({
  isActive: Joi.boolean().required(),
});

usersRouter.get("/", (_req: AuthenticatedRequest, res: Response, next) => {
  try {
    const db = getDb();
    const rows = db
      .query<DbUserRow, []>(
        "SELECT id, username, name, role, is_active, created_at FROM users ORDER BY created_at DESC",
      )
      .all();
    res.json({ users: rows.map(formatUser) });
  } catch (err) {
    next(err);
  }
});

usersRouter.post("/", async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const { error, value } = createUserSchema.validate(req.body, { abortEarly: false });
    if (error) {
      throw new AppError(error.details.map((d) => d.message).join(", "), 400, "VALIDATION_ERROR");
    }

    const db = getDb();
    const existing = db
      .query<{ id: string }, [string]>("SELECT id FROM users WHERE username = ?")
      .get(value.username);

    if (existing) {
      throw new AppError("Username sudah digunakan", 409, "DUPLICATE_USERNAME");
    }

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const passwordHash = await bcrypt.hash(value.password, 10);

    db.prepare(
      "INSERT INTO users (id, username, password_hash, name, role, is_active, created_at) VALUES (?, ?, ?, ?, ?, 1, ?)",
    ).run(id, value.username, passwordHash, value.name, value.role, now);

    const created = db
      .query<DbUserRow, [string]>(
        "SELECT id, username, name, role, is_active, created_at FROM users WHERE id = ?",
      )
      .get(id);

    res.status(201).json({ user: created ? formatUser(created) : null });
  } catch (err) {
    next(err);
  }
});

usersRouter.put("/:id", async (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const { error, value } = updateUserSchema.validate(req.body, { abortEarly: false });
    if (error) {
      throw new AppError(error.details.map((d) => d.message).join(", "), 400, "VALIDATION_ERROR");
    }

    const db = getDb();
    const target = db
      .query<DbUserRow, [string]>(
        "SELECT id, username, name, role, is_active, created_at FROM users WHERE id = ?",
      )
      .get(req.params.id);

    if (!target) {
      throw new AppError("User tidak ditemukan", 404, "NOT_FOUND");
    }

    if (value.isActive === false && req.user?.id === req.params.id) {
      throw new AppError("Tidak dapat menonaktifkan akun sendiri", 400, "SELF_DEACTIVATE_FORBIDDEN");
    }

    const isActiveInt =
      value.isActive !== undefined ? (value.isActive ? 1 : 0) : target.is_active;

    if (value.password && value.password.trim().length > 0) {
      const passwordHash = await bcrypt.hash(value.password, 10);
      db.prepare(
        "UPDATE users SET name = ?, role = ?, is_active = ?, password_hash = ? WHERE id = ?",
      ).run(value.name, value.role, isActiveInt, passwordHash, req.params.id);
    } else {
      db.prepare(
        "UPDATE users SET name = ?, role = ?, is_active = ? WHERE id = ?",
      ).run(value.name, value.role, isActiveInt, req.params.id);
    }

    const updated = db
      .query<DbUserRow, [string]>(
        "SELECT id, username, name, role, is_active, created_at FROM users WHERE id = ?",
      )
      .get(req.params.id);

    res.json({ user: updated ? formatUser(updated) : null });
  } catch (err) {
    next(err);
  }
});

usersRouter.patch("/:id/status", (req: AuthenticatedRequest, res: Response, next) => {
  try {
    const { error, value } = statusSchema.validate(req.body, { abortEarly: false });
    if (error) {
      throw new AppError(error.details.map((d) => d.message).join(", "), 400, "VALIDATION_ERROR");
    }

    if (value.isActive === false && req.user?.id === req.params.id) {
      throw new AppError("Tidak dapat menonaktifkan akun sendiri", 400, "SELF_DEACTIVATE_FORBIDDEN");
    }

    const db = getDb();
    const target = db
      .query<{ id: string }, [string]>("SELECT id FROM users WHERE id = ?")
      .get(req.params.id);

    if (!target) {
      throw new AppError("User tidak ditemukan", 404, "NOT_FOUND");
    }

    db.prepare("UPDATE users SET is_active = ? WHERE id = ?").run(
      value.isActive ? 1 : 0,
      req.params.id,
    );

    const updated = db
      .query<DbUserRow, [string]>(
        "SELECT id, username, name, role, is_active, created_at FROM users WHERE id = ?",
      )
      .get(req.params.id);

    res.json({ user: updated ? formatUser(updated) : null });
  } catch (err) {
    next(err);
  }
});

usersRouter.delete("/:id", (req: AuthenticatedRequest, res: Response, next) => {
  try {
    if (req.user?.id === req.params.id) {
      throw new AppError("Tidak dapat menghapus akun sendiri", 400, "SELF_DELETE_FORBIDDEN");
    }

    const db = getDb();
    const target = db
      .query<{ id: string }, [string]>("SELECT id FROM users WHERE id = ?")
      .get(req.params.id);

    if (!target) {
      throw new AppError("User tidak ditemukan", 404, "NOT_FOUND");
    }

    const usedInOrders = db
      .query<{ count: number }, [string]>(
        "SELECT COUNT(*) as count FROM orders WHERE created_by = ?",
      )
      .get(req.params.id);

    if (usedInOrders && usedInOrders.count > 0) {
      throw new AppError(
        "User sudah tercatat pada data pesanan. Silakan nonaktifkan akun (is_active = 0) sebagai gantinya.",
        409,
        "USER_IN_USE",
      );
    }

    db.prepare("DELETE FROM users WHERE id = ?").run(req.params.id);
    res.json({ message: "User berhasil dihapus" });
  } catch (err) {
    next(err);
  }
});
