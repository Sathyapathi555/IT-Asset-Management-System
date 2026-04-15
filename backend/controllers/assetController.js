import Asset from '../models/Asset.js';
import User from '../models/User.js';

export const createAsset = async (req, res) => {
  try {
    // Check if user is admin or asset_manager
    if (!['admin', 'asset_manager'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Only admins and asset managers can create assets' });
    }

    const { assetId, name, type, location, manager, installationLocation, amc, purchaseOrder } = req.body;
    
    // Validate required fields
    if (!assetId || !name || !type || !location || !manager) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const assetManager = await User.findById(manager);
    if (!assetManager || !['admin', 'asset_manager'].includes(assetManager.role)) {
      return res.status(400).json({ message: 'Invalid asset manager' });
    }
    const asset = await Asset.create({ assetId, name, type, location, manager, installationLocation, amc, purchaseOrder });
    res.status(201).json(asset);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAssets = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type } : {};
    const assets = await Asset.find(filter).populate('manager', 'name email');
    res.json(assets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
