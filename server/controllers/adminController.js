import User from '../models/User.js';
import Project from '../models/Project.js';
import Class from '../models/Class.js';
import Order from '../models/Order.js';

// @route GET /api/admin/stats
const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const totalProjects = await Project.countDocuments({});
    const totalClasses = await Class.countDocuments({});
    const totalOrders = await Order.countDocuments({});

    res.json({
      totalUsers,
      totalProjects,
      totalClasses,
      totalOrders
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Projects CRUD ---
const createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({});
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Classes CRUD ---
const createClass = async (req, res) => {
  try {
    const newClass = await Class.create(req.body);
    res.status(201).json(newClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getClasses = async (req, res) => {
  try {
    const classes = await Class.find({});
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Orders ---
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate('userId', 'fullName email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  getStats,
  createProject,
  getProjects,
  updateProject,
  deleteProject,
  createClass,
  getClasses,
  getAllOrders,
  updateOrderStatus
};
