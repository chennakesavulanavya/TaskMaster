import User from "../models/User.js";

export const listUsers = async (req, res) => {
  const { page = 1, limit = 10, sortBy = "createdAt", order = "desc" } = req.query;
  const skip = (Number(page) - 1) * Number(limit);
  const total = await User.countDocuments();
  const users = await User.find().sort({ [sortBy]: order === "desc" ? -1 : 1 }).skip(skip).limit(Number(limit)).select("-password");
  res.json({ data: users, page: Number(page), total });
};

export const getUser = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  // allow self access or admin
  if (req.user.role !== "admin" && req.user._id.toString() !== user._id.toString()) {
    return res.status(403).json({ message: "Forbidden" });
  }
  res.json(user);
};

export const createUser = async (req, res) => {
  const { email, password, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already in use" });
  const user = await User.create({ email, password, role: role || "user" });
  res.status(201).json({ id: user._id, email: user.email, role: user.role });
};

export const updateUser = async (req, res) => {
  const { email, password, role } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  user.email = email ?? user.email;
  if (password) user.password = password;
  user.role = role ?? user.role;
  await user.save();
  res.json({ id: user._id, email: user.email, role: user.role });
};

export const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  await user.deleteOne();
  res.json({ message: "User deleted" });
};
