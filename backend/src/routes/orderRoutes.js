import express from 'express';
import protect from '../middleware/auth.js';
import { createOrder, getMyOrders } from '../controllers/orderController.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/myorders', protect, getMyOrders);

export default router;