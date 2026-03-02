const express = require('express');
const router = express.Router();
const {
    createOrder,
    getOrders,
    updateOrderStatus,
    getDashboardSummary
} = require('../controllers/orderController');
const auth = require('../middleware/auth');
const { validateOrder } = require('../middleware/validator');

// Protected routes (require Admin login)
router.use(auth);

router.post('/', validateOrder, createOrder);
router.get('/', getOrders);
router.patch('/:id', updateOrderStatus);
router.get('/summary', getDashboardSummary);

module.exports = router;
