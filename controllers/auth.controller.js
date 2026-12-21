import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "all fields are required" });
    }
    const foundedUser = await User.findOne({ email });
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
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );
    res.cookie("token", token);

    return res.status(200).json({ message: "login successfully" });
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

    const userExist = await User.findOne({ email });

    if (userExist) {
      return res
        .status(409)
        .json({ message: "user with this email already exist" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await User.create({
      name,
      email,
      hashedPassword,
    });

    if (!createdUser) {
      return res
        .status(503)
        .json({ message: "failed to creat user due to server error" });
    }

    const token = jwt.sign(
      {
        id: createdUser._id,
        name: createdUser.name,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", token);

    return res.status(201).json({ message: "you registred successfully" });
  } catch (error) {
    console.log("server error:", error);
    return res.status(500).json({ message: "server error" });
  }
};
