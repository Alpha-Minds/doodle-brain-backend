import bcrypt from "bcrypt";
import { userModel } from "../models/user.model.js";
import { ApiError } from "../lib/api.error.js";
import jwt from "jsonwebtoken";
export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) throw ApiError("Bad request", 400);

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await userModel.create({
    name,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign({ userId: newUser._id }, process.env.AUTH_SECRET, {
    expiresIn: "30d",
  });

  res.json({ token, user: newUser });
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) throw ApiError("Bad request", 400);

  const user = await userModel.findOne({ email });
  if (!user) throw ApiError("the email or password are wrong", 401);

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw ApiError("the email or password are wrong", 401);

  const token = jwt.sign({ userId: user._id }, process.env.AUTH_SECRET, {
    expiresIn: "30d",
  });
  res.json({ token, user: user });
}
