import express from 'express';
import { listMedicines, getMedicine, addMedicine, updateMedicine, deleteMedicine, seedMedicines } from '../controllers/medicineController.js';
import authAdmin from '../middleware/authAdmin.js';

const medicineRouter = express.Router();

medicineRouter.get("/list", listMedicines);
medicineRouter.get("/:medicineId", getMedicine);
medicineRouter.post("/add", authAdmin, addMedicine);
medicineRouter.post("/update", authAdmin, updateMedicine);
medicineRouter.post("/delete", authAdmin, deleteMedicine);
medicineRouter.post("/seed", authAdmin, seedMedicines);

export default medicineRouter;
