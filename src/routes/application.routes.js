import { Router } from "express";
import {
  validate,
  validateParams,
  validateQuery,
} from "../middleware/validate.js";
import {
  addAplicationSchema,
  paramsIdSchema,
  editApplicationSchema,
  paginationSchema,
} from "../schemas/application.schema.js";
import {
  addApplication,
  deleteApplicationById,
  editApplicationById,
  getApplicationById,
  getApplications,
} from "../controllers/application.controllers.js";
import authenticate from "../middleware/auth.js";
import { addInterviewSchema } from "../schemas/interview.schema.js";
import {
  addInterviewRound,
  fetchInterviewRounds,
} from "../controllers/interview.controllers.js";
import { addNoteSchema } from "../schemas/note.schema.js";
import {
  addApplicationNote,
  fetchNotes,
} from "../controllers/note.controller.js";

const router = Router();
router.get("/", authenticate, validateQuery(paginationSchema), getApplications);
router.post("/", authenticate, validate(addAplicationSchema), addApplication);
router.get(
  "/:id",
  authenticate,
  validateParams(paramsIdSchema),
  getApplicationById,
);
router.patch(
  "/:id",
  authenticate,
  validateParams(paramsIdSchema),
  validate(editApplicationSchema),
  editApplicationById,
);
router.delete(
  "/:id",
  authenticate,
  validateParams(paramsIdSchema),
  deleteApplicationById,
);
router.post(
  "/:id/interview",
  authenticate,
  validateParams(paramsIdSchema),
  validate(addInterviewSchema),
  addInterviewRound,
);
router.post(
  "/:id/note",
  authenticate,
  validateParams(paramsIdSchema),
  validate(addNoteSchema),
  addApplicationNote,
);
router.get(
  "/:id/interview",
  authenticate,
  validateParams(paramsIdSchema),
  fetchInterviewRounds,
);
router.get(
  "/:id/NOTE",
  authenticate,
  validateParams(paramsIdSchema),
  fetchNotes,
);
export default router;
