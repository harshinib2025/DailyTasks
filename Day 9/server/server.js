import "dotenv/config";
import cors from "cors";
import express from "express";
import chatRoutes from "./routes/chatRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "64kb" }));

app.get("/api/health", (req, res) => res.json({ success: true, status: "ok" }));
app.use("/api/ai", chatRoutes);
app.use((req, res) => res.status(404).json({ success: false, error: "Endpoint not found." }));
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Nexa AI server listening on http://localhost:${port}`);
});
