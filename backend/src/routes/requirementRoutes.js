import express from "express";
import {
  getRequirements,
  getRequirementById,
  getRequirementScenarios,
  createRequirement,
  updateRequirement,
  deleteRequirement,
} from "../controllers/requirementController.js";

const router = express.Router();

router.get("/", getRequirements);
router.get("/:id", getRequirementById);
router.post("/", createRequirement);
router.put("/:id", updateRequirement);
router.delete("/:id", deleteRequirement);
router.get("/:id/scenarios", getRequirementScenarios);

export default router;