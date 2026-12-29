import z from "zod";

const optionalUrl = z
  .union([z.literal(""), z.url({ protocol: /^https?$/ })])
  .optional();

const optionalEmail = z
  .union([z.literal(""), z.string().trim().toLowerCase().pipe(z.email())])
  .optional();

export const addAplicationSchema = z.object({
  company: z.string().trim().min(1),
  role: z.string().trim().min(1),
  status: z
    .enum(["saved", "applied", "interviewing", "offer", "rejected"])
    .optional(),
  location: z.string().trim().optional(),
  minimumSalary: z.string().optional(),
  maximumSalary: z.string().optional(),
  contactName: z.string().trim().min(1),
  contactEmail: optionalEmail,
  jobUrl: optionalUrl,
  appliedAt: z.coerce.date().nullable().optional(),
  followUpAt: z.coerce.date().nullable().optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const paramsIdSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, "Invalid id"),
});

export const editApplicationSchema = z
  .object({
    company: z.string().trim().min(1).optional(),
    role: z.string().trim().min(1).optional(),
    status: z
      .enum(["saved", "applied", "interviewing", "offer", "rejected"])
      .optional(),
    location: z.string().trim().optional(),
    minimumSalary: z.string().optional(),
    maximumSalary: z.string().optional(),
    contactName: z.string().trim().min(1).optional(),
    contactEmail: optionalEmail,
    jobUrl: optionalUrl,
    appliedAt: z.coerce.date().nullable().optional(),
    followUpAt: z.coerce.date().nullable().optional(),
    //  To let null clear the field, use z.coerce.date().nullable().optional(), in that order,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });

// z.url() only checks that the value is shaped like a URL,
// and javascript:alert(1) is one. Suppose your frontend shows the
// saved link like this:
//<a href="javascript:alert(1)">View job</a>
// Clicking it doesn't open a page. It runs the code in your app,
// where a real attack could steal the access token instead of showing an alert.
// Since users only see their own applications, the risk is low for now,
//  but it grows if you add sharing or an admin view. React and other
// frameworks may block some of these, but the API shouldn't store them.
// The fix allows only web links
