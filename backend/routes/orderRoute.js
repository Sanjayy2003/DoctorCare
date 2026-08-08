import express from 'express';
import { placeOrder, getUserOrders, getAllOrders, updateOrderStatus } from '../controllers/orderController.js';
import authUser from '../middleware/authUser.js';
import authAdmin from '../middleware/authAdmin.js';

const orderRouter = express.Router();

orderRouter.post("/place", authUser, placeOrder);
orderRouter.post("/user-orders", authUser, getUserOrders);
orderRouter.get("/all-orders", authAdmin, getAllOrders);
orderRouter.post("/update-status", authAdmin, updateOrderStatus);

export default orderRouter;
