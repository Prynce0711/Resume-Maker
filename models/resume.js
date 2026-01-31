import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema({
  userId: String,
  name: String,
  email: String,
  skills: String,
  experience: String,
  isPremium: { type: Boolean, default: false }
});

export default mongoose.models.Resume ||
  mongoose.model("Resume", ResumeSchema);
