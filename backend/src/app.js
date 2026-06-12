import express from "express";
import meetingRoutes from "./routes/meetingRoutes.js";
import analysisRoutes from "./routes/analysisRoutes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});
app.get("/meeting", (req, res) => {
  res.send("Meeting Route");
});

app.use("/api/meetings",meetingRoutes);

app.use("/api/analysis", analysisRoutes);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

export default app;