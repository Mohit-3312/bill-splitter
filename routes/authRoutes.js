import { login, register } from "../controllers/auth.controller.js";
import express from "express";

const routes = express.Router();

routes.post("/login", login);

routes.post("/register", register);

export default routes;
