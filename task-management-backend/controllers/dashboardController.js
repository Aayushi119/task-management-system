
import Task from "../models/Task.js";

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const totalTasks = await Task.countDocuments({
      user: userId
    });

    const completedTasks = await Task.countDocuments({
      user: userId,
      status: "Completed"
    });

    const pendingTasks = await Task.countDocuments({
      user: userId,
      status: "Pending"
    });

    const inProgressTasks = await Task.countDocuments({
      user: userId,
      status: "In Progress"
    });

    const overdueTasks = await Task.countDocuments({
      user: userId,
      status: { $ne: "Completed" },
      dueDate: { $lt: today, $ne: null }
    });

    const recentTasks = await Task.find({
      user: userId
    })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      statistics: {
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        overdueTasks
      },
      recentTasks
    });

  } catch (error) {
    res.status(500).json({
      message: "Dashboard loading failed",
      error: error.message
    });
  }
};
