import express from "express";
import {
  getScenarios,
  getScenarioById,
  getScenarioExecutions,
  createScenario,
  updateScenario,
  deleteScenario,
} from "../controllers/scenarioController.js";

const router = express.Router();

router.get("/", getScenarios);
router.get("/:id", getScenarioById);
router.post("/", createScenario);
router.put("/:id", updateScenario);
router.delete("/:id", deleteScenario);
router.get("/:id/executions", getScenarioExecutions);

export default router;