import "dotenv/config";
import express from "express";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import groupRoutes from "./routes/groupRoutes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.get("/", (req, res) => {
  res.send("this is server page");
});

app.use("/api/auth", authRoutes);
app.use("/api/group", groupRoutes);

export default app;
