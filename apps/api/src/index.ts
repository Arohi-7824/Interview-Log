import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { mountRoutes } from "./routes";
import { errorHandler } from "./middleware/error.middleware";

dotenv.config();

const app = express();
const PORT = process.env.PORT ?? 8080;

app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://interview-log-web.vercel.app",
  ],
  credentials: true,
}));
app.use(express.json({ limit: "10mb" }));

mountRoutes(app);

app.get("/health", (_, res) => res.json({ status: "ok" }));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
