import appointmentModel from '../models/appointmentModel.js';

const getAppointmentForParticipant = async (appointmentId, participantId, role) => {
    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
        const error = new Error('Appointment not found');
        error.status = 404;
        throw error;
    }
    if (appointment.cancelled) {
        const error = new Error('Consultation is unavailable for a cancelled appointment');
        error.status = 400;
        throw error;
    }

    const expectedId = role === 'doctor' ? appointment.docId : appointment.userId;
    if (expectedId !== participantId) {
        const error = new Error('You are not allowed to access this consultation');
        error.status = 403;
        throw error;
    }

    if (!appointment.consultationRoomId) {
        appointment.consultationRoomId = `doctorcare-${appointment._id}`;
        await appointment.save();
    }
    return appointment;
};

const consultationPayload = (appointment) => ({
    roomId: appointment.consultationRoomId,
    ended: appointment.consultationEnded || false,
    endedAt: appointment.consultationEndedAt || null,
    messages: appointment.consultationMessages || [],
    appointment: {
        id: appointment._id,
        slotDate: appointment.slotDate,
        slotTime: appointment.slotTime,
        patientName: appointment.userData?.name,
        doctorName: appointment.docData?.name,
    },
});

const readConsultation = (role) => async (req, res) => {
    try {
        const participantId = role === 'doctor' ? req.body.docId : req.body.userId;
        const appointment = await getAppointmentForParticipant(req.params.appointmentId, participantId, role);
        res.json({ success: true, consultation: consultationPayload(appointment) });
    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ success: false, message: error.message });
    }
};

const sendMessage = (role) => async (req, res) => {
    try {
        const participantId = role === 'doctor' ? req.body.docId : req.body.userId;
        const { text } = req.body;
        if (!text || !text.trim()) {
            return res.status(400).json({ success: false, message: 'Message text is required' });
        }
        if (text.trim().length > 2000) {
            return res.status(400).json({ success: false, message: 'Message cannot exceed 2000 characters' });
        }

        const appointment = await getAppointmentForParticipant(req.params.appointmentId, participantId, role);
        if (appointment.consultationEnded) {
            return res.status(400).json({ success: false, message: 'This consultation has ended' });
        }
        const senderName = role === 'doctor' ? appointment.docData?.name : appointment.userData?.name;
        appointment.consultationMessages.push({ senderId: participantId, senderRole: role, senderName: senderName || role, text: text.trim() });
        await appointment.save();

        res.status(201).json({ success: true, message: 'Message sent', consultation: consultationPayload(appointment) });
    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ success: false, message: error.message });
    }
};

const endConsultation = (role) => async (req, res) => {
    try {
        const participantId = role === 'doctor' ? req.body.docId : req.body.userId;
        const appointment = await getAppointmentForParticipant(req.params.appointmentId, participantId, role);
        if (!appointment.consultationEnded) {
            appointment.consultationEnded = true;
            appointment.consultationEndedAt = new Date();
            await appointment.save();
        }
        res.json({ success: true, message: 'Consultation ended', consultation: consultationPayload(appointment) });
    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ success: false, message: error.message });
    }
};

export const getPatientConsultation = readConsultation('patient');
export const sendPatientMessage = sendMessage('patient');
export const getDoctorConsultation = readConsultation('doctor');
export const sendDoctorMessage = sendMessage('doctor');
export const endPatientConsultation = endConsultation('patient');
export const endDoctorConsultation = endConsultation('doctor');
