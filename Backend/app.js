// The Express app (no listening here, so tests can import it).
const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/user.routes");
const auditRoutes = require("./routes/audit.routes");
const { notFound, errorHandler } = require("./middleware/error.middleware");

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
  res.status(200).json({ message: "Backend is working" });
});

app.use("/api/users", userRoutes);
app.use("/api/audit-logs", auditRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
