import { Router } from "express";
import {
  validate,
  validateParams,
  validateQuery,
} from "../middleware/validate.js";
import {
  addAplicationSchema,
  applicationByIdSchema,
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

const router = Router();
router.get("/", authenticate, validateQuery(paginationSchema), getApplications);
router.post("/", authenticate, validate(addAplicationSchema), addApplication);
router.get(
  "/:id",
  authenticate,
  validateParams(applicationByIdSchema),
  getApplicationById,
);
router.patch(
  "/:id",
  authenticate,
  validateParams(applicationByIdSchema),
  validate(editApplicationSchema),
  editApplicationById,
);
router.delete(
  "/:id",
  authenticate,
  validateParams(applicationByIdSchema),
  deleteApplicationById,
);
export default router;
