import { createApp } from "./app";
import { getDb } from "./db/database";

const port = Number(process.env.PORT ?? 3001);
const host = process.env.HOST ?? "0.0.0.0";

// Inisialisasi SQLite & migrasi/seed sebelum menerima request
getDb();

const app = createApp();

app.listen(port, host, () => {
  console.log(`Server running at http://${host}:${port}`);
});
