const axios = require("axios");
const bcrypt = require("bcryptjs");

const Api = require("../models/Api");
const ApiKey = require("../models/ApiKey");
const UsageLog = require("../models/UsageLog");

exports.handleGateway = async (req, res) => {
  const start = Date.now();

  try {
    // =========================
    // 1. GET API KEY FROM HEADER
    // =========================
    const apiKey = req.headers["x-api-key"];

    if (!apiKey) {
      return res.status(401).json({ message: "API key missing" });
    }

    // =========================
    // 2. VALIDATE API KEY (HASHED)
    // =========================
    const keys = await ApiKey.find({ status: "active" });

    let keyData = null;

    for (let k of keys) {
      const isMatch = await bcrypt.compare(apiKey, k.key);
      if (isMatch) {
        keyData = k;
        break;
      }
    }

    if (!keyData) {
      return res.status(403).json({ message: "Invalid API key" });
    }

    // =========================
    // 3. FETCH API
    // =========================
    const api = await Api.findById(req.params.apiId);

    if (!api) {
      return res.status(404).json({ message: "API not found" });
    }

    // =========================
    // 4. ENSURE KEY BELONGS TO API
    // =========================
    if (keyData.apiId.toString() !== api._id.toString()) {
      return res.status(403).json({ message: "API key does not belong to this API" });
    }

    // =========================
    // 5. QUOTA CHECK
    // =========================
    const requestCount = await UsageLog.countDocuments({
      apiId: api._id,
    });

    const FREE_LIMIT = 1000;

    if (requestCount >= FREE_LIMIT) {
      return res.status(403).json({
        message: "Free limit exceeded. Upgrade plan 🚀",
      });
    }

    // =========================
    // 6. BUILD TARGET URL
    // =========================
    const fullPath = req.originalUrl;
    const basePath = `/gateway/${req.params.apiId}/`;

    let endpoint = fullPath.replace(basePath, "");

    // handle case: /gateway/:apiId (no extra path)
    if (!endpoint || endpoint === req.params.apiId) {
      endpoint = "";
    }

    const cleanBaseUrl = api.baseUrl.replace(/\/$/, "");

    const targetUrl = endpoint
      ? `${cleanBaseUrl}/${endpoint}`
      : cleanBaseUrl;

    console.log("Target URL:", targetUrl);

    // =========================
    // 7. FORWARD REQUEST
    // =========================
    const response = await axios({
      method: req.method,
      url: targetUrl,
      headers: {
        "Content-Type": "application/json",
      },
      data: req.body,
    });

    const latency = Date.now() - start;

    // =========================
    // 8. LOG SUCCESS
    // =========================
    await UsageLog.create({
      apiId: api._id,
      apiKey: apiKey, // (optional: hash later)
      endpoint: endpoint,
      method: req.method,
      status: response.status,
      latency,
    });

    return res.status(response.status).json(response.data);

  } catch (error) {
    const latency = Date.now() - start;

    console.error("Gateway Error:", error.message);

    // =========================
    // 9. LOG FAILURE
    // =========================
    await UsageLog.create({
      apiId: req.params.apiId,
      apiKey: req.headers["x-api-key"] || "unknown",
      endpoint: req.originalUrl,
      method: req.method,
      status: 500,
      latency,
    });

    return res.status(500).json({
      message: "Gateway Error",
    });
  }
};
