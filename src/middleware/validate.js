import { z } from "zod";

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res
      .status(400)
      .json({ success: false, errors: z.flattenError(result.error) });
  }
  req.body = result.data;
  next();
};

// req.query is read-only in Express 5, so the parsed values go on res.locals
export const validateQuery = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.query);
  if (!result.success) {
    return res
      .status(400)
      .json({ success: false, errors: z.flattenError(result.error) });
  }
  res.locals.query = result.data;
  next();
};

export const validateParams = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.params);
  if (!result.success) {
    return res
      .status(400)
      .json({ success: false, errors: z.flattenError(result.error) });
  }
  next();
};
