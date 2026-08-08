import mongoose from 'mongoose';

const emergencyRequestSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    patientName: { type: String, required: true, trim: true },
    phone: { type: String, default: '' },
    location: { type: String, required: true, trim: true, maxlength: 500 },
    details: { type: String, required: true, trim: true, maxlength: 2000 },
    status: { type: String, enum: ['new', 'acknowledged', 'resolved'], default: 'new' },
}, { timestamps: true });

const emergencyRequestModel = mongoose.models.emergencyRequest || mongoose.model('emergencyRequest', emergencyRequestSchema);
export default emergencyRequestModel;
