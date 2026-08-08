import medicineModel from "../models/medicineModel.js";

// API to get all medicines (public)
const listMedicines = async (req, res) => {
    try {
        const medicines = await medicineModel.find({});
        res.json({ success: true, medicines });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to get single medicine
const getMedicine = async (req, res) => {
    try {
        const { medicineId } = req.params;
        const medicine = await medicineModel.findById(medicineId);
        if (!medicine) {
            return res.json({ success: false, message: "Medicine not found" });
        }
        res.json({ success: true, medicine });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to add medicine (admin)
const addMedicine = async (req, res) => {
    try {
        const { name, category, price, description, dosage, sideEffects, stock, manufacturer, requiresPrescription, rating } = req.body;

        const medicineData = {
            name,
            category,
            price: Number(price),
            description,
            dosage,
            sideEffects: sideEffects || '',
            stock: Number(stock) || 0,
            manufacturer,
            requiresPrescription: requiresPrescription === 'true' || requiresPrescription === true,
            rating: Number(rating) || 0,
            date: Date.now(),
        };

        const newMedicine = new medicineModel(medicineData);
        await newMedicine.save();

        res.json({ success: true, message: "Medicine added successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to update medicine (admin)
const updateMedicine = async (req, res) => {
    try {
        const { medicineId, name, category, price, description, dosage, sideEffects, stock, manufacturer, requiresPrescription, available, rating } = req.body;

        const updateData = {};
        if (name) updateData.name = name;
        if (category) updateData.category = category;
        if (price !== undefined) updateData.price = Number(price);
        if (description) updateData.description = description;
        if (dosage) updateData.dosage = dosage;
        if (sideEffects !== undefined) updateData.sideEffects = sideEffects;
        if (stock !== undefined) updateData.stock = Number(stock);
        if (manufacturer) updateData.manufacturer = manufacturer;
        if (requiresPrescription !== undefined) updateData.requiresPrescription = requiresPrescription === 'true' || requiresPrescription === true;
        if (available !== undefined) updateData.available = available;
        if (rating !== undefined) updateData.rating = Number(rating);

        await medicineModel.findByIdAndUpdate(medicineId, updateData);
        res.json({ success: true, message: "Medicine updated successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to delete medicine (admin)
const deleteMedicine = async (req, res) => {
    try {
        const { medicineId } = req.body;
        await medicineModel.findByIdAndDelete(medicineId);
        res.json({ success: true, message: "Medicine deleted successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to seed medicines (admin)
const seedMedicines = async (req, res) => {
    try {
        const { medicines } = req.body;

        if (!medicines || !Array.isArray(medicines)) {
            return res.json({ success: false, message: "Invalid medicines data" });
        }

        // Clear existing medicines
        await medicineModel.deleteMany({});

        // Insert all medicines
        const medicinesDocs = medicines.map(med => ({
            name: med.name,
            category: med.category,
            price: med.price,
            description: med.description,
            dosage: med.dosage,
            sideEffects: med.sideEffects || '',
            stock: med.stock || 0,
            manufacturer: med.manufacturer,
            requiresPrescription: med.requiresPrescription || false,
            rating: med.rating || 0,
            available: true,
            date: Date.now(),
        }));

        await medicineModel.insertMany(medicinesDocs);

        res.json({ success: true, message: `${medicinesDocs.length} medicines seeded successfully` });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export { listMedicines, getMedicine, addMedicine, updateMedicine, deleteMedicine, seedMedicines };
