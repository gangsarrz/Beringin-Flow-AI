import cors from "cors";
import express, { type Request, type Response } from "express";
import helmet from "helmet";

const app = express();

const port = Number(process.env.PORT ?? 3001);
const host = process.env.HOST ?? "0.0.0.0";
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:3000";

app.use(helmet());
app.use(
  cors({
    origin: corsOrigin,
  }),
);
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "beringin-flow-backend",
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, host, () => {
  console.log(`Server running at http://${host}:${port}`);
});
