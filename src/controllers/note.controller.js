import Applications from "../models/Applications.js";
import Note from "../models/Note.js";

const addApplicationNote = async (req, res) => {
  const { id } = req.params;
  const { note } = req.body;
  const application = await Applications.findOne({
    _id: id,
    user: req.user.id,
  });
  if (!application) {
    return res
      .status(404)
      .json({ success: false, message: "Application not found" });
  }

  const newNote = new Note({
    application: id,
    note,
  });
  await newNote.save();
  res.status(201).json({
    success: true,
    message: "Application Note Added Successfully",
    note: newNote,
  });
};

const editNote = async (req, res) => {
  const { id } = req.params;
  const existing = await Note.findById(id);
  const owned =
    existing &&
    (await Applications.exists({
      _id: existing.application,
      user: req.user.id,
    }));

  if (!owned) {
    return res.status(404).json({ success: false, message: "Note not found" });
  }

  existing.set(req.body);
  await existing.save();

  res.status(200).json({
    success: true,
    message: "Note Updated Successfully",
    note: existing,
  });
};

const deleteNote = async (req, res) => {
  const { id } = req.params;
  const existing = await Note.findById(id);
  const owned =
    existing &&
    (await Applications.exists({
      _id: existing.application,
      user: req.user.id,
    }));

  if (!owned) {
    return res.status(404).json({ success: false, message: "Note not found" });
  }

  await existing.deleteOne();
  res.status(204).end();
};

const fetchNotes = async (req, res) => {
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
  const notes = await Note.find(filter)
    .sort({
      createdAt: 1,
    })
    .lean();

  res.status(200).json({
    success: true,
    message: "Notes fetched successfully",
    notes,
  });
};

export { addApplicationNote, editNote, deleteNote, fetchNotes };
