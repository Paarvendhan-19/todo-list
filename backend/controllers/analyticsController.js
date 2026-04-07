const Task = require('../models/Task');

exports.getAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;
    const tasks = await Task.find({ user: userId });
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;

    // Completion rate
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Missed deadlines
    const now = new Date();
    const missedDeadlines = tasks.filter(
      t => t.deadline && new Date(t.deadline) < now && t.status !== 'completed'
    ).length;

    // Most productive hour (from completedAt)
    const hourBuckets = new Array(24).fill(0);
    tasks.forEach(t => {
      if (t.completedAt) {
        hourBuckets[new Date(t.completedAt).getHours()]++;
      }
    });
    const maxCount = Math.max(...hourBuckets);
    const productiveHour = maxCount > 0 ? hourBuckets.indexOf(maxCount) : null;

    // Priority distribution
    const priorityDist = { low: 0, medium: 0, high: 0 };
    tasks.forEach(t => { priorityDist[t.priority]++; });

    // Last 7 days completed
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const recentCompleted = tasks.filter(
      t => t.completedAt && new Date(t.completedAt) >= sevenDaysAgo
    ).length;

    res.json({
      total,
      completed,
      pending,
      inProgress,
      completionRate,
      missedDeadlines,
      productiveHour,
      priorityDist,
      recentCompleted,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
