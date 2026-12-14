import mongoose from 'mongoose';

export const ENQUIRY_STATUSES = ['New', 'Contacted', 'Quoted', 'Confirmed', 'Closed'];

const EnquirySchema = new mongoose.Schema(
  {
    enquiryId: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    tourCategory: { type: String, required: true, trim: true },
    destination: { type: String, default: '', trim: true },
    travellers: { type: String, default: 'Not specified', trim: true },
    travelDate: { type: String, default: 'Flexible', trim: true },
    budget: { type: String, default: 'Flexible', trim: true },
    requirements: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: 'New',
      index: true,
    },
    adminNotes: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

export const Enquiry =
  mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);
