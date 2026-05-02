const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");


const { getBilling } = require("../controllers/billingController");

router.get("/billing/:apiId", getBilling);

module.exports = router;