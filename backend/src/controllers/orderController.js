const Order = require('../models/Order');
const { Op } = require('sequelize');

// 1. Create Order
const createOrder = async (req, res) => {
    try {
        const { customerName, customerEmail, customerPhone, serviceDate, status, remarks } = req.body;

        const newOrder = await Order.create({
            customerName,
            customerEmail,
            customerPhone,
            serviceDate,
            status,
            remarks
        });

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: newOrder
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get All Orders with Pagination and Filtering
const getOrders = async (req, res) => {
    try {
        const { page = 1, limit = 10, status, date } = req.query;
        const offset = (page - 1) * limit;

        const where = {};
        if (status) where.status = status;
        if (date) where.serviceDate = date;

        const { count, rows: orders } = await Order.findAndCountAll({
            where,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            success: true,
            data: orders,
            pagination: {
                totalItems: count,
                totalPages: Math.ceil(count / limit),
                currentPage: parseInt(page),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Update Order Status
const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, remarks } = req.body;

        const order = await Order.findByPk(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        if (status) order.status = status;
        if (remarks) order.remarks = remarks;

        await order.save();

        res.status(200).json({
            success: true,
            message: 'Order status updated successfully',
            data: order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Dashboard Summary
const getDashboardSummary = async (req, res) => {
    try {
        const totalOrders = await Order.count();
        const pendingOrders = await Order.count({ where: { status: 'Pending' } });
        const completedOrders = await Order.count({ where: { status: 'Completed' } });
        const cancelledOrders = await Order.count({ where: { status: 'Cancelled' } });

        // Today's orders
        const today = new Date().toISOString().split('T')[0];
        const todayOrdersCount = await Order.count({
            where: {
                createdAt: {
                    [Op.gte]: new Date(today)
                }
            }
        });

        res.status(200).json({
            success: true,
            data: {
                totalOrders,
                pendingOrders,
                completedOrders,
                cancelledOrders,
                todayOrdersCount
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createOrder,
    getOrders,
    updateOrderStatus,
    getDashboardSummary
};
