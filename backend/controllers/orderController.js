import orderModel from "../models/orderModel.js";

// API to place order
const placeOrder = async (req, res) => {
    try {
        const { items, totalAmount, address, userId } = req.body;

        if (!userId) {
            return res.json({ success: false, message: 'User not authenticated' });
        }

        if (!items || items.length === 0) {
            return res.json({ success: false, message: 'Cart is empty' });
        }

        if (!address || !address.line1 || !address.city || !address.pincode) {
            return res.json({ success: false, message: 'Please provide complete delivery address' });
        }

        const orderData = {
            userId,
            items,
            totalAmount: Number(totalAmount),
            address,
            status: 'Ordered',
            paymentMethod: 'Online',
            payment: false,
            date: Date.now(),
        };

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        res.json({ success: true, message: "Order placed successfully", order: newOrder });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to get user orders
const getUserOrders = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.json({ success: false, message: 'User not authenticated' });
        }

        const orders = await orderModel.find({ userId }).sort({ date: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to get all orders (admin)
const getAllOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({}).sort({ date: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// API to update order status (admin) - approve, reject, ship, deliver
const updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;

        if (!orderId) {
            return res.json({ success: false, message: 'Order ID required' });
        }

        if (!['Ordered', 'Approved', 'Processing', 'Shipped', 'Delivered', 'Rejected', 'Cancelled'].includes(status)) {
            return res.json({ success: false, message: 'Invalid status' });
        }

        await orderModel.findByIdAndUpdate(orderId, { status });
        res.json({ success: true, message: `Order ${status.toLowerCase()} successfully` });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export { placeOrder, getUserOrders, getAllOrders, updateOrderStatus };
