import { create } from "../controllers/group.controller.js";
import express from "express";
import {
  verifyToken,
  verifyActiveUser,
} from "../middlewares/auth.middleware.js";

const routes = express.Router();

routes.post("/create", verifyToken, verifyActiveUser, create);

export default routes;
