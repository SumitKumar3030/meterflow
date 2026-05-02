const Api = require("../models/Api");
const ApiKey = require("../models/ApiKey");
const generateApiKey = require("../utils/generateApiKey");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");

exports.createApi = async (req, res) => {
  try {
    const { name, baseUrl } = req.body;

    if (!name || !baseUrl) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const api = await Api.create({
      name,
      baseUrl,
      userId: req.user.id, // 🔥 linked to logged user
    });

    const rawKey = generateApiKey(); // send to user

    const hashedKey = await bcrypt.hash(rawKey, 10);

    const apiKey = await ApiKey.create({
      key: hashedKey,
      apiId: api._id,
    });

    res.status(201).json({
      message: "API created successfully 🚀",
      api,
      apiKey: rawKey, // send plain key only once
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
