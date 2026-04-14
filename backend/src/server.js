import "dotenv/config";
import express from "express";
import cors from "cors";

import projectRoutes from "./routes/projectRoutes.js";
import requirementRoutes from "./routes/requirementRoutes.js";
import scenarioRoutes from "./routes/scenarioRoutes.js";
import testExecutionRoutes from "./routes/testExecutionRoutes.js";
import bugRoutes from "./routes/bugRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("QA Test Manager API rodando");
});

app.use("/projects", projectRoutes);
app.use("/requirements", requirementRoutes);
app.use("/scenarios", scenarioRoutes);
app.use("/test-executions", testExecutionRoutes);
app.use("/bugs", bugRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});