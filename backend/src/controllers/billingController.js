const mongoose = require("mongoose");
const UsageLog = require("../models/UsageLog");
const Api = require("../models/Api");

exports.getBilling = async (req, res) => {
  try {
    const { apiId } = req.params;

    const result = await UsageLog.aggregate([
      {
        $match: {
          apiId: new mongoose.Types.ObjectId(apiId),
        },
      },
      {
        $group: {
          _id: "$apiId",
          totalRequests: { $sum: 1 },
        },
      },
    ]);

    const api = await Api.findById(req.params.apiId);

    if (!api) {
      return res.status(404).json({ message: "API not found" });
    }

    // 🔥 OWNER CHECK
    if (api.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const totalRequests = result[0]?.totalRequests || 0;

    // 💰 Pricing Logic
    const freeLimit = 1000;
    const pricePer100 = 0.5;

    let billableRequests = Math.max(0, totalRequests - freeLimit);
    let amount = (billableRequests / 100) * pricePer100;

    res.json({
      totalRequests,
      freeLimit,
      billableRequests,
      amount: amount.toFixed(2),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Billing Error" });
  }
};
