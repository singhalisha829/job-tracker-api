import { Router } from "express";
import authenticate from "../middleware/auth.js";
import { deleteNote, editNote } from "../controllers/note.controller.js";
import { paramsIdSchema } from "../schemas/application.schema.js";
import { validate, validateParams } from "../middleware/validate.js";
import { editNoteSchema } from "../schemas/note.schema.js";

const router = Router();
router.patch(
  "/:id",
  authenticate,
  validateParams(paramsIdSchema),
  validate(editNoteSchema),
  editNote,
);
router.delete("/:id", authenticate, validateParams(paramsIdSchema), deleteNote);

export default router;
