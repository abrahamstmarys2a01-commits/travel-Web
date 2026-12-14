import mongoose from 'mongoose';

export const GALLERY_CATEGORIES = [
  'International',
  'Cruise Tours',
  'Group Tours',
  'Local',
  'Domestic',
  'Our Office',
];

const GalleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: GALLERY_CATEGORIES,
      default: 'Group Tours',
      index: true,
    },
    imageUrl: { type: String, required: true, trim: true },
    publicId: { type: String, default: '', trim: true },
    portrait: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const GalleryItem =
  mongoose.models.GalleryItem || mongoose.model('GalleryItem', GalleryItemSchema);
