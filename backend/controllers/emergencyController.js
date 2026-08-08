import emergencyRequestModel from '../models/emergencyRequestModel.js';
import userModel from '../models/userModel.js';

const createEmergencyRequest = async (req, res) => {
    try {
        const { userId, location, details } = req.body;
        if (!location?.trim() || !details?.trim()) {
            return res.status(400).json({ success: false, message: 'Location and emergency details are required' });
        }
        const user = await userModel.findById(userId).select('name phone');
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });

        const request = await emergencyRequestModel.create({ userId, patientName: user.name, phone: user.phone || '', location: location.trim(), details: details.trim() });
        res.status(201).json({ success: true, message: 'Urgent callback request sent', request });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const listEmergencyRequests = async (req, res) => {
    try {
        const requests = await emergencyRequestModel.find({}).sort({ createdAt: -1 });
        res.json({ success: true, requests });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const updateEmergencyRequest = async (req, res) => {
    try {
        const { status } = req.body;
        if (!['new', 'acknowledged', 'resolved'].includes(status)) return res.status(400).json({ success: false, message: 'Invalid status' });
        const request = await emergencyRequestModel.findByIdAndUpdate(req.params.requestId, { status }, { new: true });
        if (!request) return res.status(404).json({ success: false, message: 'Emergency request not found' });
        res.json({ success: true, message: 'Emergency request updated', request });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export { createEmergencyRequest, listEmergencyRequests, updateEmergencyRequest };
