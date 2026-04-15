import mongoose from 'mongoose';

const assetSchema = new mongoose.Schema({
  assetId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, required: true },
  location: { type: String, required: true },
  manager: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  installationLocation: { type: String },
  amc: { type: String },
  purchaseOrder: { type: String },
  status: { type: String, default: 'active' },
  usageDetails: { type: Object },
  isCompromised: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Asset', assetSchema);
