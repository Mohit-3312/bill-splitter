import express from "express";
import "dotenv/config";
import routes from "./routes/authRoutes.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("this is server page");
});

app.use("/api/auth", routes);

export default app;
