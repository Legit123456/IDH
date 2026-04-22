import express from 'express';
import { submitOrder, getMyOrders } from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';
import validate from '../middleware/validate.js';
import { orderSchema } from '../validation/schema.js';

const router = express.Router();

router.post('/', protect, validate(orderSchema), submitOrder);
router.get('/', protect, getMyOrders);

export default router;
