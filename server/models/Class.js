import mongoose from 'mongoose';

const classSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  price: { type: Number, required: true },
  enrollmentCount: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Class', classSchema);
