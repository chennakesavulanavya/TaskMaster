import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res) => {
  const { email, password, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already in use" });
  const user = await User.create({ email, password, role: role || "user" });
  const token = generateToken(user);
  res.status(201).json({ token, user: { id: user._id, email: user.email, role: user.role } });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });
  const match = await user.matchPassword(password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });
  const token = generateToken(user);
  res.json({ token, user: { id: user._id, email: user.email, role: user.role } });
};
