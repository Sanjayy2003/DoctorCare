import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    items: [
        {
            medicineId: { type: String, required: true },
            name: { type: String, required: true },
            quantity: { type: Number, required: true },
            price: { type: Number, required: true },
        }
    ],
    totalAmount: { type: Number, required: true },
    address: { type: Object, required: true },
    status: { type: String, enum: ['Ordered', 'Approved', 'Processing', 'Shipped', 'Delivered', 'Rejected', 'Cancelled'], default: 'Ordered' },
    paymentMethod: { type: String, default: 'Online' },
    payment: { type: Boolean, default: false },
    date: { type: Number, default: Date.now },
})

const orderModel = mongoose.models.order || mongoose.model("order", orderSchema);
export default orderModel;
