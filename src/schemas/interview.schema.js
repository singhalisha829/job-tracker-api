import z from "zod";

export const addInterviewSchema = z.object({
  roundName: z.string().trim().min(2),
  date: z.string().pipe(z.coerce.date()),
  time: z.string().optional(),
  mode: z.enum(["video", "phone", "in person"]).optional(),
  outcome: z
    .enum([
      "scheduled",
      "awaiting result",
      "passed",
      "not cleared",
      "cancelled",
    ])
    .optional(),
});

export const editInterviewSchema = z
  .object({
    roundName: z.string().trim().min(2).optional(),
    date: z.coerce.date().nullable().optional(),
    time: z.string().optional(),
    mode: z.enum(["video", "phone", "in person"]).optional(),
    outcome: z
      .enum([
        "scheduled",
        "awaiting result",
        "passed",
        "not cleared",
        "cancelled",
      ])
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });
