import mongoose from 'mongoose';

// One editable block of website copy (mission, program, store, ...).
const sectionSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    eyebrow: { type: String, default: '' },
    title: { type: String, required: true },
    paragraphs: { type: [String], default: [] },
    highlights: {
      type: [{ label: String, text: String, _id: false }],
      default: [],
    },
    image: { src: String, alt: String },
    link: { href: String, label: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Section', sectionSchema);
