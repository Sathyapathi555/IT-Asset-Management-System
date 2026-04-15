import Asset from '../models/Asset.js';
import User from '../models/User.js';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const reportMisuse = async (req, res) => {
  try {
    const { assetId, details } = req.body;
    const asset = await Asset.findOne({ assetId }).populate('manager');
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    asset.isCompromised = true;
    asset.usageDetails = details;
    await asset.save();
    // Notify asset manager and admin
    const admins = await User.find({ role: 'admin' });
    const recipients = [asset.manager.email, ...admins.map(a => a.email)];
    await transporter.sendMail({
      to: recipients,
      subject: `Asset Misuse Detected: ${asset.name}`,
      html: `<p>Asset <b>${asset.name}</b> (ID: ${asset.assetId}) is compromised.<br>Details: ${JSON.stringify(details)}</p>`
    });
    res.json({ message: 'Misuse reported and notifications sent.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCompromisedAssets = async (req, res) => {
  try {
    const assets = await Asset.find({ isCompromised: true });
    res.json(assets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
