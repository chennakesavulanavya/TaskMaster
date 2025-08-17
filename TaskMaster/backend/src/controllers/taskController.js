import Task from "../models/Task.js";
import User from "../models/User.js";
import eventBus from "../utils/eventBus.js";

const canAccess = (user, task) => user.role === "admin" || task.createdBy.toString() === user._id.toString();

export const createTask = async (req, res) => {
  const { title, description, status, priority, dueDate, assignedTo } = req.body;
  const attachments = (req.files || []).map(f => ({
    filename: f.filename,
    originalName: f.originalname,
    mimetype: f.mimetype,
    size: f.size,
    path: f.path
  }));
  if (attachments.length > 3) return res.status(400).json({ message: "Max 3 attachments" });

  const task = await Task.create({
    title, description, status, priority, dueDate, assignedTo,
    createdBy: req.user._id, attachments
  });
  eventBus.emit("tasksChanged", { type: "created", taskId: task._id });
  res.status(201).json(task);
};

export const listTasks = async (req, res) => {
  const { status, priority, dueFrom, dueTo, sortBy = "createdAt", order = "desc", page = 1, limit = 10, q } = req.query;
  const filter = {};
  if (req.user.role !== "admin") filter.createdBy = req.user._id;
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (dueFrom || dueTo) filter.dueDate = {};
  if (dueFrom) filter.dueDate.$gte = new Date(dueFrom);
  if (dueTo) filter.dueDate.$lte = new Date(dueTo);
  if (q) filter.title = { $regex: q, $options: "i" };

  const skip = (Number(page) - 1) * Number(limit);
  const total = await Task.countDocuments(filter);
  const tasks = await Task.find(filter)
    .populate("assignedTo", "email role")
    .sort({ [sortBy]: order === "desc" ? -1 : 1 })
    .skip(skip).limit(Number(limit));

  res.json({ data: tasks, page: Number(page), total });
};

export const getTask = async (req, res) => {
  const task = await Task.findById(req.params.id).populate("assignedTo", "email role");
  if (!task) return res.status(404).json({ message: "Task not found" });
  if (!canAccess(req.user, task)) return res.status(403).json({ message: "Forbidden" });
  res.json(task);
};

export const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  if (!canAccess(req.user, task)) return res.status(403).json({ message: "Forbidden" });

  const { title, description, status, priority, dueDate, assignedTo } = req.body;
  task.title = title ?? task.title;
  task.description = description ?? task.description;
  task.status = status ?? task.status;
  task.priority = priority ?? task.priority;
  task.dueDate = dueDate ?? task.dueDate;
  task.assignedTo = assignedTo ?? task.assignedTo;

  // attachments
  const newFiles = (req.files || []).map(f => ({
    filename: f.filename,
    originalName: f.originalname,
    mimetype: f.mimetype,
    size: f.size,
    path: f.path
  }));
  if (task.attachments.length + newFiles.length > 3) {
    return res.status(400).json({ message: "Max 3 attachments" });
  }
  task.attachments.push(...newFiles);

  await task.save();
  eventBus.emit("tasksChanged", { type: "updated", taskId: task._id });
  res.json(task);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  if (!canAccess(req.user, task)) return res.status(403).json({ message: "Forbidden" });
  await task.deleteOne();
  eventBus.emit("tasksChanged", { type: "deleted", taskId: task._id });
  res.json({ message: "Task deleted" });
};

export const removeAttachment = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  if (!canAccess(req.user, task)) return res.status(403).json({ message: "Forbidden" });
  const { filename } = req.params;
  task.attachments = task.attachments.filter(a => a.filename != filename);
  await task.save();
  eventBus.emit("tasksChanged", { type: "attachmentRemoved", taskId: task._id });
  res.json(task);
};
