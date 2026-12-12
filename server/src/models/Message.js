import mongoose from 'mongoose';

export const TOPICS = ['general', 'greater-blessing', 'volunteer', 'donate', 'reuse-store', 'application', 'pickup'];

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    phone: { type: String, trim: true, maxlength: 40, default: '' },
    address: { type: String, trim: true, maxlength: 300, default: '' },
    topic: { type: String, enum: TOPICS, default: 'general' },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
  },
  { timestamps: true }
);

export default mongoose.model('Message', messageSchema);
