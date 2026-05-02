const express = require("express");
const router = express.Router();

const { handleGateway } = require("../controllers/gatewayController");

// Use middleware style
router.use("/gateway/:apiId", handleGateway);

module.exports = router;