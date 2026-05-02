const express = require("express");
const router = express.Router();
const { createApi } = require("../controllers/apiController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/create-api", authMiddleware, createApi);

module.exports = router;

