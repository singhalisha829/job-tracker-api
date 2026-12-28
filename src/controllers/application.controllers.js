import Application from "../models/Applications.js";

const getApplications = async (req, res) => {
  const { page, limit } = res.locals.query;
  const filter = { user: req.user.id };

  const [applications, total] = await Promise.all([
    Application.find(filter)
      // _id breaks ties so records don't repeat or go missing between pages
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Application.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    applications,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
};

const addApplication = async (req, res) => {
  const {
    company,
    role,
    status,
    location,
    minimumSalary,
    maximumSalary,
    contactName,
    contactEmail,
    jobUrl,
    appliedAt,
  } = req.body;
  const user = req.user.id;

  const application = new Application({
    company,
    role,
    status,
    location,
    minimumSalary,
    maximumSalary,
    contactName,
    contactEmail,
    jobUrl,
    user,
    appliedAt,
  });
  await application.save();
  res
    .status(201)
    .json({ success: true, message: "New Application Added", application });
};

const getApplicationById = async (req, res) => {
  const { id } = req.params;
  const application = await Application.findOne({ _id: id, user: req.user.id });
  if (!application) {
    return res.status(404).json({ success: false, message: "Invalid id" });
  }

  res.status(200).json({
    success: true,
    message: "Application fetched successfully",
    application,
  });
};

const editApplicationById = async (req, res) => {
  const { id } = req.params;
  // matching on user stops one user from editing another's application
  const application = await Application.findOneAndUpdate(
    { _id: id, user: req.user.id },
    req.body,
    { returnDocument: "after", runValidators: true },
  );
  //   returnDocument: "after" returns the application as it looks after the update.
  // By default, you get the version from before it.

  // runValidators: true applies your Mongoose schema rules to the update.
  // save() does this automatically, but update methods don't by default.
  // Without it, { status: "Nope" } could be written to the database despite the enum in your model.
  // It only checks the fields you're changing. Your Zod schema already rejects
  // bad input on this route, so here it's a second safeguard, useful if this update is ever reached without that validation.
  if (!application) {
    return res
      .status(404)
      .json({ success: false, message: "Application not found" });
  }

  res.status(200).json({
    success: true,
    message: "Application updated successfully",
    application,
  });
};

const deleteApplicationById = async (req, res) => {
  const { id } = req.params;
  const application = await Application.findOneAndDelete({
    _id: id,
    user: req.user.id,
  });
  if (!application) {
    return res
      .status(404)
      .json({ success: false, message: "Application not found" });
  }

  res.status(204).end();
};

export {
  addApplication,
  getApplications,
  getApplicationById,
  editApplicationById,
  deleteApplicationById,
};
