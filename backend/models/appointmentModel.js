import mongoose from "mongoose"

const appointmentSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    docId: { type: String, required: true },
    slotDate: { type: String, required: true },
    slotTime: { type: String, required: true },
    userData: { type: Object, required: true },
    docData: { type: Object, required: true },
    amount: { type: Number, required: true },
    date: { type: Number, required: true },
    cancelled: { type: Boolean, default: false },
    payment: { type: Boolean, default: false },
    isCompleted: { type: Boolean, default: false },
    consultationRoomId: { type: String, default: '' },
    consultationEnded: { type: Boolean, default: false },
    consultationEndedAt: { type: Date, default: null },
    consultationMessages: [{
        senderId: { type: String, required: true },
        senderRole: { type: String, enum: ['patient', 'doctor'], required: true },
        senderName: { type: String, required: true, trim: true },
        text: { type: String, required: true, trim: true, maxlength: 2000 },
        createdAt: { type: Date, default: Date.now },
    }],
    prescription: {
        type: Object,
        default: null
    }
})

const appointmentModel = mongoose.models.appointment || mongoose.model("appointment", appointmentSchema)
export default appointmentModel
