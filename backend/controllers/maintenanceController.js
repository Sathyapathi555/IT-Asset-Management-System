import Maintenance from '../models/Maintenance.js';
import Asset from '../models/Asset.js';

export const requestMaintenance = async (req, res) => {
  try {
    // Check if user is authenticated
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }

    const { asset, scheduledDate, technician, notes } = req.body;
    
    // Validate required field
    if (!asset) {
      return res.status(400).json({ message: 'Asset is required' });
    }

    // Validate that asset exists
    const assetDoc = await Asset.findById(asset);
    if (!assetDoc) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const maintenance = await Maintenance.create({
      asset,
      requestedBy: req.user.id,
      scheduledDate: scheduledDate || null,
      technician: technician || null,
      notes: notes || null,
      imageUrl,
      status: scheduledDate ? 'scheduled' : 'requested',
    });
    res.status(201).json(maintenance);
  } catch (err) {
    console.error('[Maintenance] Error creating maintenance request:', err);
    res.status(500).json({ message: err.message });
  }
};

export const updateMaintenance = async (req, res) => {
  try {
    const { id } = req.params;
    const { scheduledDate, technician, expenditure, status, notes } = req.body;
    
    // Validate ID
    if (!id) {
      return res.status(400).json({ message: 'Maintenance ID is required' });
    }

    const maintenance = await Maintenance.findByIdAndUpdate(
      id, 
      { scheduledDate, technician, expenditure, status, notes }, 
      { new: true }
    );
    
    if (!maintenance) {
      return res.status(404).json({ message: 'Maintenance record not found' });
    }

    res.json(maintenance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMaintenance = async (req, res) => {
  try {
    const { asset } = req.query;
    const filter = asset ? { asset } : {};
    
    // Only admins and asset_managers can see all requests.
    // End users can only see their own requests, excluding cleared ones.
    if (req.user && req.user.role === 'end_user') {
      filter.requestedBy = req.user.id;
      filter.cleared = { $ne: true };
    }
    
    const maints = await Maintenance.find(filter).populate('asset').populate('requestedBy', 'name email');
    res.json(maints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const clearMaintenance = async (req, res) => {
  try {
    const { id } = req.params;
    const maintenance = await Maintenance.findById(id);

    if (!maintenance) {
      return res.status(404).json({ message: 'Maintenance record not found' });
    }

    // Must be completed to clear
    if (maintenance.status !== 'completed') {
      return res.status(400).json({ message: 'Only completed requests can be cleared' });
    }

    // Verify ownership for end user
    if (req.user.role === 'end_user' && maintenance.requestedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized to clear this request' });
    }

    maintenance.cleared = true;
    await maintenance.save();
    
    res.json(maintenance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
