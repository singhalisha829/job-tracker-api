import { Router } from "express";
import authenticate from "../middleware/auth.js";
import { validate, validateParams } from "../middleware/validate.js";
import { paramsIdSchema } from "../schemas/application.schema.js";
import {
  deleteInterview,
  editInterviewRound,
} from "../controllers/interview.controllers.js";
import { editInterviewSchema } from "../schemas/interview.schema.js";

const router = Router();
router.patch(
  "/:id",
  authenticate,
  validateParams(paramsIdSchema),
  validate(editInterviewSchema),
  editInterviewRound,
);
router.delete(
  "/:id",
  authenticate,
  validateParams(paramsIdSchema),
  deleteInterview,
);

export default router;
