import User from '../models/User.js';

export const getManagers = async (req, res) => {
  try {
    const managers = await User.find({ role: { $in: ['admin', 'asset_manager'] }, isActive: true }, 'name email _id');
    res.json(managers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
