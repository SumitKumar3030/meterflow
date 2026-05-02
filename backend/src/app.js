const express = require("express");
const cors = require("cors");
const testRoutes = require("./routes/testRoutes");
const apiRoutes = require("./routes/apiRoutes");
const gatewayRoutes = require("./routes/gatewayRoutes");
const usageRoutes = require("./routes/usageRoutes");
const billingRoutes = require("./routes/billingRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", testRoutes);
app.use("/api", apiRoutes);
app.use("/", gatewayRoutes);
app.use("/api", usageRoutes);
app.use("/api", billingRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("MeterFlow API Running 🚀");
});

module.exports = app;
