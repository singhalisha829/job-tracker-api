import z from "zod";

export const addNoteSchema = z.object({
  note: z.string().trim().min(3),
});

export const editNoteSchema = z.object({
  note: z.string().trim().min(3).optional(),
});
