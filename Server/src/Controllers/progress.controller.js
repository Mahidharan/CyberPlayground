import  Progress  from "../Models/progress.model.js";

export const submitProgress = async (req, res) => {
  const { userId, module, result } = req.body;

  let score = 0;
  if (result === "safe") score = 10;
  if (result === "risky") score = 5;

  const progress = await Progress.findOneAndUpdate(
    { user: userId, module },
    {
      completed: true,
      score,
    },
    { upsert: true, new: true },
  );

  res.status(200).json({
    success: true,
    message: "Progress saved",
    progress,
  });
};

// Student scorecard
export const getMyProgress = async (req, res) => {
  const { userId } = req.params;

  const progress = await Progress.find({ user: userId });

  const totalScore = progress.reduce((sum, p) => sum + p.score, 0);

  res.json({
    totalScore,
    modulesCompleted: progress.length,
    progress,
  });
};

// Admin leaderboard
export const leaderboard = async (req, res) => {
  const data = await Progress.aggregate([
    {
      $group: {
        _id: "$user",
        totalScore: { $sum: "$score" },
        modulesCompleted: { $sum: 1 },
      },
    },
    { $sort: { totalScore: -1 } },
    { $limit: 10 },
  ]);

  res.json(data);
};
