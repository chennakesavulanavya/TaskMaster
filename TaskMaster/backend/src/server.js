import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import http from "http";
import { Server as SocketIOServer } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

import { connectDB } from "./config/db.js";
import { protect } from "./middleware/auth.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import taskRoutes from "./routes/tasks.js";
import docsRoutes from "./routes/docs.js";
import eventBus from "./utils/eventBus.js";
import swaggerUi from "swagger-ui-express";
import swaggerJson from "./swagger.json" assert { type: "json" };
import { console } from "inspector";

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, { cors: { origin: process.env.CLIENT_URL?.split(',') || "*"} });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || "*", credentials: true }));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 1000 });
app.use(limiter);

await connectDB(process.env.MONGO_URI);

const uploadDir = process.env.UPLOAD_DIR || "uploads";
app.use(`/${uploadDir}`, express.static(path.join(__dirname, "..", uploadDir)));

app.get("/", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", protect, userRoutes);
app.use("/api/tasks", protect, taskRoutes);
app.use("/api/docs", protect, docsRoutes);

app.use("/api/docs-json", (req, res) => res.json(swaggerJson));
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerJson));

app.use(notFound);
app.use(errorHandler);

// Socket.IO broadcast on task changes
eventBus.on("tasksChanged", (payload) => {
  io.emit("tasks:updated", payload);
});

io.on("connection", (socket) => {
  console.log("Socket connected", socket.id);
  socket.on("disconnect", () => console.log("Socket disconnected", socket.id));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
