import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  serviceType: { type: String, required: true },
  projectBrief: { type: mongoose.Schema.Types.Mixed, required: true },
  status: { 
    type: String, 
    enum: ['Pending', 'Consulting', 'In-Progress', 'Completed'], 
    default: 'Pending' 
  },
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
