import Applications from "../models/Applications.js";
import Interview from "../models/Interview.js";

const addInterviewRound = async (req, res) => {
  const { id } = req.params;
  const { roundName, mode, outcome, date, time } = req.body;
  const application = await Applications.findOne({
    _id: id,
    user: req.user.id,
  });
  if (!application) {
    return res
      .status(404)
      .json({ success: false, message: "Application not found" });
  }

  const interview = new Interview({
    application: id,
    roundName,
    mode,
    outcome,
    date,
    time,
  });
  await interview.save();
  res.status(201).json({
    success: true,
    message: "Interview Round Added Successfully",
    interview,
  });
};

const editInterviewRound = async (req, res) => {
  const { id } = req.params;
  const existing = await Interview.findById(id);
  const owned =
    existing &&
    (await Applications.exists({
      _id: existing.application,
      user: req.user.id,
    }));

  if (!owned) {
    return res
      .status(404)
      .json({ success: false, message: "Interview not found" });
  }

  existing.set(req.body);
  await existing.save();

  res.status(200).json({
    success: true,
    message: "Interview Updated Successfully",
    interview: existing,
  });
};

const deleteInterview = async (req, res) => {
  const { id } = req.params;
  const existing = await Interview.findById(id);
  const owned =
    existing &&
    (await Applications.exists({
      _id: existing.application,
      user: req.user.id,
    }));

  if (!owned) {
    return res
      .status(404)
      .json({ success: false, message: "Interview not found" });
  }

  await existing.deleteOne();
  res.status(204).end();
};

const fetchInterviewRounds = async (req, res) => {
  const { id } = req.params;
  const application = await Applications.findOne({
    _id: id,
    user: req.user.id,
  });
  if (!application) {
    return res
      .status(404)
      .json({ success: false, message: "Application not found" });
  }
  const filter = { application: id };
  const interviews = await Interview.find(filter)
    .sort({
      date: 1,
      createdAt: 1,
    })
    .lean();

  res.status(200).json({
    success: true,
    message: "Interviews fetched successfully",
    interviews,
  });
};

export {
  addInterviewRound,
  editInterviewRound,
  deleteInterview,
  fetchInterviewRounds,
};
