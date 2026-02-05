import { User } from "../Models/User.model.js";
import Progress from "../Models/progress.model.js";

/**
 * GET all students
 */
export const getAllStudents = async (req, res) => {
  const students = await User.find({ role: "student" }).select("-password");

  res.status(200).json({
    success: true,
    count: students.length,
    students,
  });
};

/**
 * GET progress of one student
 */
export const getStudentProgress = async (req, res) => {
  const { studentId } = req.params;

  const progress = await Progress.find({ user: studentId });

  const totalScore = progress.reduce((sum, p) => sum + p.score, 0);

  res.status(200).json({
    success: true,
    totalScore,
    modulesCompleted: progress.length,
    progress,
  });
};

/**
 * GET leaderboard (top students)
 */
export const getLeaderboard = async (req, res) => {
  const leaderboard = await Progress.aggregate([
    {
      $group: {
        _id: "$user",
        totalScore: { $sum: "$score" },
        modulesCompleted: { $sum: 1 },
      },
    },
    { $sort: { totalScore: -1 } },
    { $limit: 10 },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    {
      $project: {
        _id: 0,
        userId: "$user._id",
        name: "$user.name",
        email: "$user.email",
        totalScore: 1,
        modulesCompleted: 1,
      },
    },
  ]);

  res.status(200).json({
    success: true,
    leaderboard,
  });
};
