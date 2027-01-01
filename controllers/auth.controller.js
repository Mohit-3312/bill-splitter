import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

const cookieOption = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "all fields are required" });
    }
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "next time buddy" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const foundedUser = await User.findOne({ email: normalizedEmail });
    if (!foundedUser) {
      return res.status(401).json({ message: "invalid email or password" });
    }
    const isPasswordMatch = await bcrypt.compare(
      password,
      foundedUser.hashedPassword,
    );
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "invalid email or password" });
    }

    const token = jwt.sign(
      {
        id: foundedUser._id,
        name: foundedUser.name,
        email: foundedUser.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );
    res.cookie("token", token, cookieOption);

    return res.status(200).json({
      message: "login successfully",
      user: {
        id: foundedUser._id,
        name: foundedUser.name,
        email: foundedUser.email,
      },
    });
  } catch (error) {
    console.log("server error:", error);
    return res.status(500).json({ message: "server error" });
  }
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "all fields are required" });
    }
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({ message: "next time buddy" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const userExist = await User.findOne({ email: normalizedEmail });

    if (userExist) {
      return res
        .status(409)
        .json({ message: "user with this email already exist" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await User.create({
      name,
      email: normalizedEmail,
      hashedPassword,
    });

    const token = jwt.sign(
      {
        id: createdUser._id,
        name: createdUser.name,
        email: createdUser.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", token, cookieOption);

    return res.status(201).json({
      message: "you registred successfully",
      user: {
        id: createdUser._id,
        name: createdUser.name,
        email: createdUser.email,
      },
    });
  } catch (error) {
    console.log("server error:", error);
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: "user with this email already exist" });
    }
    return res.status(500).json({ message: "server error" });
  }
};

export const logout = (req, res) => {
  const { maxAge, ...clearCookieOptions } = cookieOption;
  res.clearCookie("token", clearCookieOptions);
  return res.status(200).json({ message: "logout done" });
};

export const getMe = async (req, res) => {
  const user = req.user;
  if (!user) {
    return res.status(401).json({ message: "user not found" });
  }
  return res.status(200).json({ message: "user found", user });
};
