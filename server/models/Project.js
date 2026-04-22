import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String },
  category: { type: String },
  clientLink: { type: String },
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
