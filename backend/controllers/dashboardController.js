import Asset from '../models/Asset.js';

export const filterAssets = async (req, res) => {
  try {
    const { type, location, status } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (location) filter.location = location;
    if (status) filter.status = status;
    const assets = await Asset.find(filter).populate('manager', 'name email');
    res.json(assets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
