const User = require('../models/User');
const Task = require('../models/Task');

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').lean();
    const usersWithStats = await Promise.all(
      users.map(async (u) => {
        const taskCount = await Task.countDocuments({ user: u._id });
        const completedCount = await Task.countDocuments({ user: u._id, status: 'completed' });
        return { ...u, taskCount, completedCount };
      })
    );
    res.json(usersWithStats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ status: 'completed' });
    const pendingTasks = await Task.countDocuments({ status: 'pending' });
    const inProgressTasks = await Task.countDocuments({ status: 'in-progress' });

    res.json({ totalUsers, totalTasks, completedTasks, pendingTasks, inProgressTasks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.params.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
