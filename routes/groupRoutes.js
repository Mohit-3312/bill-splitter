import {
  create,
  getGroups,
  getGroup,
} from "../controllers/group.controller.js";
import express from "express";
import {
  verifyToken,
  verifyActiveUser,
} from "../middlewares/auth.middleware.js";

const routes = express.Router();

routes.post("/create", verifyToken, verifyActiveUser, create);
routes.get("/getgroups", verifyToken, verifyActiveUser, getGroups);
routes.get("/:groupId", verifyToken, verifyActiveUser, getGroup);

export default routes;
