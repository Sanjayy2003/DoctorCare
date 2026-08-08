import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true, trim: true },
    dosage: { type: String, required: true, trim: true },
    sideEffects: { type: String, default: '' },
    stock: { type: Number, default: 0, min: 0 },
    manufacturer: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    requiresPrescription: { type: Boolean, default: false },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    available: { type: Boolean, default: true },
    // Store medicine-specific attributes without needing a schema migration.
    // Example: { "strength": "650 mg", "expiryDate": "2027-06", "packSize": "15 tablets" }
    customData: { type: Map, of: mongoose.Schema.Types.Mixed, default: {} },
}, { timestamps: true })

medicineSchema.index({ name: 1, category: 1 })
medicineSchema.index({ available: 1, category: 1 })

const medicineModel = mongoose.models.medicine || mongoose.model("medicine", medicineSchema);
export default medicineModel;
