import { Router } from 'express';
import { OrderController } from '../controllers/orderController.js';

const router = Router();

router.post('/', OrderController.placeOrder);
router.get('/:userId/balance', OrderController.getBalance);

export default router;
