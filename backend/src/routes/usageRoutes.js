const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const { getUsageStats } = require("../controllers/usageController");

router.get("/usage/:apiId", getUsageStats);
router.get("/:apiId", authMiddleware, getUsageStats);

router.get("/usage/:apiId", authMiddleware, getUsageStats);

module.exports = router;