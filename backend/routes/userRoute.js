import express from 'express';
import { loginUser, registerUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment } from '../controllers/userController.js';
import upload from '../middleware/multer.js';
import authUser from '../middleware/authUser.js';
import { getPatientConsultation, sendPatientMessage, endPatientConsultation } from '../controllers/consultationController.js';
import { createEmergencyRequest } from '../controllers/emergencyController.js';
const userRouter = express.Router();

userRouter.post("/register", registerUser)
userRouter.post("/login", loginUser)

userRouter.get("/get-profile", authUser, getProfile)
userRouter.post("/update-profile", upload.single('image'), authUser, updateProfile)
userRouter.post("/book-appointment", authUser, bookAppointment)
userRouter.get("/appointments", authUser, listAppointment)
userRouter.post("/cancel-appointment", authUser, cancelAppointment)
userRouter.get("/consultation/:appointmentId", authUser, getPatientConsultation)
userRouter.post("/consultation/:appointmentId/messages", authUser, sendPatientMessage)
userRouter.post("/consultation/:appointmentId/end", authUser, endPatientConsultation)
userRouter.post("/emergency-requests", authUser, createEmergencyRequest)


export default userRouter;
