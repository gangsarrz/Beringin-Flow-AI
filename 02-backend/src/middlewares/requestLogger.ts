import type { NextFunction, Request, Response } from "express";

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = performance.now();

  res.on("finish", () => {
    const path = req.originalUrl || req.url;

    // Hindari spam log dari Docker healthcheck setiap 30 detik kecuali jika error
    if (
      (path === "/health" || path === "/api/v1/health") &&
      res.statusCode < 400
    ) {
      return;
    }

    const durationMs = Math.round((performance.now() - start) * 10) / 10;
    const timestamp = new Date().toISOString();
    const level =
      res.statusCode >= 500 ? "ERROR" : res.statusCode >= 400 ? "WARN" : "INFO";

    console.log(
      `[${timestamp}] [${level}] ${req.method} ${path} -> ${res.statusCode} (${durationMs}ms)`,
    );
  });

  next();
}
