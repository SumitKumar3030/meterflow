const Api = require("../models/Api");
const UsageLog = require("../models/UsageLog");
const mongoose = require("mongoose");

exports.getUsageStats = async (req, res) => {
  try {
    const { apiId } = req.params;

    // 🔐 Check if API belongs to logged-in user
    const api = await Api.findById(req.params.apiId);

    if (!api) {
      return res.status(404).json({ message: "API not found" });
    }

    // 🔥 OWNER CHECK
    if (api.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // 📊 Aggregate usage
    const stats = await UsageLog.aggregate([
      { $match: { apiId: new mongoose.Types.ObjectId(apiId) } },
      {
        $group: {
          _id: "$apiId",
          totalRequests: { $sum: 1 },
          success: {
            $sum: { $cond: [{ $lt: ["$status", 400] }, 1, 0] },
          },
          failed: {
            $sum: { $cond: [{ $gte: ["$status", 400] }, 1, 0] },
          },
          avgLatency: { $avg: "$latency" },
        },
      },
    ]);

    res.json(stats[0] || {});
  } catch (error) {
    res.status(500).json({ message: "Error fetching usage stats" });
  }
};
