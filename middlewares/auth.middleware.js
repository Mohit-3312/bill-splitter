import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const verifyToken = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res
        .status(401)
        .json({ message: "token did not found please login first" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    console.log("server error:", error);
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res
        .status(401)
        .json({ message: "invalid or expired token, please login again" });
    }
    return res.status(500).json({ message: "server error" });
  }
};

export const verifyActiveUser = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "invalid token try later" });
    }
    const foundedUser = await User.findById(userId).select("-hashedPassword");

    if (!foundedUser) {
      return res
        .status(401)
        .json({ message: "token is not valid please login again" });
    }

    req.user = foundedUser;
    next();
  } catch (error) {
    console.log("server error", error);

    return res.status(500).json({ message: "server error" });
  }
};
