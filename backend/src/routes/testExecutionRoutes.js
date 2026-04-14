import express from "express";
import {
  getTestExecutions,
  getTestExecutionById,
  createTestExecution,
  updateTestExecution,
  deleteTestExecution,
} from "../controllers/testExecutionController.js";

const router = express.Router();

router.get("/", getTestExecutions);
router.get("/:id", getTestExecutionById);
router.post("/", createTestExecution);
router.put("/:id", updateTestExecution);
router.delete("/:id", deleteTestExecution);

export default router;