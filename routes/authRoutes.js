import {
  login,
  register,
  getMe,
  logout,
} from "../controllers/auth.controller.js";
import express from "express";
import {
  verifyToken,
  verifyActiveUser,
} from "../middlewares/auth.middleware.js";

const routes = express.Router();

routes.post("/login", login);

routes.post("/register", register);

routes.post("/logout", logout);

routes.get("/me", verifyToken, verifyActiveUser, getMe);

export default routes;
