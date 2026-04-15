import mongoose from 'mongoose';

const maintenanceSchema = new mongoose.Schema({
  asset: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset', required: true },
  requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  scheduledDate: { type: Date },
  technician: { type: String },
  expenditure: { type: Number },
  status: { type: String, enum: ['requested', 'scheduled', 'in_progress', 'completed', 'canceled'], default: 'requested' },
  notes: { type: String },
  imageUrl: { type: String },
  cleared: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Maintenance', maintenanceSchema);
